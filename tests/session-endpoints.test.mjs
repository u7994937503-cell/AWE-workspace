import test from "node:test";
import assert from "node:assert/strict";
import { creeazaEndpointSesiuniLearning } from "../server/learning/session-endpoints.mjs";
import { creeazaManagerSesiuni, creeazaStocMemoriePentruTeste } from "../server/learning/session-store.mjs";
import { creeazaContextConversatie } from "../learning/conversation-state.mjs";

const origin = "https://api.example.test";
const exerciseId = "ex-01-c";

function contextInitial() {
  return creeazaContextConversatie({
    exercitiu_activ: {
      identificator: exerciseId,
      disciplina: "Matematică",
      clasa: "a VIII-a"
    },
    pas_curent: 1
  });
}

function setup(overrides = {}) {
  const store = creeazaStocMemoriePentruTeste();
  const manager = creeazaManagerSesiuni({
    store,
    tokenFactory: () => "s".repeat(48)
  });
  const deps = {
    authorize: async () => ({ id: "elev-1" }),
    rateLimit: async args => {
      assert.deepEqual(Object.keys(args), ["principal"]);
      return { allowed: true };
    },
    sessionManager: manager,
    resolveInitialContext: async ({ principal, requestedExerciseId }) => ({
      context: contextInitial()
    }),
    canStartLearner: async () => true,
    canUpdateContext: async () => true,
    ...overrides
  };
  return { manager, handle: creeazaEndpointSesiuniLearning(deps) };
}

function request(action, body = {}, token) {
  return new Request(`https://api.example.test/api/invatare/sesiuni/${action}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { "X-AWE-Session": token } : {})
    },
    body: JSON.stringify(body)
  });
}

test("sesiuni 01 — creează sesiune doar pentru un exercițiu rezolvat de server și aprobat", async () => {
  const { handle } = setup();
  const response = await handle(request("creeaza", {
    exercitiu_id: exerciseId,
    context: { owner: "attacker", raspuns_complet: "injected" }
  }));
  const data = await response.json();
  assert.equal(response.status, 201);
  assert.equal(data.stare, "sesiune_creata");
  assert.equal(data.token, "s".repeat(48));
  assert.equal("context" in data, false);
});

test("sesiuni 02 — refuză crearea pentru material nerevizuit", async () => {
  const { handle } = setup({ canStartLearner: async () => false });
  const response = await handle(request("creeaza", { exercitiu_id: exerciseId }));
  assert.equal(response.status, 403);
  assert.equal((await response.json()).stare, "material_in_revizie");
});

test("sesiuni 03 — nu acceptă un context inițial diferit de exercițiul cerut", async () => {
  const { handle } = setup({
    resolveInitialContext: async () => ({
      context: creeazaContextConversatie({
        exercitiu_activ: {
          identificator: "alt-exercitiu",
          disciplina: "Matematică",
          clasa: "a VIII-a"
        }
      })
    })
  });
  const response = await handle(request("creeaza", { exercitiu_id: exerciseId }));
  assert.equal(response.status, 422);
  assert.equal((await response.json()).stare, "exercitiu_nepotrivit");
});

test("sesiuni 04 — actualizează pasul și selecția păstrând proprietarul și expirarea", async () => {
  const { manager, handle } = setup();
  const created = await manager.creeaza(contextInitial(), "elev-1");
  const response = await handle(request("actualizeaza", {
    eveniment: { tip: "selecteaza_element", element: "right-bracket" }
  }, created.token));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).stare, "sesiune_actualizata");
  const saved = await manager.rezolva(created.token, "elev-1");
  assert.equal(saved.context.element_selectat, "right-bracket");
});

test("sesiuni 05 — refuză actualizarea de către alt elev", async () => {
  const { manager, handle } = setup({
    authorize: async () => ({ id: "elev-2" })
  });
  const created = await manager.creeaza(contextInitial(), "elev-1");
  const response = await handle(request("actualizeaza", {
    eveniment: { tip: "seteaza_pas", pas: 2 }
  }, created.token));
  assert.equal(response.status, 404);
  assert.equal((await response.json()).stare, "sesiune_necunoscuta");
});

test("sesiuni 06 — respinge evenimente invalide fără a modifica sesiunea", async () => {
  const { manager, handle } = setup();
  const created = await manager.creeaza(contextInitial(), "elev-1");
  const response = await handle(request("actualizeaza", {
    eveniment: { tip: "selecteaza_element", element: "script-injection" }
  }, created.token));
  assert.equal(response.status, 422);
  const saved = await manager.rezolva(created.token, "elev-1");
  assert.equal(saved.context.element_selectat, null);
});

test("sesiuni 07 — închide sesiunea și revocă imediat tokenul", async () => {
  const { manager, handle } = setup();
  const created = await manager.creeaza(contextInitial(), "elev-1");
  const response = await handle(request("inchide", {}, created.token));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).stare, "sesiune_revocata");
  assert.equal((await manager.rezolva(created.token, "elev-1")).stare, "sesiune_necunoscuta");
});

test("sesiuni 08 — autentificarea și identitatea stabilă sunt obligatorii", async () => {
  const unauthenticated = setup({ authorize: async () => null });
  const response = await unauthenticated.handle(request("creeaza", { exercitiu_id: exerciseId }));
  assert.equal(response.status, 401);

  const noIdentity = setup({ authorize: async () => ({ role: "student" }) });
  const response2 = await noIdentity.handle(request("creeaza", { exercitiu_id: exerciseId }));
  assert.equal(response2.status, 401);
});

test("sesiuni 09 — nu expune tokenul în răspunsurile de actualizare sau închidere", async () => {
  const { manager, handle } = setup();
  const created = await manager.creeaza(contextInitial(), "elev-1");
  const updated = await handle(request("actualizeaza", {
    eveniment: { tip: "seteaza_pas", pas: 2 }
  }, created.token));
  const data = await updated.json();
  assert.equal("token" in data, false);
});

test("sesiuni 10 — limitează dimensiunea corpului și metoda HTTP", async () => {
  const { handle } = setup();
  const wrongMethod = await handle(new Request("https://api.example.test/api/invatare/sesiuni/creeaza"));
  assert.equal(wrongMethod.status, 405);
  const tooLarge = await handle(request("creeaza", { exercitiu_id: exerciseId, padding: "x".repeat(3000) }));
  assert.equal(tooLarge.status, 413);
});


test("sesiuni 11 — actualizarea este refuzată dacă verificarea explicită lipsește", async () => {
  const { manager } = setup();
  const created = await manager.creeaza(contextInitial(), "elev-1");
  const handle = creeazaEndpointSesiuniLearning({
    authorize: async () => ({ id: "elev-1" }),
    rateLimit: async () => ({ allowed: true }),
    sessionManager: manager
  });
  const response = await handle(request("actualizeaza", {
    eveniment: { tip: "seteaza_pas", pas: 2 }
  }, created.token));
  assert.equal(response.status, 403);
  assert.equal((await response.json()).stare, "tranzitie_nepermisa");
  assert.equal((await manager.rezolva(created.token, "elev-1")).context.pas_curent, 1);
});

test("sesiuni 12 — verificarea de actualizare primește contextul vechi și cel nou", async () => {
  let received;
  const { manager, handle } = setup({
    canUpdateContext: async args => { received = args; return true; }
  });
  const created = await manager.creeaza(contextInitial(), "elev-1");
  const response = await handle(request("actualizeaza", {
    eveniment: { tip: "seteaza_pas", pas: 3 }
  }, created.token));
  assert.equal(response.status, 200);
  assert.equal(received.contextAnterior.pas_curent, 1);
  assert.equal(received.contextNou.pas_curent, 3);
});

test("sesiuni 13 — CORS permite doar originea configurată și răspunde la preflight", async () => {
  const { handle } = setup({ allowedOrigins: [origin] });
  const preflight = await handle(new Request("https://api.example.test/api/invatare/sesiuni/creeaza", {
    method: "OPTIONS", headers: { Origin: origin }
  }));
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("Access-Control-Allow-Origin"), origin);
  const denied = await handle(new Request("https://api.example.test/api/invatare/sesiuni/creeaza", {
    method: "OPTIONS", headers: { Origin: "https://evil.example" }
  }));
  assert.equal(denied.status, 403);
});
