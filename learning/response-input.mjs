/**
 * Construiește intrarea structurată pentru viitorul generator AI AWE Learning.
 *
 * Acest modul pregătește contextul și sursele; NU apelează un model și
 * NU generează text pentru elev. Materialele neaprobate rămân marcate.
 */

function esteObiect(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function textSigur(v, limita) {
  return typeof v === "string" && v.trim().length > 0 && v.length <= limita;
}

export function construiesteIntrareGenerator({ intrebare, rezultatContextual } = {}) {
  if (!textSigur(intrebare, 500) || !esteObiect(rezultatContextual)) {
    return { stare: "date_insuficiente", intrare: null };
  }

  if (rezultatContextual.stare === "clarificare_necesara") {
    return {
      stare: "clarificare_necesara",
      intrare: null,
      mesaj_clarificare: rezultatContextual.clarificare || null
    };
  }

  if (rezultatContextual.stare !== "context_recuperat_neaprobat" ||
      !esteObiect(rezultatContextual.context) ||
      !esteObiect(rezultatContextual.context_exercitiu) ||
      !esteObiect(rezultatContextual.politica_raspuns) ||
      !Array.isArray(rezultatContextual.fragmente)) {
    return { stare: "context_indisponibil", intrare: null };
  }

  const exercitiu = rezultatContextual.context_exercitiu;
  const fragmente = rezultatContextual.fragmente
    .filter(f => esteObiect(f) && textSigur(f.identificator, 120) &&
      textSigur(f.explicatie, 3000))
    .slice(0, 3)
    .map(f => ({
      identificator: f.identificator,
      titlu: textSigur(f.titlu, 200) ? f.titlu : "Fragment curricular",
      explicatie: f.explicatie,
      concepte: Array.isArray(f.concepte) ? f.concepte.slice(0, 8) : [],
      stare_editoriala: f.stare_editoriala || "necunoscuta",
      eligibil_pentru_publicare_elevi: f.eligibil_pentru_publicare_elevi === true
    }));

  return {
    stare: "intrare_pregatita_neaprobata",
    intrare: {
      sarcina: "Răspunde la întrebarea elevului folosind contextul și sursele furnizate.",
      intrebare_elev: intrebare.trim(),
      limba: "ro",
      context_invatare: {
        tara: rezultatContextual.context.tara,
        disciplina: exercitiu.disciplina,
        clasa: exercitiu.clasa,
        identificator_exercitiu: exercitiu.identificator_exercitiu,
        enunt: exercitiu.enunt,
        cerinta: exercitiu.cerinta,
        pas_curent: exercitiu.pas_curent,
        element_selectat: exercitiu.element_selectat
      },
      surse: fragmente,
      politica_raspuns: resultadoPolitica(rezultatContextual.politica_raspuns),
      instructiuni_provenienta: {
        materialele_sunt_aprobate_pentru_elevi: false,
        prezentare: "Nu prezenta materialele ca fiind revizuite sau aprobate. Dacă sursele nu susțin răspunsul, spune că informația disponibilă nu este suficientă."
      }
    }
  };
}

function resultadoPolitica(politica) {
  // Copie de date simple, fără referințe mutabile la obiectul apelantului.
  return JSON.parse(JSON.stringify(politica));
}
