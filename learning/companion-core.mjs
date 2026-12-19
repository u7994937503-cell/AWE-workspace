/**
 * Nucleu local, fără dependențe, pentru contextul Companionului AWE Learning.
 * Nu generează răspunsuri AI și nu face apeluri de rețea.
 * Materialele returnate păstrează explicit starea lor editorială.
 */

import { material as lectieIntervale, cautaFragmente } from "./library/ro-mate-viii-intervale.mjs";
import { recupereazaContextExercitiu as cautaContextExercitiu } from "./exercises/ro-mate-viii-intervale.mjs";
import { rezumatContextConversatie } from "./conversation-state.mjs";
import { construiestePoliticaRaspuns } from "./response-policy.mjs";

const LIMBA_ACCEPTATA = "ro";
const CONTEXTE_CUNOSCUTE = new Set([
  "left-bracket",
  "right-bracket",
  "whole-interval"
]);

const MATERIALE = [{
  id: lectieIntervale.identificator,
  titlu: lectieIntervale.titlu,
  disciplina: lectieIntervale.disciplina,
  clasa: lectieIntervale.clasa,
  limba: lectieIntervale.limba,
  programa: "OMEN nr. 3393/2017",
  concepte: [...new Set(lectieIntervale.fragmente.flatMap(f => f.concepte))],
  stare_editoriala: lectieIntervale.stare_editoriala,
  eligibil_pentru_publicare_elevi: lectieIntervale.eligibil_pentru_publicare_elevi
}];

function textValabil(valoare, limita) {
  return typeof valoare === "string" && valoare.trim().length > 0 &&
    valoare.length <= limita;
}

function normalizeazaContext(context) {
  if (!context || typeof context !== "object" || Array.isArray(context)) return null;
  const id = context.element_selectat;
  return CONTEXTE_CUNOSCUTE.has(id) ? id : null;
}

/**
 * Validează minimul necesar și păstrează contextul anterior dacă noua cerere
 * nu selectează un alt element. Nu acceptă limbi diferite de română în pilot.
 */
export function pregatesteCerere(cerere, contextAnterior = null) {
  if (!cerere || typeof cerere !== "object" || Array.isArray(cerere)) {
    return { stare: "cerere_invalida", motiv: "Cererea trebuie să fie un obiect." };
  }
  if (cerere.limba !== LIMBA_ACCEPTATA) {
    return { stare: "limba_neacceptata", motiv: "Pilotul acceptă momentan numai limba română." };
  }
  if (!textValabil(cerere.mesaj, 500)) {
    return { stare: "mesaj_invalid", motiv: "Mesajul trebuie să conțină între 1 și 500 de caractere." };
  }

  const contextNou = normalizeazaContext(cerere.context);
  const contextVechi = normalizeazaContext(contextAnterior);
  const contextActiv = contextNou || contextVechi;

  return {
    stare: "cerere_valida",
    limba: "ro",
    mesaj: cerere.mesaj.trim(),
    context: {
      element_selectat: contextActiv,
      sursa_contextului: contextNou ? "cererea_curenta" : contextVechi ? "conversatia_anterioara" : "niciuna"
    }
  };
}

/**
 * Decide dacă referința elevului poate fi legată de un element cunoscut.
 * În lipsa selecției, nu ghicește la ce paranteză se referă elevul.
 */
export function identificaReferinta(text, context = null) {
  const mesaj = String(text || "").toLocaleLowerCase("ro");
  const element = normalizeazaContext({ element_selectat: context });

  if (element === "left-bracket") {
    return { stare: "identificata", element, explicatie: "Paranteza pătrată de la capătul −2." };
  }
  if (element === "right-bracket") {
    return { stare: "identificata", element, explicatie: "Paranteza rotundă de la capătul 4." };
  }
  if (element === "whole-interval") {
    return { stare: "identificata", element, explicatie: "Întregul interval A = [−2, 4)." };
  }

  if (/(parantez|semnul|semnu|asta|acesta|aici)/u.test(mesaj)) {
    return {
      stare: "clarificare_necesara",
      intrebare: "Te referi la paranteza de la −2 sau la cea de la 4? O poți selecta direct în exercițiu."
    };
  }
  return { stare: "context_insuficient" };
}

/**
 * Recuperare strictă pentru pilotul de matematică, clasa a VIII-a.
 * Nu promovează automat materialele aflate în revizie la statut de surse aprobate.
 */
export function recupereazaMateriale({ tara, limba, disciplina, clasa, programa } = {}) {
  if (tara !== "România" || limba !== "ro" || disciplina !== "Matematică" || clasa !== "a VIII-a") {
    return { stare: "material_indisponibil", materiale: [] };
  }
  const potrivite = MATERIALE.filter(m =>
    m.disciplina === disciplina &&
    m.clasa === clasa &&
    m.limba === limba &&
    (!programa || m.programa === programa)
  );
  return {
    stare: potrivite.length ? "material_gasit_neaprobat" : "material_indisponibil",
    materiale: potrivite.map(m => ({ ...m, concepte: [...m.concepte] }))
  };
}

/**
 * Recuperează fragmentele relevante numai după validarea țării, limbii,
 * disciplinei și clasei. Starea editorială însoțește fiecare fragment.
 */
export function recupereazaFragmente({ tara, limba, disciplina, clasa, intrebare, limita = 3 } = {}) {
  const potrivire = recupereazaMateriale({ tara, limba, disciplina, clasa });
  if (potrivire.stare !== "material_gasit_neaprobat") {
    return { stare: "material_indisponibil", fragmente: [] };
  }
  const fragmente = cautaFragmente(intrebare, limita);
  return {
    stare: fragmente.length ? "fragmente_gasite_neaprobate" : "niciun_fragment_potrivit",
    fragmente
  };
}

export function obtineStareaBibliotecii() {
  return MATERIALE.map(m => ({
    id: m.id,
    titlu: m.titlu,
    stare_editoriala: m.stare_editoriala,
    eligibil_pentru_publicare_elevi: m.eligibil_pentru_publicare_elevi
  }));
}


/**
 * Leagă întrebarea elevului de exercițiul și pasul activ.
 * Răspunsul complet nu este returnat prin această funcție.
 */
export function recupereazaContextExercitiu({
  tara, limba, disciplina, clasa, identificator_exercitiu,
  pas_curent = 1, element_selectat = null
} = {}) {
  const validare = recupereazaMateriale({ tara, limba, disciplina, clasa });
  if (validare.stare !== "material_gasit_neaprobat") {
    return { stare: "material_indisponibil", context: null };
  }
  return cautaContextExercitiu({
    tara, limba, disciplina, clasa, identificator_exercitiu,
    pas_curent, element_selectat
  });
}


/**
 * Orchestrare deterministă între starea conversației, exercițiul activ
 * și biblioteca locală. Nu interpretează liber limbajul natural și nu
 * generează răspunsul; rezolvă referințele explicite sau cere clarificare.
 */
export function pregatesteContextConversatiePentruMesaj({ context, intrebare } = {}) {
  const rezumat = rezumatContextConversatie(context);
  if (rezumat.stare !== "context_valid") {
    return { stare: "context_invalid", clarificare: null, context: null, fragmente: [] };
  }
  if (!textValabil(intrebare, 500)) {
    return { stare: "mesaj_invalid", clarificare: null, context: rezumat.rezumat, fragmente: [] };
  }

  const stare = rezumat.rezumat;
  const cerere = pregatesteCerere({
    limba: stare.limba,
    mesaj: intrebare,
    context: { element_selectat: stare.element_selectat }
  });
  if (cerere.stare !== "cerere_valida") {
    return { stare: cerere.stare, clarificare: null, context: stare, fragmente: [] };
  }

  const referinta = identificaReferinta(cerere.mesaj, cerere.context.element_selectat);
  if (referinta.stare === "clarificare_necesara") {
    return {
      stare: "clarificare_necesara",
      clarificare: referinta.intrebare,
      referinta,
      context: stare,
      context_exercitiu: null,
      fragmente: [],
      politica_raspuns: construiestePoliticaRaspuns({ intrebare: cerere.mesaj, context: stare, referinta, fragmente: [] }).politica
    };
  }

  const exercitiu = stare.exercitiu_activ;
  if (!exercitiu?.identificator || !exercitiu.disciplina || !exercitiu.clasa) {
    return {
      stare: "context_exercitiu_indisponibil",
      clarificare: null,
      referinta,
      context: stare,
      context_exercitiu: null,
      fragmente: []
    };
  }

  const contextExercitiu = recupereazaContextExercitiu({
    tara: stare.tara,
    limba: stare.limba,
    disciplina: exercitiu.disciplina,
    clasa: exercitiu.clasa,
    identificator_exercitiu: exercitiu.identificator,
    pas_curent: stare.pas_curent,
    element_selectat: stare.element_selectat
  });
  if (contextExercitiu.stare !== "context_exercitiu_gasit_neaprobat") {
    return {
      stare: contextExercitiu.stare,
      clarificare: null,
      referinta,
      context: stare,
      context_exercitiu: null,
      fragmente: []
    };
  }

  const detaliu = contextExercitiu.context.element_selectat;
  const cautare = [
    cerere.mesaj,
    detaliu?.rol || "",
    detaliu?.explicatie_contextuala || "",
    contextExercitiu.context.pas_curent.concept || ""
  ].join(" ");
  const fragmente = recupereazaFragmente({
    tara: stare.tara,
    limba: stare.limba,
    disciplina: exercitiu.disciplina,
    clasa: exercitiu.clasa,
    intrebare: cautare
  });

  return {
    stare: "context_recuperat_neaprobat",
    clarificare: null,
    referinta,
    context: stare,
    context_exercitiu: contextExercitiu.context,
    fragmente: fragmente.fragmente,
    politica_raspuns: construiestePoliticaRaspuns({
      intrebare: cerere.mesaj,
      context: stare,
      referinta,
      fragmente: fragmente.fragmente
    }).politica
  };
}
