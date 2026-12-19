import test from "node:test";
import assert from "node:assert/strict";
import {
  creeazaContextConversatie,
  tranzitieContextConversatie,
  rezumatContextConversatie
} from "../learning/conversation-state.mjs";

const initial = () => creeazaContextConversatie({
  tara: "România",
  limba: "ro",
  exercitiu_activ: {
    identificator: "ex-01-c",
    disciplina: "Matematică",
    clasa: "a VIII-a"
  },
  pas_curent: 2,
  element_selectat: "right-bracket"
});

test("dialog 01 — păstrează exercițiul când elevul schimbă subiectul", () => {
  const start = initial();
  const schimbat = tranzitieContextConversatie(start, {
    tip: "schimba_subiectul",
    identificator: "numere-negative",
    titlu: "Adunarea numerelor negative"
  });
  assert.equal(schimbat.stare, "context_actualizat");
  assert.equal(schimbat.context.subiect_activ.identificator, "numere-negative");
  assert.equal(schimbat.context.exercitiu_activ.identificator, "ex-01-c");
  assert.equal(schimbat.context.pas_curent, 2);
  assert.equal(schimbat.context.selectie, null);
  assert.equal(schimbat.context.subiecte_suspendate[0].identificator, "ex-01-c");
});

test("dialog 02 — revine la exercițiul inițial fără să piardă pasul", () => {
  const start = initial();
  const schimbat = tranzitieContextConversatie(start, {
    tip: "schimba_subiectul",
    identificator: "numere-negative",
    titlu: "Numere negative"
  });
  const revenit = tranzitieContextConversatie(schimbat.context, {
    tip: "revino_la_exercitiu"
  });
  assert.equal(revenit.stare, "context_actualizat");
  assert.equal(revenit.context.subiect_activ.identificator, "ex-01-c");
  assert.equal(revenit.context.pas_curent, 2);
  assert.equal(revenit.context.exercitiu_activ.identificator, "ex-01-c");
});

test("dialog 03 — schimbarea selecției actualizează referința contextuală", () => {
  const rezultat = tranzitieContextConversatie(initial(), {
    tip: "selecteaza_element",
    element: "left-bracket"
  });
  assert.equal(rezultat.context.selectie.identificator, "left-bracket");
  assert.equal(rezultat.context.ultima_intentie, "intrebare_despre_element");
});

test("dialog 04 — o selecție invalidă nu distruge contextul existent", () => {
  const start = initial();
  const rezultat = tranzitieContextConversatie(start, {
    tip: "selecteaza_element",
    element: "unknown"
  });
  assert.equal(rezultat.stare, "element_invalid");
  assert.equal(rezultat.context.selectie.identificator, "right-bracket");
  assert.equal(rezultat.context.pas_curent, 2);
});

test("dialog 05 — pasul poate fi actualizat și validat", () => {
  const rezultat = tranzitieContextConversatie(initial(), {
    tip: "seteaza_pas",
    pas: 3
  });
  assert.equal(rezultat.context.pas_curent, 3);
  const invalid = tranzitieContextConversatie(rezultat.context, {
    tip: "seteaza_pas",
    pas: 0
  });
  assert.equal(invalid.stare, "pas_invalid");
  assert.equal(invalid.context.pas_curent, 3);
});

test("dialog 06 — rezumatul expune contextul necesar fără date personale", () => {
  const rezultat = rezumatContextConversatie(initial());
  assert.equal(rezultat.stare, "context_valid");
  assert.equal(rezultat.rezumat.limba, "ro");
  assert.equal(rezultat.rezumat.element_selectat, "right-bracket");
  assert.equal("nume" in rezultat.rezumat, false);
  assert.equal("email" in rezultat.rezumat, false);
});

test("dialog 07 — evenimentele necunoscute nu modifică starea", () => {
  const start = initial();
  const rezultat = tranzitieContextConversatie(start, { tip: "ghiceste_intentia" });
  assert.equal(rezultat.stare, "eveniment_necunoscut");
  assert.equal(rezultat.context.pas_curent, start.pas_curent);
  assert.equal(rezultat.context.exercitiu_activ.identificator, "ex-01-c");
});
