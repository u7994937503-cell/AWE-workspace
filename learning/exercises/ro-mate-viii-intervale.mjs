/**
 * Context structurat pentru exercițiile pilot AWE Learning.
 * Datele sunt originale AWE și rămân în revizie; nu sunt încă aprobate pentru elevi.
 * Răspunsurile complete sunt păstrate separat de contextul returnat în timpul lucrului.
 */

const statut = {
  stare_editoriala: "în curs de revizie",
  eligibil_pentru_publicare_elevi: false,
  verificare_independenta: "neefectuată"
};

const exercitii = [{
  identificator: "ex-01-c",
  identificator_fisa: "exercitii-ro-mate-viii-intervale-reale",
  identificator_lectie: "lectie-ro-mate-viii-intervale-reale",
  tara: "România",
  limba: "ro",
  disciplina: "Matematică",
  clasa: "a VIII-a",
  enunt: "Fie A = [−2, 4[. Stabilește dacă numărul 4 aparține intervalului A.",
  cerinta: "Verifică apartenența numărului 4 la interval.",
  elemente: {
    "left-bracket": {
      rol: "capătul din stânga al intervalului",
      fragment_asociat: "capete-incluse-excluse",
      explicatie_contextuala: "Paranteza pătrată de la capătul −2 arată că −2 este inclus în interval."
    },
    "right-bracket": {
      rol: "capătul din dreapta al intervalului",
      fragment_asociat: "capete-incluse-excluse",
      explicatie_contextuala: "Paranteza deschisă [ de la capătul 4 arată că 4 este exclus din interval."
    },
    "whole-interval": {
      rol: "întregul interval",
      fragment_asociat: "apartenenta-la-interval",
      explicatie_contextuala: "Trebuie să verificăm dacă numărul se află între capete și dacă un capăt este inclus."
    }
  },
  pasi: [
    {
      numar: 1,
      titlu: "Privește unde se află numărul",
      indicatie: "Numărul 4 este chiar una dintre limitele intervalului sau se află între cele două limite?",
      fragment_asociat: "apartenenta-la-interval",
      concept: "compararea numărului cu limitele intervalului",
      eroare_posibila: "Confundarea unui capăt cu un număr aflat între capete."
    },
    {
      numar: 2,
      titlu: "Verifică paranteza de la capăt",
      indicatie: "La capătul 4 apare o paranteză deschisă. Ce ne spune acest semn despre includerea capătului?",
      fragment_asociat: "capete-incluse-excluse",
      concept: "capăt inclus sau exclus",
      eroare_posibila: "Presupunerea că orice capăt al intervalului este inclus."
    },
    {
      numar: 3,
      titlu: "Formulează concluzia",
      indicatie: "Folosește ce ai observat despre paranteză pentru a decide dacă 4 aparține intervalului.",
      fragment_asociat: "apartenenta-la-interval",
      concept: "apartenența unui capăt la interval"
    }
  ],
  raspuns_complet: {
    rezultat: "4 ∉ A",
    explicatie: "Numărul 4 este capătul din dreapta al intervalului, iar paranteza deschisă arată că acest capăt este exclus."
  },
  statut
}];

function normalizeazaElement(element) {
  return ["left-bracket", "right-bracket", "whole-interval"].includes(element) ? element : null;
}

/**
 * Returnează numai contextul necesar pentru ajutorul curent.
 * Nu include răspunsul complet și nici pașii viitori.
 */
export function recupereazaContextExercitiu({
  tara, limba, disciplina, clasa, identificator_exercitiu,
  pas_curent = 1, element_selectat = null
} = {}) {
  const exercitiu = exercitii.find(e =>
    e.identificator === identificator_exercitiu &&
    e.tara === tara && e.limba === limba &&
    e.disciplina === disciplina && e.clasa === clasa
  );
  if (!exercitiu) {
    return { stare: "exercitiu_indisponibil", context: null };
  }

  const numarPas = Number.isInteger(pas_curent) ? pas_curent : 1;
  const pas = exercitiu.pasi.find(p => p.numar === numarPas);
  if (!pas) return { stare: "pas_indisponibil", context: null };

  const element = normalizeazaElement(element_selectat);
  const detaliuElement = element ? exercitiu.elemente[element] : null;
  return {
    stare: "context_exercitiu_gasit_neaprobat",
    context: {
      identificator_exercitiu: exercitiu.identificator,
      identificator_fisa: exercitiu.identificator_fisa,
      identificator_lectie: exercitiu.identificator_lectie,
      enunt: exercitiu.enunt,
      cerinta: exercitiu.cerinta,
      pas_curent: { ...pas },
      element_selectat: element ? {
        identificator: element,
        rol: detaliuElement.rol,
        fragment_asociat: detaliuElement.fragment_asociat,
        explicatie_contextuala: detaliuElement.explicatie_contextuala
      } : null,
      fragment_asociat: detaliuElement?.fragment_asociat || pas.fragment_asociat,
      disciplina: exercitiu.disciplina,
      clasa: exercitiu.clasa,
      limba: exercitiu.limba,
      ...exercitiu.statut
    }
  };
}
