/**
 * Endpoint HTTP server-side pentru AWE Learning.
 *
 * Acest fișier este păstrat în /server și NU este inclus în artefactul GitHub Pages.
 * Nu are furnizor AI implicit. Toate serviciile sensibile sunt injectate de host:
 * autentificare, limitare trafic, sesiune/context și generator.
 */

import { pregatesteContextConversatiePentruMesaj } from "../../learning/companion-core.mjs";

const MAX_BODY_BYTES = 4096;
const MAX_MESSAGE_LENGTH = 500;

function json(raspuns, status = 200, headers = {}) {
  return new Response(JSON.stringify(raspuns), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers
    }
  });
}

function obiect(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

async function citesteCorpLimitat(request, limita) {
  const reader = request.body?.getReader();
  if (!reader) return { text: "", preaMare: false };
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > limita) {
        await reader.cancel();
        return { text: null, preaMare: true };
      }
      chunks.push(value);
    }
  } catch {
    return { text: null, preaMare: false };
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return { text: new TextDecoder("utf-8", { fatal: true }).decode(bytes), preaMare: false };
  } catch {
    return { text: null, preaMare: false };
  }
}

function cors(origin, allowedOrigins) {
  if (!origin || !allowedOrigins.has(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Vary": "Origin",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-AWE-Session",
    "Access-Control-Max-Age": "600"
  };
}

/**
 * Contractul dependențelor:
 * - authorize(request) -> principal | null (autentificare separată de sesiunea Learning)
 * - rateLimit({ principal, sessionToken }) -> { allowed, retryAfterSeconds? }
 * - sessionManager.rezolva(token, ownerId) -> sesiune legată de principal; sau
 * - resolveContext({ principal, sessionToken }) -> { context } cu verificare de proprietar
 * - generator.genereaza({ intrebare, rezultatContextual }) -> rezultat adaptor
 * - canServeLearner({ principal, rezultatContextual }) -> boolean
 *
 * Implicit, fără o verificare explicită de aprobare, materialele NU sunt servite.
 */
export function creeazaEndpointInvatare({
  allowedOrigins = [],
  authorize,
  rateLimit,
  resolveContext,
  sessionManager,
  generator,
  canServeLearner = async () => false
} = {}) {
  const origins = new Set(allowedOrigins);

  return async function handle(request) {
    const origin = request.headers.get("Origin");
    const corsHeaders = cors(origin, origins);

    if (origin && !origins.has(origin)) {
      return json({ stare: "origine_nepermisa" }, 403);
    }

    if (request.method === "OPTIONS") {
      if (!origin || !origins.has(origin)) {
        return json({ stare: "origine_nepermisa" }, 403);
      }
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return json({ stare: "metoda_nepermisa" }, 405, corsHeaders);
    }

    if (!request.headers.get("Content-Type")?.toLowerCase().includes("application/json")) {
      return json({ stare: "tip_continut_neacceptat" }, 415, corsHeaders);
    }

    const token = request.headers.get("X-AWE-Session");
    if (!token || token.length > 128) {
      return json({ stare: "autentificare_necesara" }, 401, corsHeaders);
    }

    if (typeof authorize !== "function" || typeof rateLimit !== "function" ||
        (typeof resolveContext !== "function" &&
         (!sessionManager || typeof sessionManager.rezolva !== "function"))) {
      return json({ stare: "serviciu_neconfigurat" }, 503, corsHeaders);
    }

    let principal;
    try {
      principal = await authorize(request);
    } catch {
      return json({ stare: "autentificare_esec" }, 401, corsHeaders);
    }
    if (!principal) return json({ stare: "autentificare_esec" }, 401, corsHeaders);

    let limit;
    try {
      limit = await rateLimit({ principal, sessionToken: token });
    } catch {
      return json({ stare: "limitare_indisponibila" }, 503, corsHeaders);
    }
    if (!obiect(limit) || limit.allowed !== true) {
      const headers = Number.isInteger(limit?.retryAfterSeconds)
        ? { "Retry-After": String(Math.max(1, limit.retryAfterSeconds)) }
        : {};
      return json({ stare: "prea_multe_cereri" }, 429, { ...corsHeaders, ...headers });
    }

    const contentLength = Number(request.headers.get("Content-Length"));
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return json({ stare: "cerere_prea_mare" }, 413, corsHeaders);
    }
    const corp = await citesteCorpLimitat(request, MAX_BODY_BYTES);
    if (corp.preaMare) return json({ stare: "cerere_prea_mare" }, 413, corsHeaders);
    if (corp.text === null) return json({ stare: "corp_invalid" }, 400, corsHeaders);
    const raw = corp.text;

    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return json({ stare: "json_invalid" }, 400, corsHeaders);
    }
    if (!obiect(body) || typeof body.mesaj !== "string" ||
        !body.mesaj.trim() || body.mesaj.length > MAX_MESSAGE_LENGTH) {
      return json({ stare: "mesaj_invalid" }, 400, corsHeaders);
    }

    let session;
    try {
      if (sessionManager) {
        const ownerId = typeof principal.id === "string" ? principal.id : principal.sub;
        if (typeof ownerId !== "string" || !ownerId.trim()) {
          return json({ stare: "identitate_nevalida" }, 401, corsHeaders);
        }
        const rezultatSesiune = await sessionManager.rezolva(token, ownerId);
        session = rezultatSesiune?.stare === "sesiune_activa"
          ? { context: rezultatSesiune.context }
          : null;
      } else {
        session = await resolveContext({ principal, sessionToken: token });
      }
    } catch {
      return json({ stare: "context_indisponibil" }, 503, corsHeaders);
    }
    if (!obiect(session) || !obiect(session.context)) {
      return json({ stare: "sesiune_necunoscuta" }, 404, corsHeaders);
    }

    const rezultatContextual = pregatesteContextConversatiePentruMesaj({
      context: session.context,
      intrebare: body.mesaj
    });

    if (rezultatContextual.stare === "clarificare_necesara") {
      return json({
        stare: "clarificare_necesara",
        raspuns: rezultatContextual.clarificare
      }, 200, corsHeaders);
    }

    if (rezultatContextual.stare !== "context_recuperat_neaprobat") {
      return json({ stare: "context_indisponibil" }, 422, corsHeaders);
    }

    let aprobat = false;
    try {
      aprobat = await canServeLearner({ principal, rezultatContextual }) === true;
    } catch {
      return json({ stare: "verificare_editoriala_indisponibila" }, 503, corsHeaders);
    }
    if (!aprobat) {
      return json({ stare: "material_in_revizie" }, 503, corsHeaders);
    }

    if (!generator || typeof generator.genereaza !== "function") {
      return json({ stare: "serviciu_neconfigurat" }, 503, corsHeaders);
    }

    let rezultat;
    try {
      rezultat = await generator.genereaza({
        intrebare: body.mesaj,
        rezultatContextual
      });
    } catch {
      return json({ stare: "raspuns_indisponibil" }, 503, corsHeaders);
    }

    if (!obiect(rezultat) || rezultat.poate_fi_afisat_elevului !== true ||
        typeof rezultat.raspuns !== "string" || !rezultat.raspuns.trim()) {
      return json({ stare: "raspuns_neaprobat" }, 503, corsHeaders);
    }

    return json({
      stare: "raspuns_disponibil",
      raspuns: rezultat.raspuns.trim(),
      surse_folosite: Array.isArray(rezultat.surse_folosite)
        ? rezultat.surse_folosite.filter(x => typeof x === "string").slice(0, 3)
        : []
    }, 200, corsHeaders);
  };
}
