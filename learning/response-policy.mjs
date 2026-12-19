/**
 * Politica de răspuns pentru Companionul AWE Learning.
 *
 * Produce instrucțiuni structurate pentru un viitor generator AI.
 * Nu generează text pentru elev, nu detectează emoții și nu pretinde
 * că există deja o conversație AI conectată.
 */

const MAX_INTREBARE = 500;

export function construiestePoliticaRaspuns({
  intrebare,
  context,
  fragmente = [],
  referinta = null
} = {}) {
  if (typeof intrebare !== "string" || !intrebare.trim() ||
      intrebare.length > MAX_INTREBARE || !context || typeof context !== "object" ||
      !Array.isArray(fragmente)) {
    return { stare: "date_insuficiente", politica: null };
  }

  const surse = fragmente
    .filter(f => f && typeof f.identificator === "string")
    .map(f => ({
      identificator: f.identificator,
      stare_editoriala: f.stare_editoriala || "necunoscuta",
      eligibil_pentru_publicare_elevi: f.eligibil_pentru_publicare_elevi === true
    }));

  return {
    stare: "politica_pregatita",
    politica: {
      limba_raspunsului: "ro",
      prioritate: "raspunde_direct_la_intrebarea_elevului",
      lungime_implicita: "scurta",
      ordine: [
        "raspunsul_sau_explicatia_necesara",
        "un_exemplu_scurt_daca_face_conceptul_mai_clar",
        "o_intrebare_de_verificare_numai_daca_este_utila"
      ],
      foloseste_contextul: {
        exercitiu: context.exercitiu_activ?.identificator || null,
        pas_curent: context.pas_curent || null,
        element_selectat: context.element_selectat || null
      },
      gestionarea_referintei: referinta?.stare === "clarificare_necesara"
        ? "cere_clarificarea_inainte_de_a_raspunde"
        : "foloseste_elementul_identificat_fara_sa_repete_intrebarea",
      stil: {
        natural_si_direct: true,
        respectuos_de_la_egal_la_egal: true,
        fara_introduceri_de_forma: true,
        fara_reasigurari_repetitive: true,
        fara_psihologizare_automata: true,
        fara_imitație_forțata_a_limbajului_copilului: true
      },
      adaptare: {
        explica_altfel_daca_elevul_spune_ca_nu_a_inteles: true,
        ofera_indiciu_daca_elevul_lucreaza_la_exercitiu: true,
        ofera_solutia_completa_daca_elevul_o_cere: true,
        sprijin_emotional: "optional_si_proportional; nu_deduce_starea_dintr_un_singur_mesaj",
        verificare_intelegere: "selectiva_nu_automata"
      },
      limite: [
        "nu_ghici_referinte_ambigue",
        "nu_inventa_informatii_absente_din_surSe",
        "nu_prezenta_materialele_neaprobate_ca_materiale_verificate",
        "nu_expune_cheia_de_raspuns_daca_elevul_cere_doar_un_indiciu",
        "recunoaste_cand_contextul_sau_sursa_nu_sunt_suficiente"
      ],
      surse_recuperate: surse,
      statut: "contract_de_comportament_pentru_generator_neimplementat"
    }
  };
}
