# AWE Learning — Matematică, clasa a VIII-a
## Lecție: Intervale de numere reale

**Identificator:** lectie-ro-mate-viii-intervale-reale  
**Disciplina:** Matematică  
**Clasa:** a VIII-a  
**Limba:** română  
**Programa de referință:** programa școlară pentru Matematică, clasele a V-a–a VIII-a, aprobată prin OMEN nr. 3393/2017  
**Competențe vizate direct:** 1.1 și 2.1 din programa școlară generală de matematică pentru clasa a VIII-a  
**Tip de material:** explicație originală AWE  
**Statut:** proiect didactic; necesită verificare independentă de profesor de matematică  
**Versiune:** 1.0 · 19.12.2026

---

## 1. Înainte să începem

În această lecție învățăm să citim, să reprezentăm și să folosim intervalele de numere reale.

Nu trebuie să știi formulele pe de rost de la început. Vom porni de la axa numerelor, vom observa ce se întâmplă la capete și abia apoi vom folosi notația matematică.

### La final vei putea:
- să explici ce reprezintă un interval;
- să recunoști capetele incluse și capetele excluse;
- să treci de la o inegalitate la notația intervalului și invers;
- să reprezinți un interval pe axa numerelor;
- să verifici dacă un număr aparține unui interval;
- să determini reuniunea și intersecția unor intervale.

### De ce ne trebuie intervalele?

Uneori nu căutăm un singur număr, ci toate numerele care respectă o condiție.

De exemplu: „toate numerele reale mai mari sau egale cu 2 și mai mici decât 5”.

Mulțimea acestor numere poate fi scrisă mai scurt sub forma unui interval.

## 2. Axa numerelor — punctul nostru de plecare

Axa numerelor este o dreaptă pe care fiecare punct corespunde unui număr real.

Un interval reprezintă o mulțime de numere reale aflate între anumite limite, eventual cu una sau ambele limite incluse.

Între două numere reale distincte există întotdeauna și alte numere reale. De aceea, intervalul [2, 5] nu conține doar numerele 2, 3, 4 și 5. Conține și 2,5; 3,14; 4,999 și toate celelalte numere reale dintre 2 și 5.

## 3. Capăt inclus sau capăt exclus?

Aceasta este ideea esențială a notației.

- Paranteza pătrată spre interiorul intervalului indică un capăt inclus.
- Paranteza deschisă indică un capăt exclus.

În notația folosită în mod obișnuit în manualele din România:

| Notație | Ce înseamnă |
|---|---|
| [a, b] | a și b sunt incluse |
| ]a, b[ | nici a, nici b nu sunt incluse |
| [a, b[ | a este inclus, b este exclus |
| ]a, b] | a este exclus, b este inclus |

Exemplu cu a = 2 și b = 6:

- [2, 6] îl conține pe 2 și pe 6.
- ]2, 6[ nu îl conține nici pe 2, nici pe 6.
- [2, 6[ îl conține pe 2, dar nu pe 6.
- ]2, 6] nu îl conține pe 2, dar îl conține pe 6.

**Truc de verificare:** întreabă-te separat despre fiecare capăt: „Pot să aleg chiar acest număr?” Nu decide doar după cum arată intervalul.

## 4. Cum desenăm un interval

Pe axă folosim:
- ● punct plin pentru capăt inclus;
- ○ punct gol pentru capăt exclus;
- o linie între capete pentru numerele cuprinse.

Exemplu: intervalul [1, 4[.

Reprezentare schematică:

    1       2       3       4
    ●═══════╪═══════╪═══════○

Punctul de la 1 este plin: 1 aparține intervalului.  
Punctul de la 4 este gol: 4 nu aparține intervalului.

Exemplu: intervalul ]−2, 3].

    -2      -1       0       1       2       3
     ○═══════╪═══════╪═══════╪═══════╪═══════●

Desenele sunt schematice și nu sunt la scară. Ele arată apartenența capetelor, nu distanțe exacte.

## 5. De la inegalitate la interval

Aceeași mulțime poate fi descrisă în mai multe moduri.

| Condiție pentru x | Notație de interval |
|---|---|
| a ≤ x ≤ b | [a, b] |
| a < x < b | ]a, b[ |
| a ≤ x < b | [a, b[ |
| a < x ≤ b | ]a, b] |
| x ≤ b | ]−∞, b] |
| x < b | ]−∞, b[ |
| x ≥ a | [a, +∞[ |
| x > a | ]a, +∞[ |

Exemplu:

    2 ≤ x < 5

Înseamnă că x poate fi 2, poate fi 3, poate fi 4,5, dar nu poate fi 5 și nici un număr mai mare.

Scriem:

    x ∈ [2, 5[

**Atenție la infinit:** +∞ și −∞ nu sunt numere reale și nu pot fi incluse într-un interval. De aceea, la infinit folosim întotdeauna capăt deschis.

## 6. Apartenența unui număr

Simbolurile sunt:
- ∈ — „aparține”;
- ∉ — „nu aparține”.

Fie A = [−3, 2[.

- −3 ∈ A, pentru că −3 este capăt inclus.
- 0 ∈ A, pentru că este între capete.
- 2 ∉ A, pentru că 2 este capăt exclus.
- 2,4 ∉ A, pentru că este în afara intervalului.

Nu este suficient ca un număr să fie aproape de interval. Trebuie să respecte și limitele, și regula capetelor.

## 7. Intersecția — partea comună

Intersecția a două intervale conține numerele care aparțin ambelor intervale.

Imaginează-ți două benzi desenate pe aceeași axă. Intersecția este numai porțiunea în care benzile se suprapun.

Exemplu:

    A = [−2, 3]
    B = ]1, 5]

A începe la −2 și se termină la 3.  
B începe imediat după 1 și se termină la 5.

Partea comună începe imediat după 1 și se termină la 3. Numărul 3 este inclus în ambele intervale.

Prin urmare:

    A ∩ B = ]1, 3]

### Cum găsim intersecția?
1. Identificăm limita din stânga care lasă numai zona comună.
2. Identificăm limita din dreapta care lasă numai zona comună.
3. Verificăm dacă fiecare dintre aceste două limite este inclusă în ambele intervale.

### Când intersecția este mulțimea vidă?

Fie:

    A = ]1, 3[
    B = [3, 7]

Primul interval nu îl conține pe 3. Al doilea începe cu 3. Nu există niciun număr comun.

Scriem:

    A ∩ B = ∅

Simbolul ∅ înseamnă mulțimea vidă.

## 8. Reuniunea — tot ce este acoperit

Reuniunea a două intervale conține numerele care aparțin cel puțin unuia dintre ele.

Exemplu:

    A = [−2, 3]
    B = ]1, 5]

Împreună acoperă toate numerele de la −2 la 5, fără întrerupere.

    A ∪ B = [−2, 5]

Simbolul ∪ înseamnă reuniune.

### Extindere — când reuniunea nu este un singur interval

Programa include explicit reprezentarea reuniunii a două intervale cu intersecția nevidă. Cazurile de mai jos extind observația și ajută la înțelegerea reuniunii ca operație asupra mulțimilor; ele sunt marcate ca aprofundare, nu ca cerință de bază a acestei lecții.

Reuniunea nu este întotdeauna un singur interval

Fie:

    C = [1, 2]
    D = [4, 5]

Între 2 și 4 există numere care nu aparțin nici lui C, nici lui D. Reuniunea rămâne formată din două intervale:

    C ∪ D = [1, 2] ∪ [4, 5]

Nu putem scrie [1, 5], deoarece am include în mod greșit numerele dintre 2 și 4.

### Cum găsim reuniunea?
1. Privim toate valorile acoperite de cel puțin unul dintre intervale.
2. Verificăm dacă intervalele se suprapun sau se ating fără să lase gol.
3. Verificăm dacă punctul de întâlnire este inclus.
4. Dacă rămâne un gol, păstrăm reuniunea ca două intervale distincte.

## 9. Cum alegem între reuniune și intersecție?

- **Intersecție:** numai ceea ce au în comun.
- **Reuniune:** tot ceea ce este cuprins de cel puțin una dintre mulțimi.

Un exemplu din viața de zi cu zi:

Un grup de elevi participă la clubul de desen, alt grup la clubul de muzică.

- Intersecția reprezintă elevii care participă la ambele cluburi.
- Reuniunea reprezintă toți elevii care participă la cel puțin unul dintre cele două cluburi.

## 10. Rezumatul lecției

- Intervalul este o mulțime de numere reale cuprinse între anumite limite.
- Capătul inclus se reprezintă cu punct plin.
- Capătul exclus se reprezintă cu punct gol.
- Paranteza pătrată indică includerea capătului; paranteza deschisă indică excluderea lui.
- Infinitul nu este inclus.
- Intersecția înseamnă partea comună.
- Reuniunea înseamnă toate valorile acoperite de cel puțin unul dintre intervale.
- Dacă două intervale nu se suprapun și nu se ating într-un punct inclus, reuniunea lor rămâne o reuniune de intervale distincte.

## 11. Verifică dacă ai înțeles

Înainte să treci la exerciții, încearcă să răspunzi cu propriile cuvinte:

1. De ce 4 nu aparține intervalului [1, 4[?
2. De ce infinitul nu poate fi un capăt inclus?
3. Care este diferența dintre reuniune și intersecție?
4. Pot două intervale să aibă reuniunea formată din două intervale separate? De ce?

Dacă nu știi încă răspunsul, nu este o problemă. Revino la desenul sau exemplul care te ajută să vezi ideea.

---

## 12. Notă pentru biblioteca AWE

Această lecție este un material original AWE. Nu este transcrierea unui manual și nu trebuie prezentată ca text oficial al Ministerului.

Înainte de publicare sunt necesare:
- verificare matematică independentă;
- verificarea alinierii exacte la programa generală și la competențele asociate;
- verificare de limbă și adecvare pentru vârsta elevilor;
- verificare de accesibilitate pentru reprezentările pe axă;
- validarea exercițiilor și a feedbackului din fișierele asociate.

**Stare de publicare:** proiect didactic — nu este încă validat pentru biblioteca destinată elevilor.
