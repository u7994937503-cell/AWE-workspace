# Contract tehnic propus — API pentru Companionul AWE Learning

**Statut:** proiect de contract; nu este implementat și nu presupune alegerea unui furnizor AI sau a unei baze de date  
**Domeniu:** pilotul educațional din România · Matematică · clasele V–VIII  
**Limba datelor și a conversației:** română  
**Data:** 19.12.2026

## 1. Scop și delimitare

Acest document definește granița dintre aplicația AWE și viitorul serviciu server-side al Companionului. Aplicația trimite mesajul elevului împreună cu strictul context educațional necesar. Serviciul verifică cererea, caută materiale în Biblioteca de Cunoaștere, pregătește contextul pentru modelul AI și întoarce un răspuns în română, împreună cu proveniența și starea verificărilor.

Acesta este un contract tehnic propus, nu o funcționalitate existentă. Prototipul public actual folosește răspunsuri locale pregătite și nu apelează acest API.

Nu alegem în această etapă furnizorul AI, baza de date, motorul de căutare, furnizorul de găzduire sau un serviciu plătit. Contractul trebuie să permită schimbarea lor fără reconstruirea interfeței și a conținutului curricular.

## 2. Principii obligatorii

1. **Română pentru datele educaționale:** disciplinele, clasele, temele, lecțiile, competențele, conceptele, exercițiile, explicațiile, feedbackul, metadatele descriptive și mesajele către elev sunt în română.
2. **Contextul urmează activitatea:** elevul nu trebuie să copieze din nou enunțul, notația sau pașii care sunt deja disponibili aplicației.
3. **Date minime:** se trimit doar informațiile necesare pentru întrebarea curentă. Nu se trimit numele copilului, școala, adresa, datele de contact sau alte identificatoare personale pentru o explicație obișnuită.
4. **Chei numai pe server:** nicio cheie API, parolă sau acreditare de serviciu nu ajunge în codul PWA, în fișierele publice sau în browser.
5. **Biblioteca înaintea generării:** răspunsurile despre programă trebuie fundamentate în materiale curriculare și pedagogice verificate. Modelul nu inventează surse sau competențe.
6. **Proveniență separată:** materialele din Biblioteca AWE și informațiile obținute prin cercetare externă sunt identificate separat.
7. **Fără certitudine simulată:** dacă nu există material verificat sau context suficient, serviciul spune acest lucru și cere o clarificare scurtă.
8. **Fără dependență de furnizor:** aplicația comunică doar cu contractul AWE, nu direct cu API-ul unui model.

## 3. Fluxul unei cereri

1. Elevul scrie o întrebare sau selectează un element din lecție.
2. Aplicația construiește contextul strict necesar din lecția și exercițiul active.
3. Serviciul verifică formatul, dimensiunea, limba, limitele de utilizare și autorizarea sesiunii.
4. Serviciul identifică intenția și filtrează biblioteca după România, matematică, clasă, versiunea curriculară și limba română.
5. Sunt recuperate numai materiale relevante, cu drepturi și stare de revizie compatibile cu utilizarea elevului.
6. Dacă este necesar, serviciul recuperează o noțiune-prerechizită dintr-o clasă anterioară și explică de ce revine la ea.
7. Modelul AI formulează un răspuns folosind contextul și materialele recuperate, fără a inventa proveniență.
8. Serviciul verifică structura răspunsului și întoarce textul, tipul de sprijin și referințele.
9. Aplicația afișează răspunsul în aceeași activitate și păstrează contextul sesiunii conform regulilor de retenție aprobate.

Cercetarea web externă nu se activează automat pentru fiecare întrebare școlară. Este o sursă distinctă, controlată și etichetată.

## 4. Contractul cererii

**Metodă propusă:** `POST`  
**Rută logică propusă:** `/api/invatare/mesaj`  
**Tip de conținut:** `application/json`

Exemplu conceptual de corp al cererii:

```json
{
  "versiune_contract": "1",
  "limba": "ro",
  "mesaj": "Nu înțeleg paranteza asta.",
  "sesiune": {
    "id_temporar": "identificator-aleatoriu-al-sesiunii",
    "istoric_recent": []
  },
  "context_educational": {
    "tara": "România",
    "disciplina": "Matematică",
    "clasa": "a VIII-a",
    "programa": "Programa școlară de matematică pentru clasele V–VIII, OMEN nr. 3393/2017",
    "unitate": "Intervale de numere reale",
    "lectie": "Intervale de numere reale",
    "competente": ["1.1", "2.1"],
    "exercitiu": "Reprezintă pe axa numerelor intervalul A = [−2, 4).",
    "element_selectat": {
      "tip": "simbol",
      "valoare": "[",
      "explicatie_contextuala": "Paranteza pătrată de la capătul −2"
    },
    "pas_curent": "Identificarea capetelor incluse și excluse",
    "nivel_sprijin_dorit": "explicație"
  }
}
```

Exemplul este ilustrativ. Identificatorul sesiunii trebuie să fie aleatoriu și temporar, nu un identificator personal al copilului. Istoricul recent este opțional și limitat la conversația relevantă.

### Câmpuri și reguli

- `versiune_contract`: versiunea contractului API.
- `limba`: pentru acest pilot acceptă numai `ro`.
- `mesaj`: textul elevului, limitat ca dimensiune.
- `sesiune`: context temporar al conversației; nu presupune profil permanent.
- `context_educational`: informațiile cunoscute deja de aplicație.
- `element_selectat`: opțional; poate fi simbol, cuvânt, fragment, pas sau reprezentare.
- `nivel_sprijin_dorit`: opțional; poate indica indiciu, explicație, exemplu asemănător, verificarea unui pas sau rezolvare explicată.

Aplicația nu trebuie să trimită câmpuri goale sau presupuneri. Dacă un câmp nu este cunoscut, îl omite sau îl transmite explicit ca necunoscut, conform schemei finale.

## 5. Contractul răspunsului

Exemplu conceptual:

```json
{
  "versiune_contract": "1",
  "stare": "raspuns",
  "raspuns": "Paranteza pătrată de la −2 ne spune că −2 este inclus în interval.",
  "tip_sprijin": "explicatie",
  "intrebare_de_continuare": "Vrei să verificăm împreună ce se întâmplă la capătul 4?",
  "context_reutilizabil": {
    "element_discutat": "Paranteza pătrată de la −2",
    "notiune": "Capăt inclus al unui interval"
  },
  "provenienta": [
    {
      "tip": "biblioteca_awe",
      "titlu": "Lecție: Intervale de numere reale",
      "clasa": "a VIII-a",
      "stare_verificare": "în curs de revizie"
    }
  ],
  "limite": []
}
```

Valorile posibile pentru `stare` trebuie documentate în română: răspuns, clarificare necesară, material indisponibil, limită de utilizare sau eroare temporară. Interfața nu afișează elevului coduri interne.

Răspunsul nu trebuie să pretindă că un material este verificat dacă starea lui este doar proiect, extras sau în curs de revizie. Materialele neaprobate pentru elev nu sunt surse eligibile pentru răspunsuri curriculare prezentate ca verificate.

## 6. Contractul de recuperare din Biblioteca de Cunoaștere

Înainte de generare, serviciul aplică filtre obligatorii:

- țara și sistemul educațional: România;
- limba: română;
- disciplina: matematică;
- clasa solicitată;
- versiunea programei relevante;
- scopul: învățare curentă sau pregătire pentru un examen identificat explicit;
- drepturile de utilizare;
- starea de revizie și publicare.

Ordinea de recuperare:

1. lecția și noțiunea curentă;
2. exemplele, explicațiile și exercițiile legate direct de ele;
3. feedbackul și notele despre concepții greșite;
4. prerechizitele strict necesare, cu eticheta clasei din care provin.

Similaritatea semantică poate ordona rezultate numai după aplicarea filtrelor curriculare. Nu poate transforma un material din altă clasă sau altă versiune într-un răspuns aparent corect.

## 7. Siguranță, confidențialitate și protecția elevilor

Înainte de implementarea unui serviciu real trebuie stabilite și verificate:

- mecanismul de autentificare sau acces pentru sesiuni, potrivit modelului de utilizare;
- limite pentru dimensiunea mesajelor, numărul cererilor și costurile de utilizare;
- protecție împotriva abuzului, prompt injection și instrucțiunilor care încearcă să extragă secrete;
- reguli de conținut adecvate vârstei;
- separarea datelor curriculare de datele personale și de istoricul elevului;
- criptarea comunicației și protejarea secretelor serverului;
- politica de păstrare, export și ștergere a istoricului;
- transparența față de părinte și elev, în funcție de vârstă și cadrul legal aplicabil;
- evaluarea obligațiilor legale privind datele minorilor înainte de lansare.

Jurnalele tehnice trebuie să evite stocarea mesajelor complete dacă nu există o necesitate justificată. Pentru depanare se preferă identificatori temporari, coduri de eroare și date agregate, fără conținut personal.

## 8. Erori și comportamente previzibile

Serviciul trebuie să întoarcă răspunsuri controlate pentru:

- mesaj prea lung;
- sesiune expirată sau neautorizată;
- limită de utilizare atinsă;
- material curricular relevant indisponibil;
- conflict între clasa solicitată și contextul lecției;
- serviciu AI indisponibil;
- răspuns care nu trece verificările de structură sau siguranță.

Dacă modelul nu este disponibil, aplicația nu inventează că a primit un răspuns AI. Poate afișa un mesaj simplu că ajutorul conversațional nu este disponibil momentan și poate păstra exercițiul local.

## 9. Separarea componentelor

- **PWA:** afișează lecția, captează întrebarea, selectează contextul și prezintă răspunsul.
- **API AWE:** validează cererea, aplică limitele, coordonează recuperarea și generarea.
- **Biblioteca de Cunoaștere:** păstrează conținutul educațional, proveniența, drepturile și reviziile.
- **Adaptorul AI:** comunică cu furnizorul selectat ulterior; cheia rămâne exclusiv pe server.
- **Stratul de evaluare:** verifică răspunsurile cu teste curriculare, matematice, lingvistice și de siguranță.

PWA nu comunică direct cu furnizorul AI și nu conține secrete.

## 10. Etape de implementare

1. **Contract și date:** aprobarea schemei, a contextului și a regulilor de limbă și proveniență.
2. **Serviciu fără model AI:** validarea cererilor și răspunsurilor cu un adaptor demonstrativ local/server, fără a pretinde conversație inteligentă.
3. **Recuperare curriculară:** conectarea lecției despre intervale reale la Biblioteca de Cunoaștere și verificarea filtrelor.
4. **Adaptor AI:** alegerea furnizorului numai după evaluarea costului, confidențialității, calității în română și condițiilor pentru minori.
5. **Evaluare controlată:** executarea setului de teste în română, inclusiv întrebări informale, ambigue și erori de înțelegere.
6. **Pilot restrâns:** numai după revizie matematică și pedagogică independentă, verificări de securitate și aprobarea regulilor de utilizare.

## 11. Criterii de acceptare pentru prima integrare

- cererea conține contextul exercițiului fără date personale inutile;
- selectarea unui simbol ajunge în contextul API;
- API-ul respinge alte limbi pentru acest pilot sau le gestionează conform unei reguli explicite, fără amestecarea datelor;
- recuperarea filtrează după România, matematică, clasa a VIII-a și versiunea curriculară corectă;
- răspunsul este în română și indică proveniența reală;
- materialele neverificate nu sunt prezentate ca validate;
- cheia AI nu apare în browser, PWA sau depozitul public;
- indisponibilitatea serviciului nu afectează funcționarea locală a spațiului de lucru;
- nu se păstrează date personale ale copilului fără o necesitate și o bază legală stabilite.

**Rezultatul urmărit:** interfața AWE rămâne simplă pentru elev, în timp ce serviciul din spate gestionează în siguranță contextul, programa, biblioteca și conversația. Elevul întreabă firesc; complexitatea tehnică rămâne în responsabilitatea AWE.
