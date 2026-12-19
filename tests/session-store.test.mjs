import test from "node:test";
import assert from "node:assert/strict";
import {
  creeazaManagerSesiuni,
  creeazaStocMemoriePentruTeste
} from "../server/learning/session-store.mjs";
import { creeazaContextConversatie } from "../learning/conversation-state.mjs";

const context = () => creeazaContextConversatie({
  exercitiu_activ: {
    identificator: "ex-01-c",
    disciplina: "Matematică",
    clasa: "a VIII-a"
  },
  pas_curent: 2,
  element_selectat: "right-bracket"
});
\ntest("sesiune 01 — creează token opac și păstrează numai contextul minim", async () => {
  const store = creeazaStocMemoriePentruTeste();
  const api = creeazaManagerSesiuni({
    store, now: () => 1_000_000, ttlMs: 120_000,
    tokenFactory: () => "a".repeat(48)
  });
  const created = await api.creeaza(context(), "elev-1");
  assert.equal(created.stare, "sesiune_creata");
  assert.equal(created.token, "a".repeat(48));
  assert.equal(created.expira_la, 1_120_000);

  const saved = await store.read(created.token);
  assert.equal(saved.context.exercitiu_activ.identificator, "ex-01-c");
  assert.equal(saved.context.pas_curent, 2);
  assert.equal(saved.context.element_selectat, "right-bracket");
  assert.equal("transcript" in saved, false);
  assert.equal("nume" in saved.context, false);
  assert.equal("email" in saved.context, false);
});

test("sesiune 02 — rezolvă contextul și nu expune obiectul intern", async () => {
  const store = creeazaStocMemoriePentruTeste();
  const api = creeazaManagerSesiuni({
    store, now: () => 10_000, tokenFactory: () => "b".repeat(48)
  });
  const created = await api.creeaza(context(), "elev-1");
  const resolved = await api.rezolva(created.token, "elev-1");
  assert.equal(resolved.stare, "sesiune_activa");
  assert.equal(resolved.context.pas_curent, 2);
  resolved.context.pas_curent = 99;
  const again = await api.rezolva(created.token, "elev-1");
  assert.equal(again.context.pas_curent, 2);
});

test("sesiune 03 — expiră la termenul absolut și șterge înregistrarea", async () => {
  const store = creeazaStocMemoriePentruTeste();
  let time = 10_000;
  const api = creeazaManagerSesiuni({
    store, now: () => time, ttlMs: 60_000,
    tokenFactory: () => "c".repeat(48)
  });
  const created = await api.creeaza(context(), "elev-1");
  time = created.expira_la;
  assert.equal((await api.rezolva(created.token, "elev-1")).stare, "sesiune_expirata");
  assert.equal(await store.read(created.token), null);
});

test("sesiune 04 — respinge tokenuri invalide și contexte invalide", async () => {
  const api = creeazaManagerSesiuni({
    store: creeazaStocMemoriePentruTeste(),
    tokenFactory: () => "d".repeat(48)
  });
  assert.equal((await api.rezolva("token-scurt", "elev-1")).stare, "token_invalid");
  assert.equal((await api.creeaza({}, "elev-1")).stare, "context_invalid");
});

test("sesiune 05 — revocarea face sesiunea imediat inaccesibilă", async () => {
  const api = creeazaManagerSesiuni({
    store: creeazaStocMemoriePentruTeste(),
    tokenFactory: () => "e".repeat(48)
  });
  const created = await api.creeaza(context(), "elev-1");
  assert.equal((await api.revoca(created.token, "elev-1")).stare, "sesiune_revocata");
  assert.equal((await api.rezolva(created.token, "elev-1")).stare, "sesiune_necunoscuta");
});

test("sesiune 06 — respinge durate nesigure și tokenuri cu format greșit", () => {
  const store = creeazaStocMemoriePentruTeste();
  assert.throws(() => creeazaManagerSesiuni({ store, ttlMs: 10 }), RangeError);
  const api = creeazaManagerSesiuni({
    store, tokenFactory: () => "token-prea-scurt"
  });
  return api.creeaza(context(), "elev-1").then(result => {
    assert.equal(result.stare, "token_invalid");
  });
});


test("sesiune 07 — un alt elev nu poate citi sau revoca sesiunea", async () => {
  const api = creeazaManagerSesiuni({
    store: creeazaStocMemoriePentruTeste(),
    tokenFactory: () => "h".repeat(48)
  });
  const created = await api.creeaza(context(), "elev-proprietar");
  assert.equal((await api.rezolva(created.token, "alt-elev")).stare, "sesiune_necunoscuta");
  assert.equal((await api.revoca(created.token, "alt-elev")).stare, "sesiune_necunoscuta");
  assert.equal((await api.rezolva(created.token, "elev-proprietar")).stare, "sesiune_activa");
});
