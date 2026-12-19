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
