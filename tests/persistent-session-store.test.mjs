import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import { creeazaAdaptorPersistentCriptat } from "../server/learning/persistent-session-store.mjs";

async function setup({ now = () => 1_000_000 } = {}) {
  const values = new Map();
  const calls = [];
  const backend = {
    async get(key) { calls.push(["get", key]); return values.get(key) ?? null; },
    async set(key, value, options) {
      calls.push(["set", key, options]);
      values.set(key, structuredClone(value));
    },
    async delete(key) { calls.push(["delete", key]); values.delete(key); }
  };
  const key = await webcrypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]
  );
  const store = creeazaAdaptorPersistentCriptat({
    backend, encryptionKey: key, cryptoProvider: webcrypto, now
  });
  return { store, values, calls };
}

const token = "opaque-session-token-".padEnd(48, "x");
const record = {
  versiune: 1,
  proprietar_id: "student-internal-17",
  context: { tara: "RO", limba: "ro", disciplina: "Matematică", clasa: "a VIII-a" },
  expira_la: 1_060_000
};

test("stocare persistentă 01 — criptează înregistrarea și nu folosește tokenul ca cheie", async () => {
  const { store, values, calls } = await setup();
  await store.write(token, record);
  const [[storageKey, envelope]] = [...values.entries()];
  assert.notEqual(storageKey, token);
  assert.match(storageKey, /^awe-learning-session-v1:[a-f0-9]{64}$/);
  assert.equal(envelope.algorithm, "AES-256-GCM");
  assert.equal(JSON.stringify(envelope).includes("student-internal-17"), false);
  assert.equal(JSON.stringify(envelope).includes("Matematică"), false);
  assert.equal(calls.find(x => x[0] === "set")[2].ttlSeconds, 60);
  assert.deepEqual(await store.read(token), record);
});

test("stocare persistentă 02 — fiecare scriere folosește un IV nou", async () => {
  const { store, values } = await setup();
  await store.write(token, record);
  const first = [...values.values()][0].iv;
  await store.write(token, record);
  const second = [...values.values()][0].iv;
  assert.notEqual(first, second);
});

test("stocare persistentă 03 — refuză înregistrările modificate sau criptarea invalidă", async () => {
  const { store, values } = await setup();
  await store.write(token, record);
  const key = [...values.keys()][0];
  const envelope = values.get(key);
  envelope.ciphertext = envelope.ciphertext.slice(0, -4) + "AAAA";
  values.set(key, envelope);
  await assert.rejects(() => store.read(token), /nu poate fi verificată/);
});

test("stocare persistentă 04 — setează TTL și refuză înregistrările expirate", async () => {
  const { store } = await setup();
  await assert.rejects(
    () => store.write(token, { ...record, expira_la: 1_000_000 }),
    /deja expirată/
  );
});

test("stocare persistentă 05 — șterge după cheia derivată și nu expune tokenul", async () => {
  const { store, values, calls } = await setup();
  await store.write(token, record);
  await store.remove(token);
  assert.equal(values.size, 0);
  assert.equal(calls.at(-1)[1].includes(token), false);
  assert.equal(await store.read(token), null);
});

test("stocare persistentă 06 — respinge configurări fără backend sau cheie AES corectă", async () => {
  assert.throws(() => creeazaAdaptorPersistentCriptat({}), /Backend-ul/);
  const backend = { get: async () => null, set: async () => {}, delete: async () => {} };
  const wrongKey = await webcrypto.subtle.generateKey(
    { name: "AES-GCM", length: 128 }, false, ["encrypt", "decrypt"]
  );
  assert.throws(() => creeazaAdaptorPersistentCriptat({
    backend, encryptionKey: wrongKey, cryptoProvider: webcrypto
  }), /AES-GCM de 256 biți/);
});

test("stocare persistentă 07 — namespace diferit nu poate decripta înregistrarea", async () => {
  const values = new Map();
  const backend = {
    async get(k) { return values.get(k) ?? null; },
    async set(k, v) { values.set(k, structuredClone(v)); },
    async delete(k) { values.delete(k); }
  };
  const key = await webcrypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]
  );
  const first = creeazaAdaptorPersistentCriptat({ backend, encryptionKey: key, cryptoProvider: webcrypto, now: () => 1_000_000 });
  const second = creeazaAdaptorPersistentCriptat({
    backend, encryptionKey: key, cryptoProvider: webcrypto, namespace: "another-app", now: () => 1_000_000
  });
  await first.write(token, record);
  assert.equal(await second.read(token), null);
});
