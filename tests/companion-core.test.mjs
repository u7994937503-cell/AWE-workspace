import test from "node:test";
import assert from "node:assert/strict";
import {
  pregatesteCerere,
  identificaReferinta,
  recupereazaMateriale,
  recupereazaFragmente,
  recupereazaContextExercitiu,
  obtineStareaBibliotecii
} from "../learning/companion-core.mjs";

test("09 — elementul selectat rezolvă referința elevului", () => {
  const cerere = pregatesteCerere({
    limba: "ro",
    mesaj: "Nu înțeleg semnul ăsta.",
    context: { element_selectat: "right-bracket" }
  });
  assert.equal(cerere.stare, "cerere_valida");
  const referinta = identificaReferinta(cerere.mesaj, cerere.context.element_selectat);
  assert.equal(referinta.stare, "identificata");
  assert.match(referinta.explicatie, /capătul 4/u);
});

test("10 — fără selecție, Companionul cere clarificare în loc să ghicească", () => {
  const referinta = identificaReferinta("Nu înțeleg paranteza asta.");
  assert.equal(referinta.stare, "clarificare_necesara");
  assert.match(referinta.intrebare, /−2.*4/u);
});

test("11 — contextul selectat se păstrează între întrebări", () => {
  const prima = pregatesteCerere({
    limba: "ro",
    mesaj: "Ce înseamnă semnul?",
    context: { element_selectat: "left-bracket" }
  });
  const aDoua = pregatesteCerere({
    limba: "ro",
    mesaj: "Și de ce aici e diferit?"
  }, prima.context);
  assert.equal(aDoua.context.element_selectat, "left-bracket");
  assert.equal(aDoua.context.sursa_contextului, "conversatia_anterioara");
});

test("12 — limba și metadatele descriptive ale pilotului sunt în română", () => {
  const cerereEngleza = pregatesteCerere({ limba: "en", mesaj: "Help me." });
  assert.equal(cerereEngleza.stare, "limba_neacceptata");

  const rezultat = recupereazaMateriale({
    tara: "România",
    limba: "ro",
    disciplina: "Matematică",
    clasa: "a VIII-a",
    programa: "OMEN nr. 3393/2017"
  });
  assert.equal(rezultat.stare, "material_gasit_neaprobat");
  assert.equal(rezultat.materiale[0].limba, "ro");
  assert.equal(rezultat.materiale[0].eligibil_pentru_publicare_elevi, false);
  assert.ok(obtineStareaBibliotecii()[0].stare_editoriala);
});

test("materialele din altă clasă sau altă țară nu sunt recuperate", () => {
  const rezultat = recupereazaMateriale({
    tara: "România",
    limba: "ro",
    disciplina: "Matematică",
    clasa: "a VII-a"
  });
  assert.equal(rezultat.stare, "material_indisponibil");
  assert.deepEqual(rezultat.materiale, []);
});


test("biblioteca recuperează fragmentul potrivit și păstrează proveniența", () => {
  const rezultat = recupereazaFragmente({
    tara: "România",
    limba: "ro",
    disciplina: "Matematică",
    clasa: "a VIII-a",
    intrebare: "De ce 4 nu aparține intervalului? Paranteză rotundă."
  });
  assert.equal(rezultat.stare, "fragmente_gasite_neaprobate");
  assert.ok(rezultat.fragmente.length > 0);
  assert.ok(rezultat.fragmente.some(f => f.identificator === "capete-incluse-excluse"));
  assert.equal(rezultat.fragmente[0].eligibil_pentru_publicare_elevi, false);
  assert.equal(rezultat.fragmente[0].stare_editoriala, "în curs de revizie");
});

test("biblioteca nu returnează fragmente pentru o clasă diferită", () => {
  const rezultat = recupereazaFragmente({
    tara: "România",
    limba: "ro",
    disciplina: "Matematică",
    clasa: "a VII-a",
    intrebare: "paranteză"
  });
  assert.equal(rezultat.stare, "material_indisponibil");
  assert.deepEqual(rezultat.fragmente, []);
});


test("contextul exercițiului identifică pasul și elementul selectat", () => {
  const rezultat = recupereazaContextExercitiu({
    tara: "România",
    limba: "ro",
    disciplina: "Matematică",
    clasa: "a VIII-a",
    identificator_exercitiu: "ex-01-c",
    pas_curent: 2,
    element_selectat: "right-bracket"
  });
  assert.equal(rezultat.stare, "context_exercitiu_gasit_neaprobat");
  assert.equal(rezultat.context.pas_curent.numar, 2);
  assert.match(rezultat.context.pas_curent.indicatie, /paranteză deschisă/u);
  assert.equal(rezultat.context.element_selectat.identificator, "right-bracket");
  assert.equal(rezultat.context.fragment_asociat, "capete-incluse-excluse");
});

test("contextul de lucru nu expune automat răspunsul complet", () => {
  const rezultat = recupereazaContextExercitiu({
    tara: "România",
    limba: "ro",
    disciplina: "Matematică",
    clasa: "a VIII-a",
    identificator_exercitiu: "ex-01-c",
    pas_curent: 2
  });
  const continut = JSON.stringify(rezultat);
  assert.equal(continut.includes("4 ∉ A"), false);
  assert.equal(continut.includes("Numărul 4 este capătul din dreapta al intervalului"), false);
  assert.equal(rezultat.context.eligibil_pentru_publicare_elevi, false);
});

test("contextul exercițiului respectă țara, limba și clasa pilotului", () => {
  const rezultat = recupereazaContextExercitiu({
    tara: "România",
    limba: "ro",
    disciplina: "Matematică",
    clasa: "a VII-a",
    identificator_exercitiu: "ex-01-c"
  });
  assert.equal(rezultat.stare, "material_indisponibil");
  assert.equal(rezultat.context, null);
});


test("contextul recunoaște și capătul inclus din stânga", () => {
  const rezultat = recupereazaContextExercitiu({
    tara: "România",
    limba: "ro",
    disciplina: "Matematică",
    clasa: "a VIII-a",
    identificator_exercitiu: "ex-01-c",
    pas_curent: 1,
    element_selectat: "left-bracket"
  });
  assert.equal(rezultat.stare, "context_exercitiu_gasit_neaprobat");
  assert.equal(rezultat.context.element_selectat.identificator, "left-bracket");
  assert.match(rezultat.context.element_selectat.explicatie_contextuala, /−2 este inclus/u);
});

test("contextul poate recupera separat fiecare pas fără soluția completă", () => {
  for (const pas of [1, 2, 3]) {
    const rezultat = recupereazaContextExercitiu({
      tara: "România",
      limba: "ro",
      disciplina: "Matematică",
      clasa: "a VIII-a",
      identificator_exercitiu: "ex-01-c",
      pas_curent: pas
    });
    assert.equal(rezultat.context.pas_curent.numar, pas);
    assert.equal(JSON.stringify(rezultat).includes("4 ∉ A"), false);
  }
});


import {
  creeazaContextConversatie,
  tranzitieContextConversatie
} from "../learning/conversation-state.mjs";
import { pregatesteContextConversatiePentruMesaj } from "../learning/companion-core.mjs";

test("orchestrare 01 — întrebarea despre elementul selectat recuperează pasul și explicația potrivită", () => {
  const context = creeazaContextConversatie({
    exercitiu_activ: {
      identificator: "ex-01-c",
      disciplina: "Matematică",
      clasa: "a VIII-a"
    },
    pas_curent: 2,
    element_selectat: "right-bracket"
  });
  const rezultat = pregatesteContextConversatiePentruMesaj({
    context,
    intrebare: "Nu înțeleg semnul ăsta."
  });
  assert.equal(rezultat.stare, "context_recuperat_neaprobat");
  assert.equal(rezultat.context_exercitiu.pas_curent.numar, 2);
  assert.equal(rezultat.context_exercitiu.element_selectat.identificator, "right-bracket");
  assert.ok(rezultat.fragmente.some(f => f.identificator === "capete-incluse-excluse"));
  assert.equal(JSON.stringify(rezultat).includes("4 ∉ A"), false);
});

test("orchestrare 02 — referința ambiguă fără selecție cere clarificare", () => {
  const context = creeazaContextConversatie({
    exercitiu_activ: {
      identificator: "ex-01-c",
      disciplina: "Matematică",
      clasa: "a VIII-a"
    },
    pas_curent: 1
  });
  const rezultat = pregatesteContextConversatiePentruMesaj({
    context,
    intrebare: "Nu înțeleg paranteza asta."
  });
  assert.equal(rezultat.stare, "clarificare_necesara");
  assert.match(rezultat.clarificare, /−2.*4/u);
  assert.equal(rezultat.context_exercitiu, null);
});

test("orchestrare 03 — schimbarea subiectului nu pierde exercițiul și pasul la revenire", () => {
  const initial = creeazaContextConversatie({
    exercitiu_activ: {
      identificator: "ex-01-c",
      disciplina: "Matematică",
      clasa: "a VIII-a"
    },
    pas_curent: 2
  });
  const schimbat = tranzitieContextConversatie(initial, {
    tip: "schimba_subiectul",
    identificator: "alt-subiect",
    titlu: "Alt subiect"
  });
  const revenit = tranzitieContextConversatie(schimbat.context, {
    tip: "revino_la_exercitiu"
  });
  const rezultat = pregatesteContextConversatiePentruMesaj({
    context: revenit.context,
    intrebare: "De ce este exclus capătul?"
  });
  assert.equal(rezultat.stare, "context_recuperat_neaprobat");
  assert.equal(rezultat.context_exercitiu.pas_curent.numar, 2);
});


test("orchestrare 04 — politica pune răspunsul direct înaintea conversației de umplutură", () => {
  const context = creeazaContextConversatie({
    exercitiu_activ: {
      identificator: "ex-01-c",
      disciplina: "Matematică",
      clasa: "a VIII-a"
    },
    pas_curent: 2,
    element_selectat: "right-bracket"
  });
  const rezultat = pregatesteContextConversatiePentruMesaj({
    context,
    intrebare: "Nu înțeleg semnul ăsta."
  });
  const politica = rezultat.politica_raspuns;
  assert.equal(politica.prioritate, "raspunde_direct_la_intrebarea_elevului");
  assert.equal(politica.lungime_implicita, "scurta");
  assert.equal(politica.stil.fara_introduceri_de_forma, true);
  assert.equal(politica.stil.fara_psihologizare_automata, true);
  assert.equal(politica.adaptare.verificare_intelegere, "selectiva_nu_automata");
  assert.equal(politica.statut, "contract_de_comportament_pentru_generator_neimplementat");
  assert.ok(politica.surse_recuperate.some(s => s.identificator === "capete-incluse-excluse"));
});

test("orchestrare 05 — o referință ambiguă primește doar o clarificare, fără presupuneri", () => {
  const context = creeazaContextConversatie({
    exercitiu_activ: {
      identificator: "ex-01-c",
      disciplina: "Matematică",
      clasa: "a VIII-a"
    }
  });
  const rezultat = pregatesteContextConversatiePentruMesaj({
    context,
    intrebare: "Nu înțeleg paranteza asta."
  });
  assert.equal(rezultat.stare, "clarificare_necesara");
  assert.equal(rezultat.politica_raspuns.gestionarea_referintei, "cere_clarificarea_inainte_de_a_raspunde");
  assert.equal(rezultat.politica_raspuns.stil.fara_reasigurari_repetitive, true);
});


import { construiesteIntrareGenerator } from "../learning/response-input.mjs";

test("intrarea generatorului păstrează separat întrebarea, exercițiul, sursele și politica", () => {
  const context = creeazaContextConversatie({
    exercitiu_activ: {
      identificator: "ex-01-c",
      disciplina: "Matematică",
      clasa: "a VIII-a"
    },
    pas_curent: 2,
    element_selectat: "right-bracket"
  });
  const rezultatContextual = pregatesteContextConversatiePentruMesaj({
    context,
    intrebare: "De ce nu intră numărul 4?"
  });
  const rezultat = construiesteIntrareGenerator({
    intrebare: "De ce nu intră numărul 4?",
    rezultatContextual
  });
  assert.equal(rezultat.stare, "intrare_pregatita_neaprobata");
  assert.equal(rezultat.intrare.limba, "ro");
  assert.equal(rezultat.intrare.intrebare_elev, "De ce nu intră numărul 4?");
  assert.equal(rezultat.intrare.context_invatare.pas_curent.numar, 2);
  assert.equal(rezultat.intrare.context_invatare.element_selectat.identificator, "right-bracket");
  assert.ok(rezultat.intrare.surse.some(s => s.identificator === "capete-incluse-excluse"));
  assert.equal(rezultat.intrare.instructiuni_provenienta.materialele_sunt_aprobate_pentru_elevi, false);
});

test("intrarea generatorului nu trimite întrebările ambigue spre generare", () => {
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
  const rezultat = construiesteIntrareGenerator({
    intrebare: "Nu înțeleg paranteza asta.",
    rezultatContextual
  });
  assert.equal(rezultat.stare, "clarificare_necesara");
  assert.equal(rezultat.intrare, null);
  assert.match(rezultat.mesaj_clarificare, /−2.*4/u);
});

test("intrarea generatorului refuză contextul incomplet", () => {
  const rezultat = construiesteIntrareGenerator({
    intrebare: "Explică-mi.",
    rezultatContextual: { stare: "context_exercitiu_indisponibil" }
  });
  assert.equal(rezultat.stare, "context_indisponibil");
  assert.equal(rezultat.intrare, null);
});
