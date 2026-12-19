# Endpoint server-side AWE Learning — contract și limite

**Stare:** schelet tehnic implementat; neconfigurat și nedisponibil public  
**Pilot:** România · Matematică · clasa a VIII-a · limba română

## Ce există în repository

- `server/learning/endpoint.mjs`: handler HTTP bazat pe Web Request/Response, fără dependențe externe.
- `learning/companion-core.mjs`: recuperarea deterministă a contextului și a fragmentelor.
- `learning/generator-adapter.mjs`: interfață injectabilă pentru un generator viitor, fără furnizor implicit.
- `tests/learning-endpoint.test.mjs`: teste pentru autentificare, limitare trafic, CORS, sesiune, aprobare editorială și răspunsuri.

## Fluxul unei cereri

1. Browserul trimite numai mesajul și un token opac de sesiune în headerul `X-AWE-Session`.
2. Handlerul verifică originea permisă, metoda, tipul conținutului și dimensiunea corpului (maximum 4 KiB).
3. Serviciul server-side autentifică sesiunea și aplică limitarea cererilor.
4. Contextul conversației este recuperat din stocarea server-side prin `resolveContext`. Contextul trimis suplimentar de browser este ignorat.
5. Nucleul AWE recuperează exercițiul, pasul, elementul selectat și fragmentele curriculare.
6. Referințele ambigue primesc o cerere de clarificare; nu se apelează generatorul.
7. Materialele nu ajung la generator pentru răspuns destinat elevului până când `canServeLearner` nu confirmă explicit aprobarea.
8. Chiar și după aprobarea editorială, răspunsul este returnat numai dacă adaptorul marchează explicit `poate_fi_afisat_elevului: true`.

## Contractul serviciilor injectate

- `authorize(request, sessionToken)` — verifică sesiunea și returnează un principal sau `null`.
- `rateLimit({ principal, sessionToken })` — returnează `{ allowed: boolean, retryAfterSeconds?: number }`.
- `resolveContext({ principal, sessionToken })` — citește contextul din stocarea privată a sesiunii.
- `generator.genereaza({ intrebare, rezultatContextual })` — adaptorul server-side către viitorul model.
- `canServeLearner({ principal, rezultatContextual })` — verificare editorială explicită; implicit returnează `false`.

Toate serviciile sunt obligatorii înainte de activare. Lipsa lor produce răspuns de serviciu indisponibil, nu un fallback care pretinde că AI funcționează.

## Separarea dintre frontend și backend

Workflow-ul GitHub Pages copiază explicit aplicația și directorul `learning/`, dar nu copiază directorul `server/` în site-ul public. Handlerul nu trebuie mutat în frontend și nu trebuie publicat ca script de browser.

Acest endpoint este doar un modul de handler. Nu există încă:
- host backend ales sau configurat;
- rută publică activă;
- autentificare/sesiune implementată de un furnizor de hosting;
- stocare server-side pentru sesiuni;
- limitator de trafic persistent;
- model AI sau cheie API;
- politică de retenție operațională și monitorizare.

Nu se configurează chei API în repository, în aplicația PWA sau în variabile publice de build.

## Decizii de activare care rămân deschise

Înainte de conectarea unui model real trebuie comparate opțiunile de hosting și furnizori în funcție de cost, regiunea de procesare și retenția datelor, protecția minorilor, securitate, limite de utilizare și posibilitatea de a dezactiva serviciul. Nicio opțiune plătită nu este presupusă sau activată.

## Starea materialelor pilot

Materialele pentru intervale de numere reale sunt originale AWE, dar se află încă în revizie și nu au verificare independentă. Prin urmare, `canServeLearner` rămâne implicit `false`; endpointul nu poate livra răspunsuri generate elevilor în starea actuală.
