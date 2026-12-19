# Biblioteca de cunoaștere AWE — Model de date v0.1
**Statut:** contract arhitectural propus; nu este implementat încă în aplicație sau într-o bază de date  
**Data:** 19.12.2026  
**Colecția inițială:** România · Matematică · clasele V–VIII

## 1. Obiective

Biblioteca de cunoaștere trebuie să fie mai mult decât un depozit de documente. Ea trebuie să permită asistentului AWE să găsească noțiunea potrivită pentru țara, programa, clasa, disciplina și anul școlar corecte și să indice proveniența informației.

Modelul trebuie să susțină mai multe țări și limbi, versiuni curriculare, discipline și clase, domenii și lecții, competențe și prerechizite, explicații și exerciții originale, resurse cu licență, revizie de specialitate, căutare la nivel de lecție/noțiune/exemplu și verificarea provenienței și a drepturilor.

## 2. Relațiile principale

Jurisdicție → Sistem de învățământ → Versiune curriculară → Disciplină → Hartă de clasă → Domeniu → Unitate → Lecție → Noțiune → Material de învățare.

Lecțiile se leagă și de competențe, noțiuni necesare anterior, surse, drepturi și fișe de revizie. Materialele pot fi explicații, rezumate, exemple rezolvate, exerciții, soluții, indicii, diagrame, fișe de formule și fișe de recapitulare.

## 3. Identificatori stabili

Se folosesc identificatori stabili, lizibili și cu prefix de domeniu. Identificatorii nu depind de titluri care se pot modifica.

Exemple:
- jur-ro
- sys-ro-national
- curr-ro-gym-math-2017
- exam-ro-en-viii-math-2027
- subj-math
- grade-ro-viii
- unit-ro-math-viii-algebra
- lesson-ro-math-viii-linear-inequalities
- concept-ro-math-real-interval
- source-ro-me-omen-3393-2017
- source-ro-me-omec-5757-2026

Identificatorii sunt unici în AWE. Identificatorii externi și adresele web se păstrează în câmpuri separate.

## 4. Înregistrări obligatorii

### Versiune curriculară
- id
- jurisdiction_id
- education_system_id
- subject_id
- title
- authority
- approval_reference și approval_date
- publication_reference
- effective_from și effective_to opțional
- source_ids
- status: discovered, reviewed, active, superseded sau withdrawn
- retrieved_at

Valorile tehnice ale câmpurilor de stare rămân identificatori interni stabili; interfața destinată utilizatorului le afișează în română.

### Hartă de clasă
- id
- curriculum_version_id
- grade_code și grade_label
- language
- domain_ids
- competency_ids
- status
- review_record_ids

### Domeniu, unitate și lecție
Fiecare înregistrare are nevoie de identificator, identificatorul părintelui, titlu, descriere, ordine, legături cu competențe, surse, stare și revizii.

O lecție include suplimentar obiective de învățare, identificatori de noțiuni, prerechizite, nivelul clasei și limba. Durata estimată poate fi inclusă, dar nu este obligatorie.

### Competență
- id
- curriculum_version_id
- grade_code
- competency_code (de exemplu 1.1 pentru competența specifică din programa generală a clasei a VIII-a)
- general_competency_code (de exemplu CG1)
- official_text
- source_id
- status

Formularea oficială se păstrează neschimbată într-un câmp separat. AWE poate adăuga o explicație pentru elev, etichetată clar ca material original AWE.

### Noțiune
- id
- subject_id
- title
- grade_introduced
- language
- plain_language_summary
- formal_definition opțional
- notation opțional
- related_concept_ids
- prerequisite_concept_ids
- competency_ids
- source_ids
- status
- review_record_ids

Aceeași noțiune poate fi reutilizată în mai multe hărți de clasă. Așteptările specifice fiecărei clase aparțin legăturii dintre lecție și clasă, nu noțiunii globale.

### Material de învățare
Tipuri: explanation, summary, worked_example, exercise, solution, hint, diagram, formula_card, revision_sheet, misconception_note.

Câmpuri obligatorii:
- id, asset_type, title, language, grade_level
- content
- concept_ids, lesson_ids, competency_ids
- source_ids
- rights_record_id
- review_record_ids
- status, created_at, updated_at

Exercițiile generate pot include și nivelul de dificultate, competența vizată, pașii soluției, răspunsul, ghidul de feedback și indicatorul is_original.

### Înregistrare de sursă
- id
- source_type: official_curriculum, official_exam_programme, open_educational_resource, licensed_textbook, AWE_original sau reference
- title
- publisher_or_authority
- url_or_identifier
- publication_date
- version_or_school_year
- retrieved_at
- language
- bibliographic_note
- reliability_class
- status

Înregistrarea descrie proveniența. Nu înseamnă automat că materialul poate fi copiat sau republicat.

### Înregistrare de drepturi
- id și source_id
- rights_holder
- rights_basis: public_domain, open_license, permission, AWE_original, reference_only sau unknown
- license_name și license_url opționale
- permitted_actions: read, index, transform, redistribute, attribute
- attribution_text opțional
- restrictions
- reviewed_by și reviewed_at
- status

**Condiție de publicare:** un material care include conținut protejat copiat nu poate fi publicat în biblioteca destinată elevilor dacă drepturile sunt necunoscute sau permit doar consultarea ca referință. O referință bibliografică poate fi păstrată pentru descoperire și citare.

### Fișă de revizie
- id
- target_id și target_type
- review_type: mathematical_accuracy, curriculum_alignment, language_age_fit, rights sau safety
- reviewer_role
- reviewer_reference opțional
- reviewed_at
- result: pass, needs_changes sau fail
- notes
- version_reviewed

## 5. Ciclul de viață al conținutului

Se folosește un ciclu unitar, acolo unde este posibil:
- discovered — identificat, încă neverificat;
- parsed — extras în câmpuri structurate;
- draft — proiect redactat sau transformat de AWE;
- reviewed — verificat pentru dimensiunile de calitate relevante;
- published — disponibil pentru căutarea elevilor;
- needs_update — sursa, programa sau materialul poate fi depășit;
- withdrawn — retras din utilizarea destinată elevilor.

Rezultatele verificărilor sunt separate pentru corectitudine matematică, aliniere curriculară, adecvare pentru vârstă, drepturi și siguranță. Trecerea unei verificări nu înseamnă trecerea tuturor.

## 6. Metadate pentru căutare și segmentare

Nu ne bazăm exclusiv pe fragmente de text de dimensiune fixă. Mai întâi păstrăm înregistrările structurate, apoi creăm pasaje pentru căutare cu metadate.

Fiecare pasaj trebuie să conțină:
- passage_id și parent_asset_id
- curriculum_version_id
- exam_programme_id opțional
- subject_id, grade_code, domain_id, unit_id, lesson_id
- concept_ids și competency_ids
- language
- source_ids și rights_record_id
- review_status
- content_hash și created_at

Căutarea filtrează mai întâi după sistemul educațional, țară, disciplină, clasă, limbă și scopul cererii. Similaritatea semantică poate ordona rezultatele din acest domeniu valid, dar nu trebuie să returneze în tăcere o lecție din altă clasă sau altă versiune curriculară ca și cum ar fi răspunsul solicitat.

Căutarea prerechizitelor este o extindere controlată: dacă o noțiune de clasa a VIII-a are nevoie de una din clasa a VI-a, sistemul recuperează noțiunea anterioară cu eticheta clasei sale și explică de ce revine la ea.

## 7. Exemplu de înregistrare — lecție curriculară

Exemplul este ilustrativ, nu o mapare curriculară validată:

    id: lesson-ro-math-viii-real-intervals
    unit_id: unit-ro-math-viii-real-intervals-inequalities
    title: Intervale de numere reale
    subject_id: subj-math
    grade_code: VIII
    language: ro
    curriculum_version_id: curr-ro-gym-math-2017
    learning_objectives:
      - Recunoașterea și reprezentarea intervalelor numerice
      - Efectuarea reuniunii și intersecției intervalelor
    concept_ids:
      - concept-ro-math-real-number
      - concept-ro-math-real-interval
      - concept-ro-math-number-line
    prerequisite_ids:
      - concept-ro-math-rational-number
      - concept-ro-math-number-line
    competency_ids:
      - 1.1
      - 2.1
    source_ids:
      - source-ro-me-omen-3393-2017
    status: draft

Asocierea competențelor trebuie verificată față de textul exact al programei oficiale înainte de publicare.

## 8. Proveniența răspunsului

Fiecare răspuns AI bazat pe bibliotecă păstrează intern:
- versiunea curriculară selectată;
- lecțiile, noțiunile și materialele recuperate;
- sursele care susțin răspunsul;
- dacă a fost folosită extinderea către prerechizite;
- dacă s-a folosit și cercetare web externă;
- dacă a fost identificată o lipsă de conținut sau de surse.

Răspunsul către elev afișează o notă simplă de sursă, nu identificatorii interni ai bazei de date. Exemplu:

„Explicație AWE aliniată programei de matematică pentru clasele V–VIII, aprobată prin OMEN nr. 3393/2017. Pentru pregătirea Evaluării Naționale 2027, am folosit separat și programa aprobată prin Ordinul nr. 5757/2026.”

Dacă răspunsul folosește cercetare web externă, aceasta este etichetată separat și sursa este indicată. O explicație generată de AWE nu se descrie niciodată drept lecție reprodusă textual dintr-un manual oficial.

## 9. Minimizarea datelor și protecția copiilor

Biblioteca de cunoaștere conține materiale educaționale, nu profiluri de elevi. Identitatea și istoricul de învățare sunt preocupări separate și trebuie să rămână opționale.

Pentru o cerere obișnuită sunt necesare numai datele de context utile: disciplina, clasa, limba, tema sau obiectivul de învățare și contextul opțional al sesiunii.

Nu se solicită numele complet, școala, adresa, e-mailul sau telefonul copilului pentru a explica matematica. Înregistrările personale de învățare nu se amestecă în biblioteca curriculară comună.

## 10. Limitele implementării

Acesta este un contract de date propus, nu o schemă implementată. Înainte de implementare:
1. se alege tehnologia de stocare și căutare în funcție de confidențialitate, portabilitate, cost și scară;
2. se definesc contractele API pentru cereri și răspunsuri;
3. se definește strategia de versionare și migrare;
4. se definesc autentificarea și limitele de acces;
5. se definește fluxul de import și revizie a surselor;
6. se definesc păstrarea și ștergerea datelor specifice elevului;
7. se testează calitatea căutării și respingerea rezultatelor din clasa sau versiunea greșită.

Furnizorul AI și tehnologia bazei de date rămân nealese până la evaluarea acestor cerințe.
