/**
 * Adaptor persistent și criptat pentru sesiunile AWE Learning.
 *
 * Nu implementează o bază de date și nu presupune un furnizor.
 * Primește un backend cu get/set/delete și o cheie AES-GCM furnizată
 * exclusiv din configurația secretă a serverului.
 *
 * Cheile backend sunt SHA-256(token), nu tokenul bearer în clar.
 * Valorile sunt criptate AES-256-GCM; backend-ul primește și TTL.
 */
const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true });

function backendValid(backend) {
  return backend && typeof backend.get === "function" &&
    typeof backend.set === "function" && typeof backend.delete === "function";
}

function cryptoValid(cryptoProvider) {
  return cryptoProvider?.subtle &&
    typeof cryptoProvider.subtle.digest === "function" &&
    typeof cryptoProvider.subtle.encrypt === "function" &&
    typeof cryptoProvider.subtle.decrypt === "function" &&
    typeof cryptoProvider.getRandomValues === "function";
}

function keyValid(key) {
  return key && key.algorithm?.name === "AES-GCM" &&
    key.algorithm?.length === 256 &&
    key.type === "secret" &&
    key.usages?.includes("encrypt") &&
    key.usages?.includes("decrypt");
}

function toBase64(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function fromBase64(value) {
  if (typeof value !== "string" || !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) {
    throw new TypeError("Plic criptografic invalid.");
  }
  const binary = atob(value);
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}

async function hashToken(cryptoProvider, token) {
  const digest = await cryptoProvider.subtle.digest("SHA-256", encoder.encode(token));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

export function creeazaAdaptorPersistentCriptat({
  backend,
  encryptionKey,
  cryptoProvider = globalThis.crypto,
  now = () => Date.now(),
  namespace = "awe-learning-session-v1"
} = {}) {
  if (!backendValid(backend)) {
    throw new TypeError("Backend-ul trebuie să ofere get, set și delete.");
  }
  if (!cryptoValid(cryptoProvider) || !keyValid(encryptionKey)) {
    throw new TypeError("Este necesară o cheie secretă AES-GCM de 256 biți și Web Crypto.");
  }
  if (typeof namespace !== "string" || !/^[a-zA-Z0-9:_-]{1,80}$/.test(namespace)) {
    throw new TypeError("Namespace invalid.");
  }

  async function backendKey(token) {
    if (typeof token !== "string" || !/^[A-Za-z0-9._~-]{32,128}$/.test(token)) {
      throw new TypeError("Token invalid.");
    }
    return namespace + ":" + await hashToken(cryptoProvider, token);
  }

  async function encrypt(value) {
    const iv = cryptoProvider.getRandomValues(new Uint8Array(12));
    const plaintext = encoder.encode(JSON.stringify(value));
    const ciphertext = await cryptoProvider.subtle.encrypt(
      { name: "AES-GCM", iv, additionalData: encoder.encode(namespace), tagLength: 128 },
      encryptionKey,
      plaintext
    );
    return {
      version: 1,
      algorithm: "AES-256-GCM",
      iv: toBase64(iv),
      ciphertext: toBase64(new Uint8Array(ciphertext))
    };
  }

  async function decrypt(envelope) {
    if (!envelope || envelope.version !== 1 ||
        envelope.algorithm !== "AES-256-GCM") {
      throw new TypeError("Format criptografic necunoscut.");
    }
    const iv = fromBase64(envelope.iv);
    if (iv.byteLength !== 12) throw new TypeError("IV invalid.");
    const plaintext = await cryptoProvider.subtle.decrypt(
      { name: "AES-GCM", iv, additionalData: encoder.encode(namespace), tagLength: 128 },
      encryptionKey,
      fromBase64(envelope.ciphertext)
    );
    return JSON.parse(decoder.decode(plaintext));
  }

  return Object.freeze({
    async read(token) {
      const key = await backendKey(token);
      const envelope = await backend.get(key);
      if (envelope === null || envelope === undefined) return null;
      try {
        return await decrypt(envelope);
      } catch {
        // Nu returnă date parțiale și nu încearcă să ghicească/recupereze.
        throw new Error("Înregistrarea sesiunii nu poate fi verificată.");
      }
    },

    async write(token, value) {
      const key = await backendKey(token);
      if (!value || !Number.isFinite(value.expira_la)) {
        throw new TypeError("Înregistrarea trebuie să conțină expirarea absolută.");
      }
      const ttlSeconds = Math.ceil((value.expira_la - now()) / 1000);
      if (ttlSeconds <= 0) throw new RangeError("Sesiunea este deja expirată.");
      const envelope = await encrypt(value);
      await backend.set(key, envelope, { ttlSeconds });
    },

    async remove(token) {
      const key = await backendKey(token);
      await backend.delete(key);
    }
  });
}
