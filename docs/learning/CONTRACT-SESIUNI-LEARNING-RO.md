# Contractul sesiunilor AWE Learning

**Stare:** implementat ca abstracție testabilă; nu este conectat la o bază de date și nu este activ în producție.

## Ce păstrează sesiunea

Doar rezumatul contextual necesar Companionului:
- țara și limba;
- disciplina, clasa și identificatorul exercițiului;
- pasul curent și elementul selectat;
- subiectul activ și subiectele suspendate;
- ultima intenție explicită.

Nu se salvează implicit transcriptul conversației, răspunsurile generate, numele, e-mailul sau alte date personale. Datele de cont/autentificare rămân separate de contextul pedagogic.

## Interfața adaptorului de stocare

Managerul primește un adaptor cu trei operații asincrone:
- `read(key)` — citește o înregistrare;
- `write(key, value)` — salvează o înregistrare;
- `remove(key)` — șterge o înregistrare.

Astfel, stocarea poate fi înlocuită ulterior fără schimbarea Companionului sau a endpointului. Adaptorul inclus `creeazaStocMemoriePentruTeste()` este exclusiv pentru teste/dezvoltare și pierde toate datele la repornire.

## Token și expirare

- Tokenul este opac, aleatoriu, generat prin `crypto.randomUUID()` fără separator.
- Tokenul este un secret de tip bearer: nu se pune în URL, nu se jurnalizează și nu se afișează în interfață.
- Durata implicită este 30 de minute; managerul acceptă între 1 minut și 24 de ore.
- Expirarea este absolută, nu se prelungește automat la fiecare mesaj.
- Sesiunea poate fi revocată explicit.
- Endpointul existent continuă să ceară autentificare, limitare trafic și context rezolvat server-side.

## Cerințe înainte de producție

Adaptorul persistent trebuie să ofere TTL/ștergere automată, criptare în tranzit și la stocare, izolare între utilizatori, acces minim, protecție la concurență și politici de retenție documentate. Cheile tokenurilor trebuie protejate; este preferabilă stocarea unui hash al tokenului în infrastructura de producție. Nu se configurează acum un furnizor, o bază de date sau un serviciu plătit.

## Integrare

Managerul poate fi conectat la endpoint prin `resolveContext: async ({ sessionToken }) => manager.rezolva(sessionToken)`. Înainte de folosirea în producție trebuie adăugate autentificarea reală și legarea sesiunii de principalul autorizat, astfel încât un token să nu poată fi folosit în afara contului/sesiunii căreia îi aparține.

Acest modul nu transformă demonstrația actuală într-un Companion AI activ și nu este inclus în build-ul public GitHub Pages.


## Izolarea sesiunii între elevi

Fiecare sesiune este legată la creare de un identificator intern stabil al principalului autentificat (`ownerId`). Acest identificator este stocat separat de rezumatul pedagogic și nu este trimis Companionului ca parte a contextului lecției.

- `creeaza(context, ownerId)` cere proprietarul autentificat.
- `rezolva(token, ownerId)` returnează contextul numai dacă proprietarul corespunde.
- `revoca(token, ownerId)` permite revocarea numai proprietarului.
- Pentru un token valid, dar aparținând altui elev, răspunsul este generic `sesiune_necunoscuta`, fără dezvăluirea existenței sesiunii.
- Autentificarea principalului este separată de tokenul sesiunii Learning. Endpointul apelează `authorize(request)`, apoi verifică tokenul pedagogic prin manager cu identificatorul principalului autentificat.

Endpointul poate primi direct `sessionManager`; alternativa `resolveContext` rămâne posibilă doar dacă adaptorul implementat de host aplică aceeași verificare de proprietar.


## Adaptor persistent criptat — implementat, neconectat la infrastructură

Fișierul `server/learning/persistent-session-store.mjs` oferă un adaptor generic pentru managerul de sesiuni. Nu alege un furnizor de baze de date și nu conține credențiale.

Interfața backend-ului:
- `get(key)` — citește plicul criptat sau întoarce `null`;
- `set(key, envelope, { ttlSeconds })` — salvează plicul și aplică TTL;
- `delete(key)` — șterge înregistrarea.

Protecții implementate:
- cheia backend este derivată ca SHA-256 din token; tokenul nu este folosit direct drept cheie de stocare;
- conținutul înregistrării este criptat cu AES-256-GCM;
- fiecare scriere folosește un IV aleatoriu nou;
- namespace-ul este autentificat ca date asociate criptării;
- modificarea plicului sau cheia greșită duce la refuzul decriptării;
- TTL-ul backend este calculat din expirarea absolută a sesiunii;
- cheia AES este injectată de server și nu este inclusă în repository.

**Limite rămase înainte de producție:**
- adaptorul nu este încă legat de un backend real;
- cheia AES trebuie furnizată dintr-un secret manager al hostului, cu rotație și procedură de recuperare;
- backend-ul ales trebuie să ofere TTL real, protecție la acces și backup adecvat;
- managerul actual folosește operații read/write separate; pentru concurență în producție trebuie adăugată o operație atomică/compare-and-set sau tranzacții, pentru a preveni actualizări concurente pierdute și coliziuni rare la creare;
- trebuie testate restaurarea backupului, ștergerea automată și comportamentul la indisponibilitatea backendului.

Testele adaptorului verifică criptarea, IV-ul nou, TTL, derivarea cheii, integritatea plicului și izolarea namespace-ului. Trecerea lor nu înseamnă că există deja o bază de date conectată sau un serviciu activ pentru elevi.
