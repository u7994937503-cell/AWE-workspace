# AWE Learning Foundation
**Status:** Architecture foundation — approved direction, not yet implemented functionality  
**Created:** 2026-12-19  
**Initial learning domain:** Romania · Mathematics · Grades V–VIII  
**First priority:** Grade VIII · National Evaluation preparation

## 1. Product principle

AWE technology works in the learner's favour. The learner should not have to understand file formats, upload workflows, databases, prompts, or AI tools before receiving help.

A learner starts with an ordinary request, in their own words:

> „Am test la matematică. Sunt în clasa a VIII-a. Explică-mi ecuațiile de gradul întâi și apoi verifică dacă am înțeles.”

AWE identifies the learning context, finds relevant curriculum-aligned material, and responds in age-appropriate language. The learner can ask for a short summary, a complete explanation, examples, exercises, a revision sheet, or a guided review. No upload is required for standard curriculum learning.

## 2. What AWE Learning is

AWE Learning is the education experience. Its conversational AI component is the **AI Learning Companion**. Its trusted educational content and curriculum structure live in the **AWE Knowledge Library**.

These are distinct from existing AWE Workspace features:

- **AWE Workspace** organises projects, sources, tasks, deliverables and releases.
- **Learning Mode** teaches a person how to use the AWE Workspace.
- **AWE Learning** helps a person learn a subject.
- **AI Learning Companion** is the conversational interface that understands requests, retrieves relevant learning material, explains, practises and adapts.
- **AWE Knowledge Library** provides structured, traceable educational knowledge for the Companion.

The current AWE 10.2.0 PWA remains a local-first workspace. It does not currently include a connected AI tutor or the Knowledge Library. This document defines the next product direction; it does not claim that these capabilities are live.

## 3. First scope and curriculum authority

### Initial scope

- Country / education system: Romania.
- Language: Romanian first.
- Subject: Mathematics.
- Grades: V, VI, VII and VIII.
- Initial pilot content: Grade VIII, with prerequisite links to relevant concepts from grades V–VII.
- Initial use cases: understand a lesson, revise a topic, prepare for a test, identify gaps, practise, and prepare for the National Evaluation.

### Curriculum source

The starting curriculum reference is the Romanian Ministry of Education's mathematics programme for grades V–VIII, approved by Order no. 3393/28.02.2017:

https://www.edu.ro/Ordin_ministru_3393_2017

The programme is competency-based. Its structure includes general competencies, specific competencies and learning activities, content elements, and methodological suggestions. AWE must preserve that structure rather than reducing the curriculum to an unconnected list of chapter titles.

The official National Evaluation page is the reference point for current exam information and annual updates:

https://www.edu.ro/evaluare_nationala_ENVIII

Exam-specific scope, calendar, methodology and subject specifications must be versioned by school year. The general grade VIII curriculum and the current exam specification are related but must not be treated as interchangeable.

**Versioning rule:** Every curriculum record must identify its country/system, grade, subject, source document, approval/version date, applicable school year (where relevant), retrieval date and status. AWE must be able to say which curriculum version informed an answer.

## 4. Learner experience — conversation first

The first screen should invite a learner to say what they need. It should not begin with a file picker or a technical setup form.

Example:

> „Matematică, clasa a VIII-a. Vreau să repet pentru test.”

The Companion may ask one short clarifying question only when it materially needs one, for example:

> „Vrei să recapitulăm toată materia sau ai un capitol anume în minte?”

It should understand natural requests such as:
- „Fă-mi un rezumat al lecțiilor din clasa a VIII-a.”
- „Explică-mi funcțiile de la început, ca și cum nu le-aș fi înțeles.”
- „Vreau doar formulele importante pentru geometrie.”
- „Dă-mi câteva exerciții și verifică-mi răspunsurile.”
- „Am înțeles până aici, dar m-am blocat la pasul al doilea.”
- „Am test mâine. Ajută-mă să repet fără să-mi dai totul de-a gata.”

### Response modes

The Companion should support clearly distinguishable outputs:
1. **Overview** — map of the requested unit or grade.
2. **Lesson summary** — concise, structured recap.
3. **Explain** — step-by-step explanation, with vocabulary adapted to the grade.
4. **Worked example** — solution with reasoning, not only the result.
5. **Practice** — exercises ordered by difficulty.
6. **Check understanding** — short questions and feedback.
7. **Revision sheet** — key ideas, definitions, formulas and common mistakes.
8. **Study path** — a manageable sequence based on the learner's request and available time.

The Companion should not assume the learner wants a long lesson. It should start with the requested level of detail and let the learner ask for more.

## 5. AWE Knowledge Library — content model

The library should be structured, searchable and traceable. It should not be a folder of unlabelled PDFs.

Core records:

- **Curriculum** — country, education system, language, authority, version and applicability.
- **Subject** — name, language and curriculum relationship.
- **Grade** — school year/grade and prerequisite relationships.
- **Domain / Unit** — curriculum content area and ordering.
- **Lesson / Learning concept** — title, plain-language description, grade, unit and prerequisite links.
- **Competency** — official competency identifier and wording, linked to relevant lessons and activities.
- **Concept** — definition, explanation, notation and related concepts.
- **Formula / Rule** — expression, meaning of symbols, conditions and examples.
- **Worked example** — problem, steps, reasoning, result and relevant concepts.
- **Exercise** — prompt, difficulty, expected skill, solution and feedback guidance.
- **Source** — publisher/authority, title, URL or identifier, publication/version date, retrieval date and source type.
- **Rights record** — licence or permission, permitted uses, attribution requirements and restrictions.
- **Review record** — reviewer, date, scope, status and corrections.

Every educational item must retain its source lineage. The system should be able to distinguish official curriculum facts, reviewed AWE-authored explanations, licensed learning resources, and external web material.

### Content quality states

- **Discovered** — found, not yet validated.
- **Parsed** — extracted into structured fields, not yet approved.
- **Reviewed** — checked for correctness and curriculum alignment.
- **Published to library** — available to the Companion.
- **Needs update** — source or curriculum version may have changed.
- **Withdrawn** — no longer to be used.

Unreviewed material must not silently become authoritative learning content.

## 6. Sources, copyright and educational integrity

The official curriculum provides the structure and learning expectations. It does not automatically grant AWE the right to reproduce complete commercial textbook chapters or answer keys.

AWE should:
- use official curriculum documents as the curricular reference;
- create original explanations, examples and exercises aligned to the curriculum;
- use open educational resources only within their stated licences;
- obtain permission or an appropriate licence before importing and redistributing protected textbook content;
- store attribution and licence details with every source;
- avoid reproducing entire textbooks or substantial protected passages;
- label external web research separately from the reviewed Knowledge Library.

If a requested lesson is not yet covered by reviewed material, the Companion must say so. It may offer a clearly labelled general explanation or a web-researched answer, but must not pretend that unverified content is an official lesson.

## 7. AI Learning Companion — retrieval and response flow

Proposed request flow:

1. **Understand** — identify subject, grade, topic, learner intent and desired output from natural language.
2. **Clarify only if needed** — ask the smallest useful question.
3. **Retrieve** — search the AWE Knowledge Library using curriculum, grade, concept and prerequisite links.
4. **Ground** — assemble the relevant reviewed content and source metadata.
5. **Generate** — produce the requested summary, explanation, examples or practice at the learner's level.
6. **Check** — verify that the answer stays within retrieved content, that formulas and calculations are consistent, and that uncertainty is explicit.
7. **Continue** — invite the learner to ask, practise or request a different explanation.
8. **Save only with a clear purpose** — offer to keep a revision sheet or learning note in the learner's workspace; do not silently create a permanent learner profile.

### Knowledge routes

The Companion has two distinct knowledge routes:

- **AWE Knowledge Library:** preferred for curriculum-aligned learning and reviewed material.
- **AI Web Research:** optional external research for gaps or current information, visibly labelled and kept distinct from reviewed curriculum content.

The web route must not override a reviewed curriculum source without explanation. When the library does not contain enough evidence, the Companion must disclose the gap.

## 8. Age-appropriate design and safeguards

Because the first audience includes minors, child safety is a core product requirement, not a later cosmetic feature.

Design requirements:
- age- and grade-appropriate explanations and interaction;
- collect no unnecessary personal information;
- do not require a child's full name, school, address or contact details for ordinary learning;
- do not build advertising profiles or use learning conversations for targeted advertising;
- clear privacy information for the learner and parent/guardian;
- defined retention and deletion controls before launch;
- safeguards against harmful, exploitative or inappropriate content;
- careful handling of sensitive disclosures, with appropriate signposting rather than pretending to provide professional care;
- transparent distinction between AI-generated explanation and verified source material;
- support learning and independent reasoning rather than answer-copying;
- reasonable session design that does not pressure children to stay online.

A child-facing service must not launch until its privacy, security, provider terms, data processing, retention and safeguarding arrangements have been reviewed.

## 9. Technical architecture — boundaries to preserve

The current PWA is a lightweight, local-first client. A real conversational AI service cannot be safely implemented by placing a private model API key in browser JavaScript.

The likely architecture is modular:

- **AWE client:** conversation interface and optional learning workspace.
- **AWE Learning API:** authenticated server-side boundary for requests, retrieval and policy enforcement.
- **Knowledge service:** curriculum metadata, indexed content, versioning and source lineage.
- **AI provider adapter:** replaceable provider interface; credentials remain server-side.
- **Safety and validation layer:** age-aware policies, output checks, rate limits and abuse protection.
- **Optional web research adapter:** separate retrieval path with source labels.
- **Learning records:** minimal, user-controlled saved notes and progress where appropriate.

The client should remain usable as a workspace if the learning service is unavailable. The learning service must be modular so that the AWE PWA is not locked to one AI provider.

No provider, paid plan, external service or data-retention model is selected by this document. Those decisions require a separate comparison of privacy, child-safety terms, quality, cost, data location, reliability and exit/portability options. No secrets belong in the public repository or frontend.

## 10. Delivery sequence

### Phase 1 — Curriculum foundation
- obtain and inspect the official mathematics programme for grades V–VIII;
- extract the official structure and competencies;
- identify current grade VIII National Evaluation references;
- create the curriculum and source registry;
- identify open/licensed learning resources;
- define the first reviewed lesson set.

### Phase 2 — First knowledge pilot
- build a small but complete grade VIII mathematics slice;
- include prerequisite links to grades V–VII where needed;
- prepare original explanations, worked examples and exercises;
- review mathematical correctness and curricular alignment;
- test whether a learner can request a lesson without uploading anything.

### Phase 3 — Conversational prototype
- create a simple natural-language learning interface;
- connect it to a secure server-side AI/retrieval service;
- support summaries, explanations, examples and practice;
- display source provenance and disclose content gaps;
- complete privacy and safety review before any child-facing pilot.

### Phase 4 — Controlled pilot and expansion
- test with adult reviewers and educators first;
- evaluate accuracy, clarity, age appropriateness and failure handling;
- only then run a carefully supervised learner pilot;
- expand to all grade VIII topics, then grades V–VII and additional subjects.

## 11. Acceptance criteria for the first learner-facing prototype

A prototype is not ready merely because a chat box responds. It must demonstrate that:

1. A learner can ask in ordinary Romanian without uploading a file.
2. The system correctly identifies Mathematics and the requested grade/topic, or asks a brief clarification.
3. The response is grounded in the correct curriculum version and reviewed library items.
4. The learner can request a summary, explanation, worked example and practice.
5. Explanations show reasoning and can be rephrased at a simpler level.
6. The system admits when the library does not cover a request.
7. It distinguishes reviewed library content from external web research.
8. It does not expose provider keys or unnecessary child data.
9. It has passed the required privacy, security and child-safety review.
10. The existing AWE Workspace data and offline functionality remain intact.

## 12. Current foundation artefacts and immediate next action

The first curriculum foundation artefacts have been created in the AWE repository:

- `docs/curriculum/RO-MATH-GRADE-VIII.md` — Grade VIII curriculum map.
- `docs/curriculum/RO-MATH-GRADES-V-VII.md` — first-pass structured synthesis for grades V–VII, pending exact competency mapping and educator review.
- `docs/curriculum/RO-EN-VIII-MATHEMATICS-2027.md` — separate index of the approved National Evaluation 2027 mathematics programme (Order no. 5757/2026).
- `docs/learning/KNOWLEDGE-LIBRARY-DATA-MODEL.md` — proposed Knowledge Library record model and retrieval metadata.

The immediate next action is to validate the grade V–VII synthesis against every grade-specific section of the official programme, attach the exact specific competency identifiers to each content cluster, and review the cross-grade prerequisite links. Then select a small Grade VIII pilot set and author original explanations, worked examples and exercises.

This comes before choosing an AI provider or adding a chat interface. A conversational interface without trustworthy, traceable educational knowledge would only create the appearance of an educational product.
