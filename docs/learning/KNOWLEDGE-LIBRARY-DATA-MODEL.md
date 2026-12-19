# AWE Knowledge Library — Data Model v0.1
**Status:** Proposed architecture contract; not yet implemented in the application or database  
**Created:** 2026-12-19  
**Initial collection:** Romania · Mathematics · Grades V–VIII

## 1. Design goals

The Knowledge Library must be more than a document store. It must let the AI Learning Companion retrieve the right learning concept for the right country, curriculum, grade, subject and school year, then show where the knowledge came from.

The model must support multiple countries and languages, curriculum versions, subjects and grades, domains and lessons, competencies, prerequisites, original explanations and exercises, licensed resources, expert review, retrieval at lesson/concept/example level, and explicit provenance and rights checks.

## 2. Core entity relationships

Jurisdiction → EducationSystem → CurriculumVersion → Subject → GradeMap → Domain → Unit → Lesson → Concept → LearningAsset.

Lessons also connect to competency records, prerequisite concepts, source records, rights records and review records. Assets include explanations, summaries, worked examples, exercises, solutions, hints, diagrams, formula cards and revision sheets.

## 3. Stable identifiers

Use stable, human-readable IDs with a namespace prefix. IDs must not depend on titles that may later be edited.

Examples:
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

IDs are unique within AWE. External identifiers and URLs are stored separately.

## 4. Required records

### CurriculumVersion
- id
- jurisdiction_id
- education_system_id
- subject_id
- title
- authority
- approval_reference and approval_date
- publication_reference
- effective_from and optional effective_to
- source_ids
- status: discovered, reviewed, active, superseded or withdrawn
- retrieved_at

### GradeMap
- id
- curriculum_version_id
- grade_code and grade_label
- language
- domain_ids
- competency_ids
- status
- review_record_ids

### Domain, Unit and Lesson
Each record needs an ID, parent ID, title, description, sequence, competency links, source links, status and review links.

A lesson additionally needs learning objectives, concept IDs, prerequisite IDs, grade level and language. Estimated duration may be included but must not be mandatory.

### Competency
- id
- curriculum_version_id
- grade_code
- competency_code (example: VIII.CS3.1)
- general_competency_code (example: CG3)
- official_text
- source_id
- status

Keep the official wording intact as a source field. AWE may add a separate learner-friendly explanation, clearly labelled as AWE-authored.

### Concept
- id
- subject_id
- title
- grade_introduced
- language
- plain_language_summary
- optional formal_definition
- optional notation
- related_concept_ids
- prerequisite_concept_ids
- competency_ids
- source_ids
- status
- review_record_ids

Concepts can be reused across multiple grade maps if the concept remains the same. Grade-specific expectations belong in the lesson/grade mapping, not in a global concept.

### LearningAsset
Types: explanation, summary, worked_example, exercise, solution, hint, diagram, formula_card, revision_sheet, misconception_note.

Required fields:
- id, asset_type, title, language, grade_level
- content
- concept_ids, lesson_ids, competency_ids
- source_ids
- rights_record_id
- review_record_ids
- status, created_at, updated_at

Generated exercises may additionally include difficulty, expected_skill, solution_steps, answer, feedback_guidance and is_original.

### SourceRecord
- id
- source_type: official_curriculum, official_exam_programme, open_educational_resource, licensed_textbook, AWE_original or reference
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

A source record describes where material came from. It does not itself imply that the material may be copied or republished.

### RightsRecord
- id and source_id
- rights_holder
- rights_basis: public_domain, open_license, permission, AWE_original, reference_only or unknown
- optional license_name and license_url
- permitted_actions: read, index, transform, redistribute, attribute
- optional attribution_text
- restrictions
- reviewed_by and reviewed_at
- status

**Publication gate:** an asset containing copied protected content cannot be published to the learner-facing library if its rights status is unknown or reference_only. A bibliographic reference may still be stored for discovery and citation.

### ReviewRecord
- id
- target_id and target_type
- review_type: mathematical_accuracy, curriculum_alignment, language_age_fit, rights or safety
- reviewer_role
- optional reviewer_reference
- reviewed_at
- result: pass, needs_changes or fail
- notes
- version_reviewed

## 5. Status lifecycle

Use one consistent lifecycle where practical:
- discovered — found, not validated;
- parsed — extracted into structured fields;
- draft — AWE-authored or transformed draft;
- reviewed — checked for the relevant quality dimensions;
- published — available to retrieval for learners;
- needs_update — source, curriculum or content may have changed;
- withdrawn — unavailable for learner-facing use.

Review outcomes are separate for mathematics, curriculum alignment, age fit, rights and safety. Passing one review does not imply passing the others.

## 6. Retrieval metadata and chunking

Do not rely only on arbitrary fixed-size text chunks. Store structured records first, then create retrieval passages with metadata.

Every retrieval passage should carry:
- passage_id and parent_asset_id
- curriculum_version_id
- optional exam_programme_id
- subject_id, grade_code, domain_id, unit_id, lesson_id
- concept_ids and competency_ids
- language
- source_ids and rights_record_id
- review_status
- content_hash and created_at

Retrieval should first filter by the learner's subject, grade, country/system, language and requested purpose. Semantic similarity may rank candidates within that valid scope, but must not silently return a lesson from another grade or curriculum version as if it were the requested one.

Prerequisite retrieval is a controlled expansion: if a Grade VIII concept requires a Grade VI concept, retrieve that prerequisite with its own grade label and explain why it is being revisited.

## 7. Example record — curriculum lesson

The following is an illustrative record, not a validated curriculum mapping:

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
      - VIII.CS1.1
      - VIII.CS2.1
      - VIII.CS3.1
    source_ids:
      - source-ro-me-omen-3393-2017
    status: draft

The competency mapping must be checked against the exact official programme text before publication.

## 8. Retrieval and answer provenance

Every AI answer based on the Knowledge Library should retain internal provenance:
- selected curriculum version;
- retrieved lesson, concept and asset records;
- supporting source records;
- whether prerequisite expansion occurred;
- whether external web research was also used;
- whether a source or content gap was detected.

Learner-facing responses should show a simple source note, not internal database identifiers. Example:

„Explicație AWE aliniată programei de matematică pentru clasele V–VIII, aprobată prin OMEN nr. 3393/2017. Pentru pregătirea Evaluării Naționale 2027, am folosit și programa aprobată prin OMEC nr. 5757/2026.”

If the answer uses external web research, label it separately and show the source. Never describe a generated AWE explanation as a verbatim official textbook lesson.

## 9. Data minimisation and child privacy

The Knowledge Library contains educational content, not learner profiles. Learner identity and learning history are separate concerns and should be optional.

For ordinary requests, the service needs only the context required to answer: subject, grade, language, requested topic or learning goal, and optional session context.

Do not require a child's full name, school, address, email or phone number to explain mathematics. Do not mix personal learning records into the shared curriculum library.

## 10. Implementation boundaries

This is a proposed data contract, not an implemented database schema. Before implementation:
1. choose storage/search technology based on privacy, portability, cost and scale;
2. define API request/response contracts;
3. define versioning and migration strategy;
4. define authentication and access boundaries;
5. define source ingestion and review workflow;
6. define retention and deletion for learner-specific data;
7. test retrieval quality and wrong-grade/wrong-version rejection.

The model provider and database technology remain intentionally unselected until those requirements have been evaluated.
