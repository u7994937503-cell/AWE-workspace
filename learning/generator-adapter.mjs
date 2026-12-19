/**
 * Adaptor server-side, independent de furnizor, pentru generatorul AWE Learning.
 *
 * Nu configurează și nu apelează implicit niciun model. Un generator concret
 * poate fi injectat numai în serviciul server-side, niciodată din interfața PWA.
 * Rezultatele rămân nepublicabile pentru elevi cât timp sursele sunt în revizie.
 */

import { construiesteIntrareGenerator } from "./response-input.mjs";

function esteObiect(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function textValabil(v, limita = 4000) {
  return typeof v === "string" && v.trim().length > 0 && v.length <= limita;
}

/**
 * Creează un adaptor cu un contract minimal:
 * generator.genereaza(intrare) -> Promise<{ raspuns: string, surse_folosite?: string[] }>
 *
 * Implementarea concretă a furnizorului, autentificarea și secretele aparțin
 * exclusiv serverului. Acest modul nu conține chei, URL-uri sau SDK-uri externe.
 */
export function creeazaAdaptorGenerator({ generator = null } = {}) {
  return {
    async genereaza({ intrebare, rezultatContextual } = {}) {
      const pregatire = construiesteIntrareGenerator({ intrebare, rezultatContextual });

      if (pregatire.stare === "clarificare_necesara") {
        return {
          stare: "clarificare_necesara",
          raspuns: pregatire.mesaj_clarificare,
          poate_fi_afisat_elevului: false,
          apel_generator: false
        };
      }

      if (pregatire.stare !== "intrare_pregatita_neaprobata") {
        return {
          stare: pregatire.stare,
          raspuns: null,
          poate_fi_afisat_elevului: false,
          apel_generator: false
        };
      }

      if (!esteObiect(generator) || typeof generator.genereaza !== "function") {
        return {
          stare: "generator_neconfigurat",
          raspuns: null,
          poate_fi_afisat_elevului: false,
          apel_generator: false,
          motiv: "Nu este configurat niciun generator server-side."
        };
      }

      let rezultat;
      try {
        rezultat = await generator.genereaza(pregatire.intrare);
      } catch {
        return {
          stare: "eroare_generator",
          raspuns: null,
          poate_fi_afisat_elevului: false,
          apel_generator: true,
          motiv: "Generatorul nu a putut procesa cererea."
        };
      }

      if (!esteObiect(rezultat) || !textValabil(rezultat.raspuns)) {
        return {
          stare: "raspuns_generator_invalid",
          raspuns: null,
          poate_fi_afisat_elevului: false,
          apel_generator: true
        };
      }

      const idSursaPermise = new Set(pregatire.intrare.surse.map(s => s.identificator));
      const surseFolosite = Array.isArray(rezultat.surse_folosite)
        ? rezultat.surse_folosite.filter(id => typeof id === "string" && idSursaPermise.has(id))
        : [];

      return {
        stare: "raspuns_generat_neaprobat",
        raspuns: rezultat.raspuns.trim(),
        surse_folosite: surseFolosite,
        poate_fi_afisat_elevului: false,
        apel_generator: true,
        motiv: "Răspunsul este destinat verificării interne; materialele pilotului nu sunt încă aprobate pentru elevi."
      };
    }
  };
}
