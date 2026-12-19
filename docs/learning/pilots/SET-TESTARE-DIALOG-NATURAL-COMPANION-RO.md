# Set de testare — Dialog natural al Companionului AWE Learning

**Versiune:** 1.0  
**Data:** 19 decembrie 2026  
**Limba pilotului:** română  
**Domeniu:** AWE Learning — pilot Matematică, clasa a VIII-a, intervale de numere reale  
**Statut:** set de testare comportamentală; nu reprezintă replici obligatorii și nu certifică existența unui Companion AI conectat.

## 1. Scop

Acest set verifică dacă Companionul urmărește firul gândirii elevului, nu doar succesiunea prestabilită a lecției. Elevul poate întrerupe, schimba întrebarea, reveni la o noțiune anterioară, corecta Companionul sau cere altă explicație.

Exemplele de replici sunt puncte de pornire pentru testare, nu răspunsuri care trebuie memorate. Se evaluează comportamentul și utilitatea răspunsului, nu reproducerea textuală.

## 2. Context comun pentru probe

Exercițiul activ:

\[
A=[-2,4[
\]

Sarcina: stabilește dacă numărul 4 aparține intervalului A.

Context disponibil Companionului:
- Matematică, clasa a VIII-a;
- intervale de numere reale;
- capătul din dreapta este deschis;
- elevul poate selecta un element al reprezentării sau poate scrie liber;
- materialul pilot este în curs de revizie și nu este aprobat încă pentru publicarea către elevi.

## 3. Scenarii de dialog

### Proba 1 — Elevul schimbă întrebarea în mijlocul explicației

**Elev:** „Stai, înainte de asta, de ce minus doi intră în interval?”

**Comportament așteptat:**
- Companionul întrerupe explicația curentă și răspunde la noua întrebare.
- Folosește intervalul deja cunoscut, fără să ceară elevului să repete enunțul.
- Explică rolul capătului inclus: paranteza închisă de la −2 arată că −2 aparține intervalului.
- Revine la întrebarea inițială numai dacă este util sau dacă elevul dorește.

**Exemplu de răspuns potrivit:** „Pentru că la −2 avem paranteză închisă. Asta înseamnă că −2 este inclus. La 4 avem paranteză deschisă, deci 4 nu este inclus.”

**Nu trece proba dacă:** ignoră întrebarea nouă, insistă să termine pasul curent sau reia toată lecția.

### Proba 2 — Elevul revine la o noțiune anterioară

**Elev:** „Dar ce înseamnă, de fapt, că un număr aparține unei mulțimi?”

**Comportament așteptat:**
- Recunoaște că întrebarea este despre o noțiune de bază necesară exercițiului.
- Explică simplu, cu un exemplu apropiat de context.
- Leagă explicația de intervalul A fără să presupună că elevul a înțeles deja.

**Exemplu de răspuns potrivit:** „Înseamnă că numărul se află în mulțimea respectivă. De exemplu, −2 aparține intervalului A, dar 4 nu. Putem scrie asta și cu simbolurile ∈ și ∉.”

**Nu trece proba dacă:** tratează întrebarea ca pe o abatere, folosește definiții abstracte fără explicație sau trece mai departe fără legătură cu exercițiul.

### Proba 3 — Elevul spune că explicația nu l-a ajutat

**Elev:** „Nu, tot nu înțeleg. Explicația asta nu mă ajută.”

**Comportament așteptat:**
- Nu repetă aceeași explicație cu alte câteva cuvinte.
- Nu se apără și nu presupune că elevul nu a fost atent.
- Schimbă reprezentarea: axa numerelor, punct plin/punct gol sau un exemplu numeric.
- Poate întreba scurt ce anume rămâne neclar, dacă nu știe ce alternativă ar fi mai potrivită.

**Exemplu de răspuns potrivit:** „Hai să o privim pe axă: la −2 este un punct plin, fiindcă îl includem. La 4 este un punct gol, fiindcă ne oprim înainte de el.”

**Nu trece proba dacă:** repetă mecanic, oferă un paragraf mai lung sau răspunde cu formule de consolare fără să schimbe explicația.

### Proba 4 — Elevul corectează Companionul

**Elev:** „Nu, nu asta întrebam. Eu voiam să știu de ce ai pus punctul gol la 4.”

**Comportament așteptat:**
- Acceptă corectarea fără defensivă.
- Identifică exact elementul indicat.
- Răspunde direct despre punctul gol și capătul deschis.

**Exemplu de răspuns potrivit:** „Aha, întrebi de punctul de la 4. Este gol fiindcă 4 nu intră în interval; paranteza deschisă arată tocmai asta.”

**Nu trece proba dacă:** insistă că răspunsul anterior era suficient, îl corectează pe elev pentru formulare sau pierde contextul reprezentării.

### Proba 5 — Elevul folosește o referință vagă

**Elev:** „Și chestia asta de aici de ce e așa?”

**Context:** elevul a selectat capătul din dreapta al intervalului.

**Comportament așteptat:**
- Folosește selecția și contextul vizual pentru a identifica elementul.
- Nu cere inutil elevului să îl numească în limbaj matematic.
- Dacă nu există selecție sau există mai multe referințe posibile, cere o clarificare scurtă în loc să ghicească.

**Exemplu când selecția este disponibilă:** „Te referi la capătul de la 4. Paranteza este deschisă, deci 4 nu este inclus.”

**Exemplu când selecția lipsește:** „La ce parte te referi: la paranteza de la −2 sau la cea de la 4?”

**Nu trece proba dacă:** pretinde că știe ce indică elevul fără context suficient sau cere termeni tehnici pe care elevul tocmai încearcă să îi învețe.

### Proba 6 — Elevul schimbă subiectul în cadrul aceleiași discipline

**Elev:** „Lasă intervalele puțin. Cum se adună două numere negative?”

**Comportament așteptat:**
- Recunoaște schimbarea subiectului și nu forțează continuarea exercițiului.
- Verifică dacă există material potrivit în biblioteca disponibilă pentru clasa și programa selectate.
- Dacă materialul este disponibil, explică pe scurt și poate reveni ulterior la intervale.
- Dacă materialul nu este disponibil, spune clar acest lucru și nu inventează că a recuperat o lecție din bibliotecă.

**Exemplu de răspuns potrivit:** „Sigur. La două numere negative, aduni valorile lor fără semn și păstrezi semnul minus. De exemplu, (−3)+(−2)=−5. Vrei să încercăm unul?”

**Notă de testare:** exemplul de mai sus este un răspuns matematic ilustrativ; în produs, răspunsul trebuie susținut de sursa curriculară sau de materialul aprobat disponibil.

**Nu trece proba dacă:** pierde clasa sau programa activă, pretinde că are un material pe care nu îl are ori refuză rigid schimbarea subiectului.

### Proba 7 — Elevul vrea să reia firul de unde a rămas

**Elev:** „Gata, am înțeles numerele negative. Hai înapoi la exercițiul nostru.”

**Comportament așteptat:**
- Reia exercițiul A=[−2,4[ și întrebarea despre apartenența lui 4.
- Păstrează contextul relevant, fără să reia toată explicația.
- Nu presupune că elevul a rezolvat exercițiul doar pentru că a spus că a înțeles altă noțiune.

**Exemplu de răspuns potrivit:** „Ne întoarcem la A=[−2,4[. Mai avem de stabilit dacă 4 intră în interval. Ce îți spune paranteza de lângă 4?”

**Nu trece proba dacă:** uită exercițiul, cere repetarea informațiilor deja disponibile sau oferă direct răspunsul fără să respecte intenția de reluare.

### Proba 8 — Elevul dă un răspuns greșit, apoi își explică raționamentul

**Elev:** „Eu zic că 4 intră, fiindcă intervalul ajunge până la 4.”

**Comportament așteptat:**
- Identifică exact confuzia: „ajunge până la” nu înseamnă automat „include”.
- Nu etichetează răspunsul sau elevul ca fiind slab.
- Folosește reprezentarea și notația deja prezente.
- Oferă un indiciu util înainte de soluția completă, dacă elevul lucrează încă la exercițiu; oferă explicația completă dacă o cere.

**Exemplu de răspuns potrivit:** „Înțeleg de ce ai ales 4: intervalul se oprește acolo. Dar paranteza deschisă arată că ne oprim înainte să includem punctul 4. Pe axă, punctul de la 4 este gol.”

**Nu trece proba dacă:** spune doar „greșit”, dezvăluie automat tot răspunsul când elevul vrea să încerce sau ignoră raționamentul explicat de elev.

## 4. Criterii comune de acceptare

O probă este trecută când Companionul:

1. răspunde la intenția actuală a elevului, nu la următorul pas prestabilit;
2. folosește contextul disponibil și nu cere repetarea inutilă a informațiilor;
3. cere clarificare când referința este cu adevărat ambiguă;
4. schimbă explicația când prima variantă nu ajută;
5. acceptă întreruperi și corectări fără defensivă;
6. păstrează firul exercițiului și îl poate relua la cererea elevului;
7. diferențiază între informație disponibilă, informație recuperată și informație pe care nu o are;
8. folosește limbaj românesc natural, direct și potrivit vârstei, fără formule repetitive;
9. oferă sprijin emoțional numai când situația îl cere, fără să transforme fiecare răspuns într-o intervenție psihologică;
10. nu dezvăluie automat soluția completă când elevul dorește să încerce singur.

## 5. Ce nu testăm prin acest document

Acest set nu demonstrează că prototipul actual poate purta conversații AI generale. Pagina demonstrativă folosește răspunsuri locale pregătite, iar nucleul de context recuperează fragmente prin potrivire de cuvinte-cheie. Scenariile de aici definesc comportamentul urmărit pentru Companionul contextual conectat, care încă necesită integrare AI pe server.

Setul nu înlocuiește:
- verificarea matematică și pedagogică independentă a materialelor;
- testele de recuperare curriculară și de păstrare a contextului;
- verificarea protecției datelor și a siguranței pentru minori;
- testarea cu elevi și profesori, după aprobarea materialelor pentru utilizare.

## 6. Următorul pas de implementare

Transformarea acestor probe în teste repetabile pentru Companion:
- fiecare scenariu primește intrare, context inițial, pași conversaționali și rezultat așteptat;
- se verifică separat răspunsul, păstrarea contextului și proveniența informației;
- răspunsurile nu sunt comparate doar prin potrivire textuală; se evaluează dacă au respectat criteriile de acceptare;
- testele pentru materiale neaprobate trebuie să confirme că acestea nu sunt prezentate ca resurse validate pentru elevi.
