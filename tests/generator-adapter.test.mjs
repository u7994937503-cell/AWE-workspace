import test from "node:test";
import assert from "node:assert/strict";
import { creeazaAdaptorGenerator } from "../learning/generator-adapter.mjs";
import { creeazaContextConversatie } from "../learning/conversation-state.mjs";
import { pregatesteContextConversatiePentruMesaj } from "../learning/companion-core.mjs";

function obtineContextCuSelectie() {
  const context = creeazaContextConversatie({
    exercitiu_activ: {
      identificator: "ex-01-c",
      disciplina: "Matematică",
      clasa: "a VIII-a"
    },
    pas_curent: 2,
    element_selectat: "right-bracket"
  });
  return pregatesteContextConversatiePentruMesaj({
    context,
    intrebare: "Nu înțeleg semnul ăsta."
  });
}

test("adaptorul fără furnizor nu apelează un model și declară explicit lipsa configurării", async () => {
  const adaptor = creeazaAdaptorGenerator();
  const rezultat = await adaptor.genereaza({
    intrebare: "Nu înțeleg semnul ăsta.",
    rezultatContextual: obtineContextCuSelectie()
  });
  assert.equal(rezultat.stare, "generator_neconfigurat");
  assert.equal(rezultat.apel_generator, false);
  assert.equal(rezultat.poate_fi_afisat_elevului, false);
});

test("referința ambiguă se clarifică înainte de orice apel către generator", async () => {
  let apeluri = 0;
  const adaptor = creeazaAdaptorGenerator({
    generator: { async genereaza() { apeluri += 1; return { raspuns: "Nu ar trebui apelat." }; } }
  });
  const context = creeazaContextConversatie({
    exercitiu_activ: {
      identificator: "ex-01-c",
      disciplina: "Matematică",
      clasa: "a VIII-a"
    }
  });
  const rezultatContextual = pregatesteContextConversatiePentruMesaj({
    context,
    intrebare: "Nu înțeleg paranteza asta."
  });
  const rezultat = await adaptor.genereaza({
    intrebare: "Nu înțeleg paranteza asta.",
    rezultatContextual
  });
  assert.equal(rezultat.stare, "clarificare_necesara");
  assert.equal(rezultat.apel_generator, false);
  assert.equal(rezultat.poate_fi_afisat_elevului, true);
  assert.equal(apeluri, 0);
});

test("adaptorul transmite generatorului numai intrarea structurată și marchează răspunsul nepublicabil", async () => {
  let intrarePrimita;
  const adaptor = creeazaAdaptorGenerator({
    generator: {
      async genereaza(intrare) {
        intrarePrimita = intrare;
        return {
          raspuns: "Paranteza deschisă arată că 4 nu este inclus.",
          surse_folosite: ["capete-incluse-excluse", "sursa-inventata"]
        };
      }
    }
  });
  const rezultat = await adaptor.genereaza({
    intrebare: "Nu înțeleg semnul ăsta.",
    rezultatContextual: obtineContextCuSelectie()
  });
  assert.equal(intrarePrimita.limba, "ro");
  assert.equal(intrarePrimita.context_invatare.clasa, "a VIII-a");
  assert.ok(intrarePrimita.surse.length > 0);
  assert.equal(rezultat.stare, "raspuns_generat_neaprobat");
  assert.equal(rezultat.poate_fi_afisat_elevului, false);
  assert.deepEqual(rezultat.surse_folosite, ["capete-incluse-excluse"]);
});

test("adaptorul respinge un răspuns gol sau invalid", async () => {
  const adaptor = creeazaAdaptorGenerator({
    generator: { async genereaza() { return { raspuns: "   " }; } }
  });
  const rezultat = await adaptor.genereaza({
    intrebare: "Nu înțeleg semnul ăsta.",
    rezultatContextual: obtineContextCuSelectie()
  });
  assert.equal(rezultat.stare, "raspuns_generator_invalid");
  assert.equal(rezultat.raspuns, null);
  assert.equal(rezultat.poate_fi_afisat_elevului, false);
});

test("erorile furnizorului nu expun detalii interne", async () => {
  const adaptor = creeazaAdaptorGenerator({
    generator: { async genereaza() { throw new Error("secret intern"); } }
  });
  const rezultat = await adaptor.genereaza({
    intrebare: "Nu înțeleg semnul ăsta.",
    rezultatContextual: obtineContextCuSelectie()
  });
  assert.equal(rezultat.stare, "eroare_generator");
  assert.equal(rezultat.motiv, "Generatorul nu a putut procesa cererea.");
  assert.equal(JSON.stringify(rezultat).includes("secret intern"), false);
});
