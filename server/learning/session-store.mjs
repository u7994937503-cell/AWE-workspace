/**
 * Contract portabil pentru sesiunile AWE Learning.
 *
 * Managerul păstrează exclusiv rezumatul contextual necesar Companionului:
 * programa, exercițiul, pasul și selecția. Nu păstrează transcript, nume,
 * e-mail sau identificatori personali.
 *
 * Stocul în memorie este DOAR pentru teste și dezvoltare locală. Producția
 * trebuie să injecteze un adaptor persistent cu TTL, criptare și control acces.
 * Tokenul este un secret bearer: nu se jurnalizează și nu se expune în URL.
 */

import { rezumatContextConversatie } from "../../learning/conversation-state.mjs";

const TOKEN_PATTERN = /^[A-Za-z0-9._~-]{32,128}$/;
const TTL_IMPLICIT_MS = 30 * 60 * 1000;
const TTL_MAXIM_MS = 24 * 60 * 60 * 1000;

function obiect(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function copiaza(v) {
  return structuredClone(v);
}

function tokenImplicit() {
  if (typeof globalThis.crypto?.randomUUID !== "function") {
    throw new Error("Generatorul criptografic de token nu este disponibil.");
  }
  return globalThis.crypto.randomUUID().replaceAll("-", "");
}

/**
 * Adaptor de stocare în memorie, destinat exclusiv testelor.
 * Interfața cerută unui adaptor de producție: read(key), write(key, value),
 * remove(key). Cheia primită este tokenul sesiunii și trebuie protejată.
 */
export function creeazaStocMemoriePentruTeste() {
  const date = new Map();
  return Object.freeze({
    async read(key) {
      const value = date.get(key);
      return value === undefined ? null : copiaza(value);
    },
    async write(key, value) {
      date.set(key, copiaza(value));
    },
    async remove(key) {
      date.delete(key);
    }
  });
}

/**
 * Creează operațiile de sesiune peste un adaptor read/write/remove.
 * Expirarea este absolută (nu se prelungește automat la fiecare mesaj).
 */
export function creeazaManagerSesiuni({
  store,
  now = () => Date.now(),
  tokenFactory = tokenImplicit,
  ttlMs = TTL_IMPLICIT_MS
} = {}) {
  if (!store || typeof store.read !== "function" ||
      typeof store.write !== "function" || typeof store.remove !== "function") {
    throw new TypeError("Adaptorul de sesiune trebuie să ofere read, write și remove.");
  }
  if (!Number.isInteger(ttlMs) || ttlMs < 60_000 || ttlMs > TTL_MAXIM_MS) {
    throw new RangeError("Durata sesiunii trebuie să fie între un minut și 24 de ore.");
  }

  return Object.freeze({
    async creeaza(context, ownerId) {
      if (typeof ownerId !== "string" || !ownerId.trim() || ownerId.length > 200) {
        return { stare: "proprietar_invalid", token: null, expira_la: null };
      }
      const validare = rezumatContextConversatie(context);
      if (validare.stare !== "context_valid") {
        return { stare: "context_invalid", token: null, expira_la: null };
      }

      let token;
      try {
        token = tokenFactory();
      } catch {
        return { stare: "token_indisponibil", token: null, expira_la: null };
      }
      if (typeof token !== "string" || !TOKEN_PATTERN.test(token)) {
        return { stare: "token_invalid", token: null, expira_la: null };
      }

      const expiraLa = now() + ttlMs;
      const inregistrare = {
        versiune: 1,
        proprietar_id: ownerId,
        context: copiaza(validare.rezumat),
        expira_la: expiraLa
      };
      try {
        if (await store.read(token) !== null) {
          return { stare: "coliziune_token", token: null, expira_la: null };
        }
        await store.write(token, inregistrare);
      } catch {
        return { stare: "stocare_indisponibila", token: null, expira_la: null };
      }
      return { stare: "sesiune_creata", token, expira_la: expiraLa };
    },

    async rezolva(token, ownerId) {
      if (typeof token !== "string" || !TOKEN_PATTERN.test(token)) {
        return { stare: "token_invalid", context: null };
      }
      if (typeof ownerId !== "string" || !ownerId.trim() || ownerId.length > 200) {
        return { stare: "proprietar_invalid", context: null };
      }
      let inregistrare;
      try {
        inregistrare = await store.read(token);
      } catch {
        return { stare: "stocare_indisponibila", context: null };
      }
      if (!obiect(inregistrare) || inregistrare.versiune !== 1 ||
          typeof inregistrare.proprietar_id !== "string" ||
          !obiect(inregistrare.context) || !Number.isFinite(inregistrare.expira_la)) {
        return { stare: "sesiune_necunoscuta", context: null };
      }
      if (inregistrare.proprietar_id !== ownerId) {
        return { stare: "sesiune_necunoscuta", context: null };
      }
      if (now() >= inregistrare.expira_la) {
        try {
          await store.remove(token);
        } catch {
          return { stare: "stocare_indisponibila", context: null };
        }
        return { stare: "sesiune_expirata", context: null };
      }
      return { stare: "sesiune_activa", context: copiaza(inregistrare.context) };
    },

    async actualizeaza(token, ownerId, context) {
      if (typeof token !== "string" || !TOKEN_PATTERN.test(token)) {
        return { stare: "token_invalid" };
      }
      if (typeof ownerId !== "string" || !ownerId.trim() || ownerId.length > 200) {
        return { stare: "proprietar_invalid" };
      }
      const validare = rezumatContextConversatie(context);
      if (validare.stare !== "context_valid") return { stare: "context_invalid" };
      try {
        const inregistrare = await store.read(token);
        if (!obiect(inregistrare) || inregistrare.versiune !== 1 ||
            inregistrare.proprietar_id !== ownerId) {
          return { stare: "sesiune_necunoscuta" };
        }
        if (!Number.isFinite(inregistrare.expira_la) || now() >= inregistrare.expira_la) {
          await store.remove(token);
          return { stare: "sesiune_expirata" };
        }
        await store.write(token, {
          ...inregistrare,
          context: copiaza(validare.rezumat)
        });
        return { stare: "sesiune_actualizata", expira_la: inregistrare.expira_la };
      } catch {
        return { stare: "stocare_indisponibila" };
      }
    },

    async revoca(token, ownerId) {
      if (typeof token !== "string" || !TOKEN_PATTERN.test(token)) {
        return { stare: "token_invalid" };
      }
      if (typeof ownerId !== "string" || !ownerId.trim() || ownerId.length > 200) {
        return { stare: "proprietar_invalid" };
      }
      try {
        const inregistrare = await store.read(token);
        if (!obiect(inregistrare) || inregistrare.proprietar_id !== ownerId) {
          return { stare: "sesiune_necunoscuta" };
        }
        await store.remove(token);
        return { stare: "sesiune_revocata" };
      } catch {
        return { stare: "stocare_indisponibila" };
      }
    }
  });
}
