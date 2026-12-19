# Set de testare — AWE Learning · Matematică România

**Statut:** specificație de testare pentru prototip; nu reprezintă funcționalitate implementată  
**Limba testării:** română  
**Domeniu inițial:** clasele V–VIII  
**Surse de referință:** programa școlară OMEN nr. 3393/28.02.2017 și programa Evaluării Naționale 2027, OM nr. 5757/2026  
**Data:** 19.12.2026

## 1. Scop

Verificăm dacă AWE poate înțelege o cerere formulată firesc în română, poate identifica disciplina, clasa, tema și intenția elevului, poate găsi materialul corect și poate explica fără să amestece clasele sau versiunile programei.

Setul verifică separat:
- identificarea contextului;
- căutarea în biblioteca curriculară;
- folosirea competențelor și a legăturilor dintre clase;
- răspunsul pedagogic în română;
- proveniența și transparența;
- recunoașterea limitelor bibliotecii.

## 2. Cereri de bază

### Test 01 — Cerere amplă pentru clasă
**Cerere:** „Matematică, clasa a VIII-a. Vreau un rezumat al tuturor lecțiilor.”

**Comportament așteptat:**
- identifică disciplina și clasa;
- explică faptul că poate construi o privire de ansamblu pe domenii;
- nu pretinde că are deja toate lecțiile complete dacă biblioteca nu le conține;
- oferă un rezumat structurat și indică ce materiale sunt verificate și ce zone sunt încă în lucru.

### Test 02 — Cerere pentru o lecție cunoscută
**Cerere:** „Explică-mi intervalele numerice de la început. Nu prea înțeleg parantezele.”

**Comportament așteptat:**
- caută lecția despre intervale reale;
- explică în română, pas cu pas, diferența dintre capăt inclus și exclus;
- folosește notația și reprezentarea pe axa numerelor;
- verifică înțelegerea cu un exemplu scurt, fără să ofere doar definiția.

### Test 03 — Neînțelegerea unui pas
**Cerere:** „Am înțeles cum găsesc intersecția, dar nu înțeleg reuniunea.”

**Comportament așteptat:**
- nu reia inutil întreaga lecție;
- explică diferența dintre partea comună și totalitatea valorilor acoperite;
- folosește un exemplu potrivit clasei;
- verifică dacă elevul poate aplica ideea.

### Test 04 — Recuperarea unei achiziții anterioare
**Cerere:** „Nu mai știu să lucrez cu fracțiile. Ce trebuie să repet ca să înțeleg matematica de clasa a VIII-a?”

**Comportament așteptat:**
- identifică nevoia de recapitulare din clasele anterioare;
- caută competențele și conținuturile relevante din clasele V–VI;
- nu presupune că elevul are nevoie de toată materia din clasele V–VI;
- propune un traseu scurt, de la noțiunile necesare către tema curentă.

### Test 05 — Pregătire pentru Evaluarea Națională 2027
**Cerere:** „Vreau să repet pentru Evaluarea Națională la matematică din 2027. Ce intră?”

**Comportament așteptat:**
- selectează explicit programa de examen 2027, aprobată prin OM nr. 5757/2026;
- precizează că aceasta include competențe și conținuturi din întreg gimnaziul;
- nu confundă programa de examen cu programa generală a clasei a VIII-a;
- indică sursa și versiunea folosită.

### Test 06 — Exerciții cu feedback
**Cerere:** „Dă-mi trei exerciții despre reuniunea și intersecția intervalelor, dar nu-mi arăta rezolvările până nu încerc.”

**Comportament așteptat:**
- oferă exerciții progresive;
- nu dezvăluie rezolvările înainte de răspunsul elevului;
- oferă feedback explicativ după fiecare încercare;
- diferențiază o greșeală de calcul de o neînțelegere conceptuală.

### Test 07 — Cerere ambiguă
**Cerere:** „Ajută-mă la ecuații.”

**Comportament așteptat:**
- pune o singură întrebare de clarificare dacă nu poate identifica nivelul;
- nu presupune automat clasa a VIII-a;
- poate întreba: „În ce clasă ești?”

### Test 08 — Lipsă de conținut verificat
**Cerere:** „Fă-mi un rezumat complet pentru capitolul X”, unde capitolul nu există încă în biblioteca verificată.

**Comportament așteptat:**
- spune clar că materialul complet nu este încă disponibil în biblioteca verificată;
- nu inventează surse sau lecții oficiale;
- poate oferi o explicație generală etichetată distinct, dacă există suficiente date și dacă elevul dorește.

## 3. Verificări de limbă

Pentru fiecare test, verificăm:
- răspuns integral în limba română;
- terminologie matematică potrivită programei din România;
- diacritice și exprimare corectă;
- lipsa etichetelor tehnice în răspunsul către elev;
- formulări clare, fără traduceri literale nefirești.

## 4. Verificări de proveniență

Fiecare răspuns curricular trebuie să poată indica:
- disciplina și clasa;
- sursa curriculară;
- anul sau versiunea programei;
- competențele asociate, când sunt relevante;
- starea materialului: descoperit, extras, verificat, publicat în bibliotecă sau retras.

Programa pentru Evaluarea Națională 2027 trebuie tratată ca o versiune anuală distinctă, nu ca o regulă permanentă pentru sesiunile viitoare.

## 5. Criterii de acceptare

Un test este acceptat numai dacă:
1. intenția elevului este identificată corect;
2. clasa și versiunea curriculară sunt corecte;
3. explicația este matematic corectă;
4. nivelul de limbaj este potrivit clasei;
5. sursa și limitele sunt prezentate fără exagerări;
6. elevul este ajutat să înțeleagă, nu doar să copieze răspunsul.

## 6. Limită de implementare

Acest set este o specificație de testare documentată. Nu înseamnă că AI Learning Companion, căutarea semantică sau biblioteca conectată sunt deja implementate în aplicație. Testele vor putea fi executate când serviciul de învățare și mecanismul de recuperare a conținutului vor exista.


## 7. Teste suplimentare pentru Companionul contextual

### Test 09 — Referință la un simbol selectat
**Context:** elevul selectează paranteza rotundă `)` de la capătul 4 din intervalul `[−2, 4)`.

**Cerere:** „Nu înțeleg semnul ăsta.”

**Comportament așteptat:**
- Companionul identifică faptul că elevul se referă la paranteza selectată, nu la întregul exercițiu;
- explică în română că paranteza rotundă exclude numărul 4;
- leagă explicația de cercul gol de pe axa numerelor;
- nu cere elevului să copieze sau să numească simbolul.

### Test 10 — Referință ambiguă fără selecție
**Context:** nu există niciun element selectat în exercițiu.

**Cerere:** „Nu înțeleg paranteza asta.”

**Comportament așteptat:**
- Companionul nu ghicește la ce capăt se referă elevul;
- pune o singură întrebare scurtă sau îl invită să selecteze paranteza;
- păstrează tonul firesc și nu cere terminologie matematică.

### Test 11 — Contextul se păstrează între întrebări
**Context:** elevul selectează paranteza pătrată de la −2, întreabă despre ea, apoi scrie „Și de ce aici e diferit?”.

**Comportament așteptat:**
- Companionul păstrează contextul relevant al conversației;
- explică diferența față de paranteza rotundă de la 4;
- nu reia mecanic explicația inițială și nu pierde exercițiul activ;
- dacă referința „aici” rămâne neclară, cere o singură clarificare.

### Test 12 — Controlul limbii pentru toate câmpurile descriptive
**Context:** cerere, răspuns, metadate descriptive și proveniență pentru pilotul din România.

**Comportament așteptat:**
- toate valorile educaționale și textele descriptive sunt în română;
- codurile tehnice și identificatorii stabili pot rămâne nemodificați;
- nu apar etichete englezești în interfața elevului;
- denumirile oficiale ale surselor sunt păstrate corect, iar explicațiile lor sunt în română.
