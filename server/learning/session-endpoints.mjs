/**
 * Ciclul de viață HTTP al sesiunilor AWE Learning.
 *
 * Rute POST:
 *   /api/invatare/sesiuni/creeaza
 *   /api/invatare/sesiuni/actualizeaza
 *   /api/invatare/sesiuni/inchide
 *
 * Autentificarea, limita de trafic, rezolvarea exercițiului și stocarea sunt
 * injectate de aplicația gazdă. Contextul inițial nu este acceptat de la client.
 */

import { tranzitieContextConversatie } from "../../learning/conversation-state.mjs";

const MAX_BODY_BYTES = 2048;

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers
    }
  });
}

function obiect(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

async function citesteJson(request) {
  const reader = request.body?.getReader();
  if (!reader) return { error: "corp_invalid" };
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel();
        return { error: "cerere_prea_mare" };
      }
      chunks.push(value);
    }
  } catch {
    return { error: "corp_invalid" };
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return { data: JSON.parse(text) };
  } catch {
    return { error: "json_invalid" };
  }
}

function proprietar(principal) {
  const id = typeof principal?.id === "string" ? principal.id : principal?.sub;
  return typeof id === "string" && id.trim() && id.length <= 200 ? id : null;
}

function raspunsStare(result, status = 200) {
  if (result?.stare === "sesiune_expirata") return json({ stare: result.stare }, 410);
  if (result?.stare === "sesiune_necunoscuta") return json({ stare: result.stare }, 404);
  if (result?.stare === "stocare_indisponibila") return json({ stare: result.stare }, 503);
  if (result?.stare !== "sesiune_actualizata" && result?.stare !== "sesiune_revocata") {
    return json({ stare: result?.stare || "cerere_respinsa" }, status);
  }
  return json({ stare: result.stare, ...(result.expira_la ? { expira_la: result.expira_la } : {}) });
}

export function creeazaEndpointSesiuniLearning({
  allowedOrigins = [],
  authorize,
  rateLimit,
  sessionManager,
  resolveInitialContext,
  canStartLearner = async () => false,
  canUpdateContext = async () => false
} = {}) {
  const origins = new Set(allowedOrigins);
  return async function handle(request) {
    const origin = request.headers.get("Origin");
    const corsHeaders = origin && origins.has(origin) ? {
      "Access-Control-Allow-Origin": origin,
      "Vary": "Origin",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, X-AWE-Session",
      "Access-Control-Max-Age": "600"
    } : {};
    if (origin && !origins.has(origin)) return json({ stare: "origine_nepermisa" }, 403);
    if (request.method === "OPTIONS") {
      if (!origin || !origins.has(origin)) return json({ stare: "origine_nepermisa" }, 403);
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== "POST") return json({ stare: "metoda_nepermisa" }, 405, corsHeaders);
    if (!request.headers.get("Content-Type")?.toLowerCase().includes("application/json")) {
      return json({ stare: "tip_continut_neacceptat" }, 415, corsHeaders);
    }
    if (typeof authorize !== "function" || typeof rateLimit !== "function" ||
        !sessionManager || typeof sessionManager.creeaza !== "function" ||
        typeof sessionManager.rezolva !== "function" ||
        typeof sessionManager.revoca !== "function" ||
        typeof sessionManager.actualizeaza !== "function") {
      return json({ stare: "serviciu_neconfigurat" }, 503, corsHeaders);
    }

    let principal;
    try {
      principal = await authorize(request);
    } catch {
      return json({ stare: "autentificare_esec" }, 401, corsHeaders);
    }
    if (!principal) return json({ stare: "autentificare_necesara" }, 401, corsHeaders);
    const ownerId = proprietar(principal);
    if (!ownerId) return json({ stare: "identitate_nevalida" }, 401, corsHeaders);

    let limit;
    try {
      limit = await rateLimit({ principal });
    } catch {
      return json({ stare: "limitare_indisponibila" }, 503, corsHeaders);
    }
    if (!obiect(limit) || limit.allowed !== true) return json({ stare: "prea_multe_cereri" }, 429, corsHeaders);

    const parsed = await citesteJson(request);
    if (parsed.error) return json({ stare: parsed.error }, parsed.error === "cerere_prea_mare" ? 413 : 400, corsHeaders);
    if (!obiect(parsed.data)) return json({ stare: "corp_invalid" }, 400, corsHeaders);

    const path = new URL(request.url).pathname.replace(/\/+$/, "");
    const action = path.split("/").pop();

    if (action === "creeaza") {
      if (typeof parsed.data.exercitiu_id !== "string" ||
          !/^[a-zA-Z0-9._-]{3,100}$/.test(parsed.data.exercitiu_id)) {
        return json({ stare: "exercitiu_invalid" }, 400, corsHeaders);
      }
      if (typeof resolveInitialContext !== "function") {
        return json({ stare: "serviciu_neconfigurat" }, 503);
      }
      let initial;
      try {
        initial = await resolveInitialContext({
          principal,
          requestedExerciseId: parsed.data.exercitiu_id
        });
      } catch {
        return json({ stare: "context_indisponibil" }, 503, corsHeaders);
      }
      if (!obiect(initial) || !obiect(initial.context)) {
        return json({ stare: "exercitiu_indisponibil" }, 404, corsHeaders);
      }
      if (initial.context.exercitiu_activ?.identificator !== parsed.data.exercitiu_id) {
        return json({ stare: "exercitiu_nepotrivit" }, 422, corsHeaders);
      }
      let approved = false;
      try {
        approved = await canStartLearner({ principal, context: initial.context }) === true;
      } catch {
        return json({ stare: "verificare_editoriala_indisponibila" }, 503, corsHeaders);
      }
      if (!approved) return json({ stare: "material_in_revizie" }, 403, corsHeaders);

      const created = await sessionManager.creeaza(initial.context, ownerId);
      if (created.stare !== "sesiune_creata") {
        return json({ stare: created.stare }, 503, corsHeaders);
      }
      // Tokenul este returnat o singură dată; nu este jurnalizat și nu apare în URL.
      return json({
        stare: "sesiune_creata",
        token: created.token,
        expira_la: created.expira_la
      }, 201, corsHeaders);
    }

    const token = request.headers.get("X-AWE-Session");
    if (!token || token.length > 128) return json({ stare: "sesiune_necunoscuta" }, 404, corsHeaders);

    if (action === "inchide") {
      const closed = await sessionManager.revoca(token, ownerId);
      const closedResponse = raspunsStare(closed);
      return new Response(closedResponse.body, { status: closedResponse.status, headers: { ...Object.fromEntries(closedResponse.headers), ...corsHeaders } });
    }

    if (action === "actualizeaza") {
      if (!obiect(parsed.data.eveniment) ||
          typeof parsed.data.eveniment.tip !== "string") {
        return json({ stare: "eveniment_invalid" }, 400, corsHeaders);
      }
      const resolved = await sessionManager.rezolva(token, ownerId);
      if (resolved.stare !== "sesiune_activa") return raspunsStare(resolved);
      const saved = resolved.context;
      const context = {
        ...saved,
        selectie: saved.element_selectat
          ? { identificator: saved.element_selectat }
          : null
      };
      const transition = tranzitieContextConversatie(context, parsed.data.eveniment);
      if (transition.stare !== "context_actualizat") {
        return json({ stare: transition.stare }, 422, corsHeaders);
      }
      let approved = false;
      try {
        approved = await canUpdateContext({
          principal,
          contextAnterior: context,
          contextNou: transition.context
        }) === true;
      } catch {
        return json({ stare: "verificare_context_indisponibila" }, 503, corsHeaders);
      }
      if (!approved) return json({ stare: "tranzitie_nepermisa" }, 403, corsHeaders);
      const updated = await sessionManager.actualizeaza(token, ownerId, transition.context);
      const updatedResponse = raspunsStare(updated);
      return new Response(updatedResponse.body, { status: updatedResponse.status, headers: { ...Object.fromEntries(updatedResponse.headers), ...corsHeaders } });
    }

    return json({ stare: "ruta_necunoscuta" }, 404, corsHeaders);
  };
}
