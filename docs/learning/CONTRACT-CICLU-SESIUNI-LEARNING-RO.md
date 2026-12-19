# Contract HTTP — ciclul sesiunilor AWE Learning

**Stare:** implementare de referință în repository; neintegrată într-un serviciu HTTP de producție.  
**Limbă:** română.  
**Date:** exclusiv context pedagogic minim; fără transcript sau date personale în sesiune.

## Rute

Toate rutele acceptă exclusiv `POST`, JSON și folosesc autentificarea aplicației gazdă. Limitarea traficului primește principalul autentificat, niciodată tokenul pedagogic.

### 1. Crearea sesiunii

`POST /api/invatare/sesiuni/creeaza`

Cerere:

```json
{ "exercitiu_id": "ex-01-c" }
```

Serverul rezolvă exercițiul prin `resolveInitialContext({ principal, requestedExerciseId })`. Nu acceptă contextul pedagogic de la client. Înainte de creare, `canStartLearner({ principal, context })` trebuie să confirme explicit că materialul este eligibil și aprobat pentru elevi. Implicit, verificarea refuză.

Răspunsul `201` conține tokenul opac o singură dată și momentul expirării. Clientul îl păstrează în memorie și îl transmite ulterior numai în antetul `X-AWE-Session`; nu îl pune în URL, analytics sau loguri.

### 2. Actualizarea contextului

`POST /api/invatare/sesiuni/actualizeaza`

Antet: `X-AWE-Session: <token>`

Cerere:

```json
{ "eveniment": { "tip": "selecteaza_element", "element": "right-bracket" } }
```

Sunt acceptate tranzițiile definite în `learning/conversation-state.mjs`: selectarea/eliminarea unui element, schimbarea subiectului, revenirea la exercițiu și schimbarea pasului. Evenimentul este validat server-side, iar actualizarea este legată de proprietarul autentificat. Clientul nu poate trimite un nou owner ID sau înlocui întregul context.

### 3. Închiderea sesiunii

`POST /api/invatare/sesiuni/inchide`

Antet: `X-AWE-Session: <token>`

Revocă imediat tokenul, numai dacă sesiunea aparține principalului autentificat. Un token revocat nu mai poate fi folosit pentru mesaje sau actualizări.

## Coduri de răspuns uzuale

- `201 sesiune_creata` — sesiune creată; tokenul este returnat o singură dată.
- `200 sesiune_actualizata` / `sesiune_revocata` — operație încheiată.
- `401` — autentificare sau identitate stabilă absentă.
- `403 material_in_revizie` — materialul nu este aprobat pentru elevi.
- `404 sesiune_necunoscuta` — sesiune absentă sau aparținând altui utilizator; răspunsul nu dezvăluie existența ei.
- `410 sesiune_expirata` — sesiune expirată.
- `413 cerere_prea_mare` — corp peste limita de 2 KiB.
- `422` — exercițiu sau eveniment incompatibil cu contextul.

Răspunsurile folosesc `Cache-Control: no-store` și `X-Content-Type-Options: nosniff`.

## Dependențe obligatorii ale gazdei

- `authorize(request)` — autentificare reală, independentă de tokenul sesiunii.
- `rateLimit({ principal })` — limitare per principal.
- `sessionManager` — adaptor persistent cu izolare între utilizatori.
- `resolveInitialContext(...)` — rezolvă numai exerciții existente, corecte pentru România/limba română/clasa/programa cerută.
- `canStartLearner(...)` — verificare editorială explicită; nu activa până când materialul nu a trecut revizia independentă.
- Configurarea CORS a gazdei trebuie să permită numai originile AWE aprobate.

## Stare și limite

Fișierele `server/learning/session-endpoints.mjs` și `server/learning/session-store.mjs` sunt cod de referință server-side. Nu sunt incluse în PWA publică și nu constituie, singure, un backend online. Adaptorul în memorie este exclusiv pentru teste/dezvoltare. Producția necesită stocare persistentă cu TTL și ștergere automată, criptare, tokenuri protejate (ideal hash în repaus), control de acces, politică de retenție, observabilitate fără secrete și teste de securitate.

Endpointul de mesaje existent trebuie montat separat la `POST /api/invatare/mesaj`, folosind același manager de sesiuni și aceeași autentificare. Niciun furnizor AI, cheie API, bază de date sau serviciu plătit nu este configurat de această implementare.
