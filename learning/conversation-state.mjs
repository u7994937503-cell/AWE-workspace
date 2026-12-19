/**
 * Gestionarea deterministă a firului conversației pentru AWE Learning.
 *
 * Acest modul păstrează starea furnizată explicit de interfață/orchestrator.
 * Nu interpretează limbajul natural și nu generează răspunsuri AI.
 * Starea este locală sesiunii; nu conține identificatori personali.
 */

const ELEMENTE = new Set(["left-bracket", "right-bracket", "whole-interval"]);

function obiectValid(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function textOptional(v, max = 160) {
  return typeof v === "string" && v.trim().length > 0 && v.length <= max
    ? v.trim()
    : null;
}

function copiaza(stare) {
  return {
    ...stare,
    exercitiu_activ: stare.exercitiu_activ ? { ...stare.exercitiu_activ } : null,
    selectie: stare.selectie ? { ...stare.selectie } : null,
    subiect_activ: stare.subiect_activ ? { ...stare.subiect_activ } : null,
    subiecte_suspendate: stare.subiecte_suspendate.map(x => ({ ...x }))
  };
}

export function creeazaContextConversatie(initial = {}) {
  const tara = initial.tara === "România" ? "România" : "România";
  const limba = initial.limba === "ro" ? "ro" : "ro";
  return {
    versiune: 1,
    tara,
    limba,
    exercitiu_activ: obiectValid(initial.exercitiu_activ)
      ? {
          identificator: textOptional(initial.exercitiu_activ.identificator),
          disciplina: textOptional(initial.exercitiu_activ.disciplina),
          clasa: textOptional(initial.exercitiu_activ.clasa)
        }
      : null,
    pas_curent: Number.isInteger(initial.pas_curent) && initial.pas_curent > 0
      ? initial.pas_curent : 1,
    selectie: ELEMENTE.has(initial.element_selectat)
      ? { identificator: initial.element_selectat } : null,
    subiect_activ: null,
    subiecte_suspendate: [],
    ultima_intentie: "inceput"
  };
}

/**
 * Aplică o tranziție explicită. Pentru schimbarea subiectului, contextul
 * exercițiului rămâne păstrat; revenirea îl reactivează fără a-l reconstrui.
 */
export function tranzitieContextConversatie(context, eveniment) {
  if (!obiectValid(context) || context.versiune !== 1 || !obiectValid(eveniment)) {
    return { stare: "context_invalid", context: null };
  }

  const next = copiaza(context);

  switch (eveniment.tip) {
    case "selecteaza_element": {
      if (!ELEMENTE.has(eveniment.element)) {
        return { stare: "element_invalid", context: copiaza(context) };
      }
      next.selectie = { identificator: eveniment.element };
      next.ultima_intentie = "intrebare_despre_element";
      break;
    }
    case "schimba_subiectul": {
      const id = textOptional(eveniment.identificator, 100);
      const titlu = textOptional(eveniment.titlu, 120);
      if (!id || !titlu) {
        return { stare: "subiect_invalid", context: copiaza(context) };
      }
      const subiectSuspendat = next.subiect_activ || (next.exercitiu_activ?.identificator
        ? { identificator: next.exercitiu_activ.identificator, titlu: "Exercițiul activ" }
        : null);
      if (subiectSuspendat && !next.subiecte_suspendate.some(
        x => x.identificator === subiectSuspendat.identificator
      )) next.subiecte_suspendate.push(subiectSuspendat);
      next.subiect_activ = { identificator: id, titlu };
      next.selectie = null;
      next.ultima_intentie = "schimbare_subiect";
      break;
    }
    case "revino_la_exercitiu": {
      if (!next.exercitiu_activ) {
        return { stare: "exercitiu_indisponibil", context: copiaza(context) };
      }
      next.subiect_activ = {
        identificator: next.exercitiu_activ.identificator,
        titlu: "Exercițiul activ"
      };
      next.subiecte_suspendate = next.subiecte_suspendate.filter(
        x => x.identificator !== next.exercitiu_activ.identificator
      );
      next.ultima_intentie = "revenire_la_exercitiu";
      break;
    }
    case "seteaza_pas": {
      if (!Number.isInteger(eveniment.pas) || eveniment.pas < 1 || eveniment.pas > 100) {
        return { stare: "pas_invalid", context: copiaza(context) };
      }
      next.pas_curent = eveniment.pas;
      next.ultima_intentie = "continuare_exercitiu";
      break;
    }
    case "sterge_selectia": {
      next.selectie = null;
      next.ultima_intentie = "selectie_eliminata";
      break;
    }
    default:
      return { stare: "eveniment_necunoscut", context: copiaza(context) };
  }

  return { stare: "context_actualizat", context: next };
}

/** Returnează un rezumat sigur, fără date personale sau răspunsuri de exercițiu. */
export function rezumatContextConversatie(context) {
  if (!obiectValid(context) || context.versiune !== 1) {
    return { stare: "context_invalid", rezumat: null };
  }
  return {
    stare: "context_valid",
    rezumat: {
      versiune: 1,
      tara: context.tara,
      limba: context.limba,
      exercitiu_activ: context.exercitiu_activ ? { ...context.exercitiu_activ } : null,
      pas_curent: context.pas_curent,
      element_selectat: context.selectie?.identificator || context.element_selectat || null,
      subiect_activ: context.subiect_activ ? { ...context.subiect_activ } : null,
      subiecte_suspendate: context.subiecte_suspendate.map(x => ({ ...x })),
      ultima_intentie: context.ultima_intentie
    }
  };
}
