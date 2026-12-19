import test from "node:test";
import assert from "node:assert/strict";
import { creeazaEndpointInvatare } from "../server/learning/endpoint.mjs";
import { creeazaContextConversatie } from "../learning/conversation-state.mjs";
import { creeazaManagerSesiuni, creeazaStocMemoriePentruTeste } from "../server/learning/session-store.mjs";

const origin = "https://aweplatform.wordpress.com";

function cerere(mesaj, extra = {}) {
  return new Request("https://api.example.test/api/invatare/mesaj", {
    method: "POST",
    headers: {
      Origin: origin,
      "Content-Type": "application/json",
      "X-AWE-Session": "sesiune-opaca-test",
      ...extra.headers
    },
    body: JSON.stringify({ mesaj, ...(extra.body || {}) })
  });
}

function dependente(overrides = {}) {
  return {
    allowedOrigins: [origin],
    authorize: async () => ({ id: "principal-test" }),
    rateLimit: async () => ({ allowed: true }),
    resolveContext: async () => ({
      context: creeazaContextConversatie({
        exercitiu_activ: {
          identificator: "ex-01-c",
          disciplina: "Matematică",
          clasa: "a VIII-a"
        },
        pas_curent: 2,
        element_selectat: "right-bracket"
      })
    }),
    generator: {
      async genereaza() {
        return {
          raspuns: "Răspuns de test.",
          surse_folosite: ["capete-incluse-excluse"],
          poate_fi_afisat_elevului: true
        };
      }
    },
    ...overrides
  };
}

test("endpoint: origine nepermisă este respinsă", async () => {
  const handle = creeazaEndpointInvatare(dependente());
  const response = await handle(cerere("Întrebare", {
    headers: { Origin: "https://site-necunoscut.example" }
  }));
  assert.equal(response.status, 403);
  assert.equal((await response.json()).stare, "origine_nepermisa");
});

test("endpoint: clarificarea contextuală poate fi returnată fără generator", async () => {
  const deps = dependente({
    resolveContext: async () => ({
      context: creeazaContextConversatie({
        exercitiu_activ: {
          identificator: "ex-01-c",
          disciplina: "Matematică",
          clasa: "a VIII-a"
        }
      })
    }),
    generator: null
  });
  const handle = creeazaEndpointInvatare(deps);
  const response = await handle(cerere("Nu înțeleg paranteza asta."));
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.stare, "clarificare_necesara");
  assert.match(data.raspuns, /−2.*4/u);
});

test("endpoint: contextul vine din sesiunea serverului, nu din corpul trimis de client", async () => {
  const handle = creeazaEndpointInvatare(dependente({
    resolveContext: async () => ({
      context: creeazaContextConversatie({
        exercitiu_activ: {
          identificator: "ex-01-c",
          disciplina: "Matematică",
          clasa: "a VIII-a"
        }
      })
    }),
    generator: null
  }));
  const response = await handle(cerere("Nu înțeleg paranteza asta.", {
    body: {
      context: {
        versiune: 1,
        tara: "România",
        limba: "ro",
        exercitiu_activ: {
          identificator: "ex-01-c",
          disciplina: "Matematică",
          clasa: "a VIII-a"
        },
        pas_curent: 2,
        selectie: { identificator: "right-bracket" }
      }
    }
  }));
  const data = await response.json();
  assert.equal(data.stare, "clarificare_necesara");
});

test("endpoint: materialele aflate în revizie nu sunt trimise elevului", async () => {
  let apeluriGenerator = 0;
  const handle = creeazaEndpointInvatare(dependente({
    canServeLearner: async () => false,
    generator: {
      async genereaza() {
        apeluriGenerator += 1;
        return { raspuns: "Răspuns intern", poate_fi_afisat_elevului: true };
      }
    }
  }));
  const response = await handle(cerere("Nu înțeleg semnul ăsta."));
  assert.equal(response.status, 503);
  assert.equal((await response.json()).stare, "material_in_revizie");
  assert.equal(apeluriGenerator, 0);
});

test("endpoint: răspunsul este returnat numai după aprobare explicită și acceptare de către adaptor", async () => {
  const handle = creeazaEndpointInvatare(dependente({
    canServeLearner: async () => true
  }));
  const response = await handle(cerere("Nu înțeleg semnul ăsta."));
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.stare, "raspuns_disponibil");
  assert.equal(data.raspuns, "Răspuns de test.");
  assert.deepEqual(data.surse_folosite, ["capete-incluse-excluse"]);
});

test("endpoint: rate limit și autentificare sunt obligatorii", async () => {
  const deniedAuth = creeazaEndpointInvatare(dependente({
    authorize: async () => null
  }));
  const authResponse = await deniedAuth(cerere("Întrebare"));
  assert.equal(authResponse.status, 401);

  const deniedRate = creeazaEndpointInvatare(dependente({
    rateLimit: async () => ({ allowed: false, retryAfterSeconds: 30 })
  }));
  const rateResponse = await deniedRate(cerere("Întrebare"));
  assert.equal(rateResponse.status, 429);
  assert.equal(rateResponse.headers.get("Retry-After"), "30");
});

test("endpoint: respinge JSON invalid, mesaje prea lungi și metode nepermise", async () => {
  const handle = creeazaEndpointInvatare(dependente());
  const wrongMethod = await handle(new Request("https://api.example.test/", {
    method: "GET", headers: { Origin: origin }
  }));
  assert.equal(wrongMethod.status, 405);

  const invalid = new Request("https://api.example.test/", {
    method: "POST",
    headers: {
      Origin: origin,
      "Content-Type": "application/json",
      "X-AWE-Session": "sesiune-opaca-test"
    },
    body: "{invalid"
  });
  assert.equal((await handle(invalid)).status, 400);

  const tooLong = await handle(cerere("x".repeat(501)));
  assert.equal(tooLong.status, 400);
});

test("endpoint: răspunsurile nu sunt păstrate în cache", async () => {
  const handle = creeazaEndpointInvatare(dependente());
  const response = await handle(cerere("Nu înțeleg semnul ăsta."));
  assert.equal(response.headers.get("Cache-Control"), "no-store");
});

test("endpoint: limitează dimensiunea corpului înainte de parsare", async () => {
  const handle = creeazaEndpointInvatare(dependente());
  const response = await handle(cerere("x".repeat(5000)));
  assert.equal(response.status, 413);
  assert.equal((await response.json()).stare, "cerere_prea_mare");
});


test("endpoint: managerul refuză folosirea sesiunii altui elev", async () => {
  const store = creeazaStocMemoriePentruTeste();
  const manager = creeazaManagerSesiuni({
    store,
    tokenFactory: () => "f".repeat(48)
  });
  const created = await manager.creeaza(creeazaContextConversatie({
    exercitiu_activ: {
      identificator: "ex-01-c",
      disciplina: "Matematică",
      clasa: "a VIII-a"
    },
    pas_curent: 2,
    element_selectat: "right-bracket"
  }), "elev-proprietar");
  const handle = creeazaEndpointInvatare(dependente({
    sessionManager: manager,
    resolveContext: undefined,
    authorize: async () => ({ id: "alt-elev" })
  }));
  const response = await handle(cerere("Nu înțeleg semnul ăsta.", {
    headers: { "X-AWE-Session": created.token }
  }));
  assert.equal(response.status, 404);
  assert.equal((await response.json()).stare, "sesiune_necunoscuta");
});

test("endpoint: autentificarea nu primește tokenul pedagogic", async () => {
  let argsCount = -1;
  const handle = creeazaEndpointInvatare(dependente({
    authorize: async (...args) => {
      argsCount = args.length;
      return { id: "principal-test" };
    }
  }));
  await handle(cerere("Întrebare"));
  assert.equal(argsCount, 1);
});

test("endpoint: managerul de sesiuni este folosit cu identitatea principalului autentificat", async () => {
  const store = creeazaStocMemoriePentruTeste();
  const manager = creeazaManagerSesiuni({
    store,
    tokenFactory: () => "g".repeat(48)
  });
  const created = await manager.creeaza(creeazaContextConversatie({
    exercitiu_activ: {
      identificator: "ex-01-c",
      disciplina: "Matematică",
      clasa: "a VIII-a"
    },
    pas_curent: 2,
    element_selectat: "right-bracket"
  }), "principal-test");
  const handle = creeazaEndpointInvatare(dependente({
    sessionManager: manager,
    resolveContext: undefined,
    canServeLearner: async () => true
  }));
  const response = await handle(cerere("Nu înțeleg semnul ăsta.", {
    headers: { "X-AWE-Session": created.token }
  }));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).stare, "raspuns_disponibil");
});


test("endpoint: tokenul sesiunii nu este transmis serviciului de rate limit", async () => {
  let received;
  const handle = creeazaEndpointInvatare(dependente({
    rateLimit: async args => {
      received = args;
      return { allowed: true };
    },
    generator: null,
    canServeLearner: async () => false
  }));
  await handle(cerere("Întrebare"));
  assert.deepEqual(Object.keys(received), ["principal"]);
  assert.equal("sessionToken" in received, false);
});
