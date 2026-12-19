/**
 * Material curricular structurat pentru biblioteca AWE Learning.
 * Conținut original AWE, în limba română.
 * Statutul editorial este păstrat la nivel de material și de fragment.
 */

export const material = {
  identificator: "lectie-ro-mate-viii-intervale-reale",
  titlu: "Intervale de numere reale",
  tara: "România",
  limba: "ro",
  disciplina: "Matematică",
  clasa: "a VIII-a",
  programa: {
    identificator: "RO-MAT-V-VIII-2017",
    denumire: "Programa școlară pentru Matematică, clasele a V-a–a VIII-a",
    act_aprobare: "OMEN nr. 3393/28.02.2017",
    tip: "programa_școlară_generală"
  },
  competente: ["1.1", "2.1"],
  tip_material: "explicație_originală_AWE",
  versiune: "1.0",
  data: "2026-12-19",
  stare_editoriala: "în curs de revizie",
  eligibil_pentru_publicare_elevi: false,
  verificare_independenta: "neefectuată",
  provenienta: {
    natura_continutului: "conținut original redactat de AWE",
    sursa_curriculara: "https://www.edu.ro/Ordin_ministru_3393_2017",
    document_curricular: "https://isjiasi.ro/wp-content/uploads/2024/11/OMEN-3393_MATEMATICA-SI-STIINTE-ALE-NATURII.pdf",
    observatie: "Programa stabilește competențele și conținuturile; explicațiile de mai jos sunt redactare originală AWE, nu text oficial și nu reproduc un manual."
  },
  fragmente: [
    {
      identificator: "intervale-definitie",
      titlu: "Ce este un interval",
      concepte: ["interval numeric", "numere reale", "capete ale intervalului"],
      termeni_cautare: ["ce înseamnă interval", "interval de numere", "numere între două valori", "explică intervalul"],
      explicatie: "Un interval reprezintă o mulțime de numere reale aflate între anumite limite. În funcție de notație, una sau ambele limite pot fi incluse ori excluse. Între două numere reale distincte există întotdeauna și alte numere reale; de aceea, intervalul [2, 5] nu conține doar numerele întregi 2, 3, 4 și 5.",
      intrebare_de_verificare: "Intervalul [2, 5] conține și numărul 2,5?",
      raspuns_verificare: "Da. Numărul 2,5 este între 2 și 5."
    },
    {
      identificator: "capete-incluse-excluse",
      titlu: "Capăt inclus și capăt exclus",
      concepte: ["capăt inclus", "capăt exclus", "paranteză pătrată", "paranteză deschisă"],
      termeni_cautare: ["paranteză pătrată", "paranteză deschisă", "paranteză orientată invers", "capăt inclus", "capăt exclus", "punct plin", "punct gol", "de ce nu intră capătul"],
      explicatie: "Paranteza pătrată indică faptul că valoarea de la acel capăt este inclusă în interval. Paranteza deschisă, orientată spre exterior în notația românească [a, b[, indică faptul că valoarea de la acel capăt este exclusă. Pe axă, capătul inclus se desenează cu punct plin, iar capătul exclus cu punct gol.",
      intrebare_de_verificare: "În intervalul [1, 4[, numărul 4 este inclus?",
      raspuns_verificare: "Nu. Paranteza deschisă de la 4 arată că 4 este exclus."
    },
    {
      identificator: "reprezentare-pe-axa",
      titlu: "Reprezentarea pe axa numerelor",
      concepte: ["axă numerică", "punct plin", "punct gol", "reprezentare grafică"],
      termeni_cautare: ["desenează intervalul", "axa numerelor", "cum reprezint", "punct plin", "punct gol"],
      explicatie: "Pe axa numerelor, marcăm capătul inclus cu un punct plin și capătul exclus cu un punct gol. Porțiunea dintre capete reprezintă numerele intervalului. Desenul arată apartenența capetelor, nu trebuie să fie o măsurare exactă a distanțelor."
    },
    {
      identificator: "apartenenta-la-interval",
      titlu: "Apartenența unui număr la un interval",
      concepte: ["apartenență", "simbolul ∈", "simbolul ∉", "verificarea capetelor"],
      termeni_cautare: ["aparține", "nu aparține", "simbolul epsilon", "este în interval", "numărul intră în interval"],
      explicatie: "Pentru a verifica dacă un număr aparține unui interval, verificăm mai întâi dacă se află între limite. Dacă este chiar la un capăt, verificăm dacă acel capăt este inclus. Simbolul ∈ înseamnă «aparține», iar ∉ înseamnă «nu aparține».",
      intrebare_de_verificare: "Dacă A = [−3, 2[, numărul 2 aparține lui A?",
      raspuns_verificare: "Nu. Numărul 2 este capăt exclus."
    },
    {
      identificator: "trecere-inegalitate-interval",
      titlu: "Legătura dintre inegalitate și interval",
      concepte: ["inegalitate", "notație de interval", "mai mic", "mai mare", "infinit"],
      termeni_cautare: ["inegalitate", "transformă în interval", "x mai mic", "x mai mare", "infinit", "cum scriu intervalul"],
      explicatie: "Condiția 2 ≤ x < 5 se scrie x ∈ [2, 5[. Semnul ≤ arată că 2 este inclus, iar semnul < arată că 5 este exclus. Infinitul nu este un număr real și nu poate fi inclus într-un interval.",
      intrebare_de_verificare: "Cum scriem condiția x > 3 ca interval?",
      raspuns_verificare: "Scriem x ∈ ]3, +∞[."
    },
    {
      identificator: "intersectia-intervalelor",
      titlu: "Intersecția intervalelor",
      concepte: ["intersecție", "partea comună", "mulțimea vidă"],
      termeni_cautare: ["intersecție", "partea comună", "ce au în comun", "simbolul intersecției", "mulțimea vidă"],
      explicatie: "Intersecția a două intervale conține numerele care aparțin ambelor intervale. Pentru A = [−2, 3] și B = ]1, 5], partea comună este ]1, 3]. Dacă nu există niciun număr comun, intersecția este mulțimea vidă, notată ∅.",
      intrebare_de_verificare: "Dacă A = ]1, 3[ și B = [3, 7], care este intersecția?",
      raspuns_verificare: "Intersecția este ∅, deoarece primul interval nu îl conține pe 3."
    },
    {
      identificator: "reuniunea-intervalelor",
      titlu: "Reuniunea intervalelor",
      concepte: ["reuniune", "toate valorile acoperite", "intervale distincte"],
      termeni_cautare: ["reuniune", "toate numerele", "cel puțin unul", "simbolul reuniunii", "intervale separate"],
      explicatie: "Reuniunea a două intervale conține numerele care aparțin cel puțin unuia dintre ele. Dacă intervalele se suprapun sau se ating într-un punct inclus, reuniunea poate fi un singur interval. Dacă rămâne un gol între ele, păstrăm două intervale distincte.",
      intrebare_de_verificare: "Dacă C = [1, 2] și D = [4, 5], putem scrie C ∪ D = [1, 5]?",
      raspuns_verificare: "Nu. Între 2 și 4 există un gol. Reuniunea este [1, 2] ∪ [4, 5]."
    }
  ]
};

/** Căutare simplă, deterministă, după concepte și expresii de căutare. */
export function cautaFragmente(intrebare, limita = 3) {
  const q = String(intrebare || "").toLocaleLowerCase("ro").normalize("NFD").replace(/\p{Diacritic}/gu, "").trim();
  if (!q) return [];
  const cuvinte = q.split(/[^\p{L}\p{N}]+/u).filter(c => c.length > 2);
  const evaluate = material.fragmente.map(fragment => {
    const termeni = [...fragment.concepte, ...fragment.termeni_cautare, fragment.titlu]
      .join(" ").toLocaleLowerCase("ro").normalize("NFD").replace(/\p{Diacritic}/gu, "");
    const scor = cuvinte.reduce((total, cuvant) => total + (termeni.includes(cuvant) ? 1 : 0), 0);
    return { fragment, scor };
  }).filter(x => x.scor > 0).sort((a, b) => b.scor - a.scor);
  return evaluate.slice(0, Math.max(1, Math.min(limita, 5))).map(x => ({
    ...x.fragment,
    scor_potrivire: x.scor,
    stare_editoriala: material.stare_editoriala,
    eligibil_pentru_publicare_elevi: material.eligibil_pentru_publicare_elevi
  }));
}
