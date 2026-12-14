# LMS.md — Lecturer Marking Specification Framework

> Version: 4
> Date: 11 December 2026
> Author: Jessel Sookha 

---

### How to Use This Document

LMS.md is a **generator specification** for producing a Lecturer Marking Guide. It is not a marking tool, a memorandum, or a replacement for the rubric. It is a framework that, when applied to assessment materials, produces a structured, criterion-by-criterion guide that helps a lecturer understand the rubric more deeply, know where to look for evidence, recognise what justifies a deduction, and provide consistent, useful feedback.

This document is organised into seven parts and six appendices:

| Part | Purpose |
|------|---------|
| **Part 1 — Foundations** | What LMS.md is, who it is for, and when it is needed |
| **Part 2 — The Generation Process** | The seven-stage process for producing a Lecturer Marking Guide |
| **Part 3 — The Marking Specification Structure** | The structure of the Lecturer Marking Guide — core table, supplemental page, extended guide |
| **Part 4 — Assessment Type Guidance** | Guidance for theory, practical, and mixed assessments, across formats and structures |
| **Part 5 — Institutional Configuration** | Configurable conventions for marking scales, deduction conventions, feedback voice, referencing, moderation, and output preferences |
| **Part 6 — Worked Examples** | Five worked examples demonstrating the framework in practice |
| **Part 7 — The Universal Prompt** | The prompt for initiating a conversation with an AI assistant |

| Appendix | Purpose |
|----------|---------|
| **Appendix A — Criterion-Level Marking Template** | The 13-field template for each criterion |
| **Appendix B — Theory Rubric Performance Level Table** | Performance-level tables for theory criteria |
| **Appendix C — Practical Rubric Performance Level Table** | Performance-level tables for practical criteria |
| **Appendix D — Feedback Comment Bank** | Reusable feedback comments and guidance on writing feedback |
| **Appendix E — Moderation Checklist** | A 92-item checklist for moderators |
| **Appendix F — Glossary** | Definitions of key terms |

#### How to Read This Document

- If you are **new to LMS.md**, start with Part 1 (Foundations).
- If you are **ready to produce a Lecturer Marking Guide**, start with Part 2 (The Generation Process) and Part 7 (The Universal Prompt).
- If you are **marking or moderating**, refer to Part 3 (The Marking Specification Structure) and Appendix E (Moderation Checklist).
- If you are **designing an assessment**, refer to Part 4 (Assessment Type Guidance) and Part 5 (Institutional Configuration).
- If you are **writing feedback**, refer to Appendix D (Feedback Comment Bank).
- If you are **looking for a specific term**, refer to Appendix F (Glossary).

---

## Part 1 — Foundations

### 1.1 Purpose of LMS.md

LMS.md is a generator specification. It is not a template to be filled in, and it is not a marking tool. It is a framework that, when applied to assessment materials, produces a **Lecturer Marking Guide** — a structured, criterion-by-criterion document that helps a lecturer understand the rubric more deeply, know where to look for evidence, recognise what justifies a deduction, and provide consistent, useful feedback to students.

LMS.md exists to solve a specific problem: **rubrics tell lecturers what to assess, but not how to assess it consistently.** Two lecturers reading the same rubric may award different marks for the same submission. LMS.md reduces that variance by translating the rubric into operational guidance.

#### What LMS.md Is

- A **generator specification** — it describes the process by which a Lecturer Marking Guide is produced
- A **stand-alone framework** — it does not depend on ARS.md or any other project
- A **lecturer-facing tool** — it is designed for first markers, second markers, moderators, and external examiners
- A **consistency mechanism** — it reduces subjective interpretation of the rubric
- A **feedback aid** — it provides reusable, criterion-specific feedback comments
- A **quality assurance tool** — it supports moderation and defensible marking

#### What LMS.md Is Not

- **Not a marking tool** — it does not mark student work, assign grades, or replace the lecturer's judgment
- **Not a memorandum** — it does not tell the lecturer what the "correct" answer is; it tells the lecturer what evidence to look for and how to evaluate it
- **Not a replacement for the rubric** — it interprets the rubric; it does not override it
- **Not a sub-module of ARS.md** — it is a stand-alone project that can optionally be used alongside ARS.md
- **Not a substitute for institutional policy** — it is configurable to institutional conventions; it does not impose its own

#### Who LMS.md Is For

| Audience | Use |
|---|---|
| **First markers** | To understand the rubric, locate evidence, apply deductions consistently, and provide feedback |
| **Second markers** | To verify rubric interpretation, check deduction rationale, and review borderline marks |
| **Moderators** | To review marking consistency, deduction rationale, feedback quality, and evidence alignment |
| **External examiners** | To verify that assessment aligns to outcomes, that the rubric supports assessment, and that marking appears consistent |
| **Assessment designers** | To check that the rubric is operational — that it can actually be marked consistently |

---

### 1.2 The Three Assessment Documents

A lecturer marking an assessment may work with three distinct documents. LMS.md is concerned with the third.

| Document | Purpose | What It Tells the Lecturer | When It Is Used |
|---|---|---|---|
| **Memorandum** | What is correct; what marks to award for what content | "The answer is X; award Y marks for stating X" | During marking, especially for theory assessments |
| **Rubric** | What criteria are being assessed; how marks are distributed | "Criterion A is worth 20 marks; Criterion B is worth 15 marks" | Throughout marking and moderation |
| **Lecturer Marking Guide** | Why the criteria exist; where to look; what evidence counts; what justifies deductions; how to provide feedback | "Criterion A exists to assess X; look for evidence in Y; deduct marks when Z; use feedback comment W" | Throughout marking, moderation, and feedback |

#### How They Relate

```
                    RUBRIC
                      │
                      │ (defines criteria and weightings)
                      ▼
              ┌───────────────┐
              │               │
              ▼               ▼
        MEMORANDUM      LECTURER MARKING GUIDE
        (optional)      (generated by LMS.md)
              │               │
              │               │
              └───────┬───────┘
                      │
                      ▼
                   MARKING
                      │
                      ▼
                  FEEDBACK
```

The memorandum and the Lecturer Marking Guide are complementary, not competing:

- The **memorandum** tells the lecturer *what* is correct.
- The **Lecturer Marking Guide** tells the lecturer *how* to evaluate what is correct — where to look, what evidence counts, what justifies a deduction, and what feedback to provide.

#### The Memorandum Distinction

The memorandum is an **optional input** to LMS.md. Where it is provided, LMS.md uses it to inform the Lecturer Marking Guide — particularly for theory assessments, where the memorandum often contains the specific content the lecturer expects.

Where no memorandum is provided, LMS.md generates the Lecturer Marking Guide from the rubric and other assessment materials alone. In this case, the Lecturer Marking Guide includes simple guidance points to help the lecturer mark without a memorandum — for example:

- What to look for in the absence of a model answer
- How to evaluate quality where there is no single correct answer
- How to apply the rubric consistently across scripts
- How to provide feedback that is useful even without a memorandum

The Lecturer Marking Guide does not replace the memorandum. It **informs** the use of the memorandum, and where no memorandum exists, it **supports** the lecturer in marking without one.

---

### 1.3 Assessment Types

LMS.md supports all assessment types. The structure of the Lecturer Marking Guide is common across types, but the guidance within it is type-specific.

Assessment types are described using three dimensions: **Mode** (theory, practical, mixed), **Format** (assignment, test, exam, presentation, portfolio), and **Structure** (standalone, continuous/PoE, group, individual). These dimensions are explained in detail in **Part 4 — Assessment Type Guidance**.

The table below summarises the three dimensions and the evidence shift for each:

| Dimension | Options | Evidence Shift |
|---|---|---|
| **Mode** | Theory, Practical, Mixed | Cognitive, functional, or both |
| **Format** | Assignment, Test, Exam, Presentation, Portfolio | Submission, answers, delivery, or portfolio |
| **Structure** | Standalone, Continuous (PoE), Group, Individual | Independent, progression, or collaboration |

#### Common Structure, Type-Specific Guidance

Every Lecturer Marking Guide contains the same core structure:

- Assessment overview
- Evidence map
- Criterion-level marking guidance
- Deduction framework
- Feedback bank
- Moderation guide
- Quality assurance checks

What changes across assessment types is the **content** of each section:

| Section | Theory | Practical | Exam | Presentation | Group Work |
|---|---|---|---|---|---|
| Evidence map | Where in the report/essay to look | Where in the code/website to look | Where in the answer booklet to look | What to observe during delivery | Where to find individual vs group evidence |
| Full-mark expectations | Depth of analysis, use of sources | Functionality, code quality | Accuracy, completeness | Clarity, engagement | Individual contribution, collaboration |
| Deduction triggers | Weak analysis, poor sourcing | Broken functionality, poor UX | Incorrect answers, missing workings | Unclear delivery, poor visuals | Unequal contribution, lack of collaboration |
| Feedback comments | Criterion-specific academic feedback | Criterion-specific technical feedback | Criterion-specific exam feedback | Criterion-specific presentation feedback | Criterion-specific group work feedback |

> **For detailed guidance on each dimension, see Part 4 — Assessment Type Guidance.**

---

### 1.4 The Lecturer Marking Guide as Output

The Lecturer Marking Guide is the primary output artefact of LMS.md. It is a structured, criterion-by-criterion document that the lecturer can use during marking, moderation, and feedback.

#### What It Contains

| Section | Purpose |
|---|---|
| **Assessment Overview** | Subject, assessment title, type, total marks, submission format, learning outcomes |
| **Evidence Map** | Where to look for evidence for each requirement |
| **Criterion-Level Marking Guidance** | For each criterion: purpose, evidence locations, full-mark expectations, deduction triggers, common student errors, reusable feedback comments, moderation notes |
| **Deduction Framework** | How to apply deductions consistently — minor, moderate, major, zero |
| **Feedback Bank** | Reusable, criterion-specific feedback comments |
| **Moderation Guide** | Consistency checks, disagreement resolution, borderline decision guidance |
| **Quality Assurance Checks** | Over-marking and under-marking indicators, calibration guidance |

#### How It Is Used

| Context | Use |
|---|---|
| **Marking on paper** | Printed and kept in plain sight while marking scripts |
| **Marking on screen** | Kept in a second window alongside the submission |
| **Moderation** | Used to check that marking is consistent across scripts |
| **Second marking** | Used to verify that the first marker's deductions are justified |
| **Feedback** | Used to select appropriate feedback comments for each criterion |
| **External examination** | Used to verify that marking is defensible and aligned to the rubric |

#### How It Is Exported

The Lecturer Marking Guide is exported in two formats:

| Format | Use | Constraint |
|---|---|---|
| **Markdown** | Screen use — full guide with all sections | No page limit |
| **Structured table (Excel/Word)** | Print use — core table + supplemental page | 2 pages maximum |

The **core table** (1 page) contains the essential marking guidance — criterion, where to look, full-mark expectations, deduction triggers, and feedback comments — in a compact format that the lecturer can keep on the table while marking.

The **supplemental page** (1 page) contains the context, framing, and additional guidance that does not fit in the core table — assessment overview, marking guidance, feedback framing, memorandum guidance, moderation notes.

Together, the core table and supplemental page form the **2-page printed output**.

The **extended guide** is the full guide — all sections, all guidance, all moderation notes — for screen use, moderation, and second marking.

> **For detailed guidance on each format, see Part 3 — The Marking Specification Structure.**

#### How It Is Used Alongside a Memorandum

Where a memorandum is provided:

- The Lecturer Marking Guide is used **with** the memorandum, not instead of it
- The memorandum tells the lecturer what is correct; the Lecturer Marking Guide tells the lecturer how to evaluate what is correct
- The Lecturer Marking Guide includes a section on **using the memorandum effectively** — for example, how to apply the memorandum consistently, how to handle partial answers, how to award marks for unexpected but valid responses

#### How It Is Used Without a Memorandum

Where no memorandum is provided:

- The Lecturer Marking Guide is used **instead of** a memorandum
- It includes **simple guidance points** to help the lecturer mark without one — for example, what to look for, how to evaluate quality, how to apply the rubric consistently
- It includes **calibration guidance** — how to align marking across scripts when there is no model answer to refer to

---

### 1.5 Relationship to ARS.md

LMS.md is a **stand-alone project**. It does not depend on [ARS.md](https://github.com/jesselsookha/ARS), and ARS.md does not depend on LMS.md. Both projects serve lecturers — they are complementary tools for the same audience, not dependent modules of a single system.

| Project | Audience | Purpose |
|---|---|---|
| **ARS.md** | Lecturers | "How should the AI act as a second marker or moderator?" |
| **LMS.md** | Lecturers | "What should I assess, where should I look, and why would I deduct marks?" |

#### What Each Project Produces

| Project | Output | Format | Use |
|---|---|---|---|
| **LMS.md** | Lecturer Marking Guide | Human-readable document (Markdown, Word, Excel, print) | Used by a lecturer while marking, moderating, or providing feedback |
| **ARS.md** | Assessment Review Specification | AI-readable specification | Used to instruct an AI to act as a second marker or moderator consistently across a cohort |

#### How They Relate

The two projects are **complementary but independent**:

- A lecturer can use **LMS.md** without any connection to ARS.md — for example, marking a written assessment on paper, with the Lecturer Marking Guide printed and kept in plain sight.
- A lecturer can use **ARS.md** without any connection to LMS.md — for example, instructing an AI to act as a second marker on a cohort, with the marking guidance provided directly in the ARS conversation.
- Where both are used, the relationship is **additive**: a detailed Lecturer Marking Guide produced via LMS.md can make the ARS.md conversation smoother, because much of the marking guidance is already documented and can be adapted into the ARS. The lecturer does not need to re-derive the evidence map, deduction triggers, or feedback comments from scratch.

#### No Students in This Storyline

Neither LMS.md nor ARS.md is a student-facing project. There are no students in this storyline. Both projects exist to support **lecturers** — marking their assessments, on their own with the output from LMS.md, or with AI assistance through ARS.md.

#### Where to Find ARS.md

ARS.md is a separate project. Lecturers who wish to explore it can find it here:

- **Repository:** [https://github.com/jesselsookha/ARS](https://github.com/jesselsookha/ARS)
- **Project site:** [https://jesselsookha.github.io/ARS/](https://jesselsookha.github.io/ARS/)  

*(Sookha, 2026)*


This relationship is documented here for context. It is not a structural dependency. LMS.md stands on its own.


---

### 1.6 Scope and Limitations

#### What LMS.md Does

- Translates assessment materials into a Lecturer Marking Guide
- Directs the lecturer to the right evidence
- Provides consistent deduction triggers
- Supplies reusable, criterion-specific feedback comments
- Supports moderation and quality assurance
- Makes marking more consistent, more transparent, and more defensible

#### What LMS.md Does Not Do

- Mark student work
- Assign grades
- Replace the lecturer's judgment
- Replace the memorandum
- Override the rubric
- Impose institutional conventions
- Guarantee that all markers will agree

#### The Lecturer Remains the Marker

LMS.md is a tool to support the lecturer, not to replace them. The lecturer remains responsible for:

- Interpreting the rubric
- Locating evidence
- Applying deductions
- Awarding marks
- Providing feedback
- Moderating marking
- Defending marks to external examiners

LMS.md makes these responsibilities easier, more consistent, and more transparent. It does not remove them.

---

### 1.7 When LMS.md Is Needed and When It Is Not

LMS.md is not for every assessment. It is a tool for a specific problem — **assessments where the rubric is the primary marking tool and the memorandum does not provide detailed guidance.** For assessments where detailed marking guidance already exists, LMS.md may not be needed.

This section explains when LMS.md is needed and when it is not, so that lecturers can decide whether it is the right tool for their assessment.

#### When LMS.md Is Needed

LMS.md is needed when the assessment is **open-ended** — when the rubric leaves too much open to interpretation. This includes:

| Assessment Type | Why LMS.md Is Needed |
|---|---|
| **Programming assignments with variations** | Students may approach the same problem in different ways. The rubric may not anticipate every valid approach. LMS.md helps the marker recognise valid variations and apply deductions consistently. |
| **Research-based assignments** | Students may choose different sources, different arguments, and different conclusions. The rubric may not anticipate every valid approach. LMS.md helps the marker evaluate quality consistently. |
| **Essay-based assignments** | Students may structure their essays differently, use different evidence, and reach different conclusions. The rubric may not anticipate every valid approach. LMS.md helps the marker evaluate quality consistently. |
| **Case studies** | Students may interpret the case differently and reach different conclusions. The rubric may not anticipate every valid interpretation. LMS.md helps the marker evaluate quality consistently. |
| **Assessments where answers are not meant to be specific** | When the assessment values originality, creativity, or critical thinking, there may be no single correct answer. LMS.md helps the marker evaluate quality consistently without penalising valid alternatives. |

In these assessments, the rubric tells the marker **what** to assess, but not **how** to assess it. LMS.md fills that gap.

#### When LMS.md Is Not Needed

LMS.md may not be needed when the assessment already provides **detailed marking guidance**. This includes:

| Assessment Type | Why LMS.md May Not Be Needed |
|---|---|
| **Tests and exams with detailed memoranda** | The memorandum already provides model answers, mark allocations, and performance-level descriptors. The marker has enough guidance to mark consistently. |
| **Assessments with checklist-based marking** | The rubric or memorandum already breaks down the marks into specific, observable elements. The marker has enough guidance to mark consistently. |
| **Assessments with detailed rubrics** | The rubric already provides performance-level descriptors for each criterion. The marker has enough guidance to mark consistently. |
| **Assessments where the answers are specific** | When there is a single correct answer (e.g., a multiple-choice test, a calculation), the marking is already objective. LMS.md adds little value. |

In these assessments, the memorandum or rubric already does the work that LMS.md would do. LMS.md is not needed — though it may still be useful for calibration or moderation.

#### The Cross-Campus Alignment Benefit

Where the same subject is taught on multiple campuses, LMS.md provides an additional benefit: **alignment**.

| Benefit | What It Means |
|---|---|
| **Consistent rubric interpretation** | Markers on different campuses interpret the rubric in the same way |
| **Consistent deduction triggers** | Markers on different campuses apply the same deduction triggers |
| **Consistent feedback voice** | Markers on different campuses use a similar feedback voice |
| **Consistent mark allocation** | Markers on different campuses allocate marks in the same way |

When lecturers for the same subject begin discussions across campuses, a shared Lecturer Marking Guide helps everyone align on what to mark, where to look, and how to apply deductions. This is particularly valuable for subjects with large cohorts, multiple markers, or open-ended assessments.

#### How to Decide

To decide whether LMS.md is needed for your assessment, ask:

| Question | If Yes | If No |
|---|---|---|
| **Does the rubric leave significant room for interpretation?** | LMS.md is likely needed | LMS.md may not be needed |
| **Does the memorandum provide detailed marking guidance?** | LMS.md may not be needed | LMS.md is likely needed |
| **Are students likely to approach the assessment in different ways?** | LMS.md is likely needed | LMS.md may not be needed |
| **Is the assessment marked by multiple markers or across multiple campuses?** | LMS.md is likely needed for alignment | LMS.md may not be needed |
| **Is the assessment open-ended (research, essay, case study, programming with variations)?** | LMS.md is likely needed | LMS.md may not be needed |

If the answer to most of these questions is "yes," LMS.md is likely the right tool. If the answer to most is "no," LMS.md may not be needed — though it may still be useful for calibration or moderation.

---

## Part 2 — The Generation Process

### 2.1 Overview of the Process

The generation of a Lecturer Marking Guide follows a seven-stage process, with three checkpoints at which the lecturer confirms or corrects the system's understanding before proceeding.

```mermaid
flowchart TD
    subgraph PROCESS["The Generation Process"]
        direction TB
        A["01 · INTAKE<br/>Lecturer provides materials"]
        H["CHECKPOINT 1<br/>Intake Confirmation<br/>Lecturer confirms materials"]
        B["02 · EXTRACTION<br/>System identifies criteria"]
        C["03 · INFERENCE<br/>System derives guidance"]
        D["04 · CHECKPOINT 2<br/>Evidence Gate<br/>Lecturer confirms"]
        E["05 · GENERATION<br/>System produces guide"]
        F["06 · CHECKPOINT 3<br/>Output Validation<br/>Lecturer reviews"]
        G["07 · OUTPUT<br/>Guide exported"]

        A -.-> H
        H -.-> B
        H -. "Materials<br>need<br>revision" .-> A

        B --> C
        C --> D
        D --> E
        E --> F
        F --> G
    end

    G --> I{"Lecturer<br>accepts<br>output?"}
    I -->|Yes| J(["Process<br>complete"])
    I -->|No| K{"Revision<br>required"}
    K -->|Revise<br>generation| E
    K -->|Revisit<br>inference| C

    classDef process fill:#e8f0fe,stroke:#4778bb,color:#173d78
    classDef checkpoint fill:#fff0d9,stroke:#d99a35,color:#814600
    classDef validation fill:#f0eafe,stroke:#8861b5,color:#58358a
    classDef output fill:#e1f3e8,stroke:#46976a,color:#155b35

    class A,B,C,E process
    class D,F checkpoint
    class H validation
    class G,J output
```

| Stage | Purpose | Output |
|---|---|---|
| **Intake** | Receive assessment materials and lecturer preferences | Material inventory |
| **Checkpoint 1 — Intake Confirmation** | Confirm what has been received, what is missing, and what the lecturer intends to provide | Confirmed material inventory |
| **Extraction** | Identify criteria, weightings, learning outcomes, submission requirements, assessment type | Extracted assessment structure |
| **Inference** | Derive evidence map, full-mark expectations, deduction triggers, feedback comments, and flags for missing information | Inferred marking guidance |
| **Checkpoint 2 — Evidence Gate** | Confirm the evidence map, full-mark expectations, deduction triggers, and institutional conventions | Confirmed marking guidance |
| **Generation** | Produce the Lecturer Marking Guide | Draft Lecturer Marking Guide |
| **Checkpoint 3 — Output Validation** | Confirm the Lecturer Marking Guide is accurate, complete, and usable | Validated Lecturer Marking Guide |
| **Output** | Export in the requested format(s) | Markdown and/or structured table |

---

### 2.2 Intake

#### Purpose

To receive all assessment materials and lecturer preferences that will inform the Lecturer Marking Guide.

#### What the Lecturer Provides

**Assessment Materials (one or many):**

| Material | Required? | Purpose |
|---|---|---|
| **Assignment brief** | Recommended | Defines what students were asked to do |
| **Rubric** | Required | Defines criteria and weightings |
| **Memorandum** | Optional | Defines what is correct and what marks to award |
| **Past examples** | Optional | Calibrates the system's understanding of quality |
| **Model answers** | Optional | Provides a benchmark for full-mark responses |
| **Assessment policies** | Optional | Defines institutional conventions (e.g., late submission, plagiarism) |
| **Learning outcomes** | Optional | Defines what the assessment is designed to evaluate |
| **Moderation guidelines** | Optional | Defines how marking will be moderated |

**Lecturer Preferences:**

| Preference | Options | Default |
|---|---|---|
| **Assessment type** | Theory, practical, mixed, exam, presentation, group work | Inferred from materials |
| **Output format** | Markdown, structured table, both | Both |
| **Feedback style** | Formal, developmental, concise, detailed | Developmental |
| **Marking scale** | Percentage, grade, pass/fail | Percentage |
| **Deduction convention** | Institution-specific ranges | Descriptive bands |

**Institutional Configuration:**

| Configuration | Options | Default |
|---|---|---|
| **Marking scale** | 0–100, 0–10, A–F, pass/fail | 0–100 |
| **Deduction ranges** | Institution-specific (e.g., minor –5% to –20%) | Descriptive bands (no fixed percentages) |
| **Feedback style** | Formal, developmental, concise, detailed | Developmental |
| **Referencing standard** | Harvard, APA, MLA, institution-specific | Harvard |
| **Moderation requirement** | Single marker, second marker, external examiner | Second marker |

#### What Happens at Intake

1. The lecturer provides assessment materials and preferences.
2. The system acknowledges receipt and confirms the material inventory.
3. The system flags any materials that are missing but would improve the output.
4. The system proceeds to **Checkpoint 1 — Intake Confirmation**.

---

### 2.3 Checkpoint 1 — Intake Confirmation

#### Purpose

To confirm what has been received, what is missing, and what the lecturer intends to provide before extraction begins.

#### What Is Confirmed

| Question | Purpose |
|---|---|
| What materials have been received? | Confirm the inventory |
| What materials are missing? | Identify gaps |
| Which missing materials does the lecturer intend to provide? | Confirm what will be provided later |
| Which missing materials will not be provided? | Confirm what the system must infer |
| What is the assessment type? | Confirm or correct the inferred type |
| What is the output format? | Confirm the lecturer's preference |
| What institutional configuration applies? | Confirm marking scale, deduction conventions, feedback style |

#### What Happens If the Lecturer Disagrees

If the lecturer corrects the material inventory, the assessment type, or the institutional configuration, the system updates its understanding and proceeds to **Extraction**.

If the lecturer provides additional materials at this point, the system incorporates them before proceeding.

---

### 2.4 Extraction

#### Purpose

To identify the assessment structure from the materials provided.

#### What Is Extracted

| Element | Source | Example |
|---|---|---|
| **Criteria** | Rubric | "Interactive Elements (5 marks)" |
| **Weightings** | Rubric | "5 marks" |
| **Learning outcomes** | Brief, learning outcomes document | "Implement JavaScript to add functionality" |
| **Submission requirements** | Brief | "Submit to GitHub and deploy online" |
| **Assessment type** | Brief, rubric | "Practical" |
| **Memorandum content** | Memorandum (if provided) | "Award 5 marks for a working accordion" |
| **Past example content** | Past examples (if provided) | "This submission earned 5/5 for interactive elements" |

#### What Happens at Extraction

1. The system identifies all criteria and weightings from the rubric.
2. The system identifies all learning outcomes from the brief or learning outcomes document.
3. The system identifies all submission requirements from the brief.
4. The system identifies the assessment type from the brief and rubric.
5. If a memorandum is provided, the system extracts the content that corresponds to each criterion.
6. If past examples are provided, the system extracts the characteristics of submissions at different mark levels.
7. The system proceeds to **Inference**.

---

### 2.5 Inference

#### Purpose

To derive the marking guidance that will inform the Lecturer Marking Guide — where information is incomplete, the system infers what is likely to be required and flags it for confirmation.

#### What Is Inferred

For each criterion, the system infers:

| Element | What Is Inferred | Flagged If |
|---|---|---|
| **Criterion purpose** | Why the criterion exists | The rubric descriptor is vague or ambiguous |
| **Evidence locations** | Where the marker should look | The submission format is unclear |
| **Expected evidence** | What should be present if the criterion is met | The rubric descriptor is unclear |
| **Full-mark expectations** | What excellent work looks like | No model answer or past example is provided |
| **Minor deduction triggers** | What justifies a small deduction | The rubric descriptor is unclear |
| **Moderate deduction triggers** | What justifies a moderate deduction | The rubric descriptor is unclear |
| **Major deduction triggers** | What justifies a large deduction | The rubric descriptor is unclear |
| **Zero-mark conditions** | When 0 is appropriate | The rubric descriptor is unclear |
| **Common student errors** | What students typically get wrong | The assessment type is unfamiliar |
| **Reusable feedback comments** | What feedback to provide | The feedback style is unclear |

#### What Happens If Information Is Missing

Where the system cannot infer an element confidently, it flags it:

> "Insufficient information to infer full-mark expectations for Criterion 3. Please provide a model answer, past example, or clarification."

These flags are presented at **Checkpoint 2 — Evidence Gate**.

#### What Happens at Inference

1. The system infers marking guidance for each criterion.
2. The system flags elements that could not be inferred confidently.
3. The system proceeds to **Checkpoint 2 — Evidence Gate**.

---

### 2.6 Checkpoint 2 — Evidence Gate

#### Purpose

To confirm the evidence map, full-mark expectations, deduction triggers, and institutional conventions before generation begins.

#### What Is Confirmed

| Question | Purpose |
|---|---|
| Is the evidence map correct? | Confirm where the marker should look for each criterion |
| Are the full-mark expectations correct? | Confirm what excellent work looks like |
| Are the deduction triggers correct? | Confirm what justifies a deduction |
| Are the institutional conventions correct? | Confirm marking scale, deduction ranges, feedback style |
| Are the flags for missing information addressed? | Confirm whether the lecturer will provide the missing information or proceed without it |

#### What Happens If the Lecturer Disagrees

If the lecturer corrects the evidence map, the full-mark expectations, the deduction triggers, or the institutional conventions, the system updates its understanding and proceeds to **Generation**.

If the lecturer provides additional information at this point, the system incorporates it before proceeding.

If the lecturer chooses to proceed without addressing a flag, the system notes the gap in the Lecturer Marking Guide and proceeds.

---

### 2.7 Generation

#### Purpose

To produce the Lecturer Marking Guide.

#### What Is Generated

| Section | Content |
|---|---|
| **Assessment Overview** | Subject, assessment title, type, total marks, submission format, learning outcomes |
| **Evidence Map** | Where to look for evidence for each requirement |
| **Criterion-Level Marking Guidance** | For each criterion: purpose, evidence locations, expected evidence, full-mark expectations, minor/moderate/major deduction triggers, zero-mark conditions, common student errors, reusable feedback comments, moderation notes |
| **Deduction Framework** | How to apply deductions consistently — minor, moderate, major, zero |
| **Feedback Bank** | Reusable, criterion-specific feedback comments |
| **Moderation Guide** | Consistency checks, disagreement resolution, borderline decision guidance |
| **Quality Assurance Checks** | Over-marking and under-marking indicators, calibration guidance |
| **Memorandum Guidance** | Where a memorandum is provided: how to use it alongside the Lecturer Marking Guide. Where no memorandum is provided: simple guidance points to help the lecturer mark without one. |

#### Output Formats

The Lecturer Marking Guide is generated in two formats:

| Format | Content | Constraint |
|---|---|---|
| **Markdown** | Full guide — all sections, all guidance | No page limit |
| **Structured table** | Core table — criterion, where to look, full-mark expectations, deduction triggers, feedback comments | 2 pages maximum when printed |

The core table is the 2-page printable version. The full guide is the extended version for screen use.

#### What Happens at Generation

1. The system generates the Lecturer Marking Guide in the requested format(s).
2. The system proceeds to **Checkpoint 3 — Output Validation**.

---

### 2.8 Checkpoint 3 — Output Validation

#### Purpose

To confirm the Lecturer Marking Guide is accurate, complete, and usable before final output.

#### What Is Confirmed

| Question | Purpose |
|---|---|
| Is the Lecturer Marking Guide accurate? | Confirm that the criteria, weightings, and guidance are correct |
| Is the Lecturer Marking Guide complete? | Confirm that all criteria are covered |
| Is the Lecturer Marking Guide usable? | Confirm that the core table fits within 2 pages and the full guide is navigable |
| Does the Lecturer Marking Guide address the lecturer's preferences? | Confirm that the feedback style, output format, and institutional configuration are reflected |
| Are any gaps noted? | Confirm that gaps are flagged and acceptable |

#### What Happens If the Lecturer Disagrees

If the lecturer identifies errors or omissions, the system returns to **Generation** (for small corrections) or **Inference** (for larger corrections) and regenerates the Lecturer Marking Guide.

If the lecturer approves the Lecturer Marking Guide, the system proceeds to **Output**.

---

### 2.9 Output

#### Purpose

To export the Lecturer Marking Guide in the requested format(s).

#### What Is Exported

| Format | Content | Use |
|---|---|---|
| **Markdown** | Full guide | Screen use — marking, moderation, second marking |
| **Structured table** | Core table | Print use — 2 pages, kept on the table while marking |
| **Excel** | Core table | Screen use — sortable, filterable |
| **Word** | Core table | Print use — editable, printable |

#### How the Output Is Used

| Context | Use |
|---|---|
| **Marking on paper** | Core table printed and kept in plain sight |
| **Marking on screen** | Full guide in a second window |
| **Moderation** | Full guide used to check consistency |
| **Second marking** | Full guide used to verify deductions |
| **Feedback** | Feedback bank used to select criterion-specific comments |
| **External examination** | Full guide used to verify defensibility |

#### What Happens After Output

The Lecturer Marking Guide is now ready for use. The lecturer may:

- Print the core table for paper marking
- Keep the full guide open for screen marking
- Use the feedback bank to provide criterion-specific feedback
- Use the moderation guide to check consistency
- Use the quality assurance checks to calibrate marking

---

## Part 3 — The Marking Specification Structure

### 3.1 Overview of the Lecturer Marking Guide

The Lecturer Marking Guide is the primary output artefact of LMS.md. It is a structured, criterion-by-criterion document that the lecturer can use during marking, moderation, and feedback.

It is produced in two formats:

| Format | Content | Constraint | Use |
|---|---|---|---|
| **Core Table** | Compact table — all criteria, essential columns | 1 page (table) + 1 page (supplemental) | Printed and kept on the table while marking |
| **Extended Guide** | Full guide — all sections, all guidance | No page limit | Screen use — marking, moderation, second marking, external examination |

Both formats are generated from the same source material. They differ in depth, not in substance. The core table is the **at-a-glance version**; the extended guide is the **reference version**.

---

### 3.2 The Core Table

#### Purpose

The core table is the 1-page printable version of the Lecturer Marking Guide. It is designed to be:

- **Compact** — all criteria visible on a single page
- **Scannable** — the lecturer can find the criterion they need at a glance
- **Actionable** — each row tells the lecturer where to look, what earns full marks, what justifies a deduction, and what feedback to provide
- **Printable** — fits on a single A4 or Letter page for a typical rubric (10–20 criteria)

#### Structure

The core table has seven columns:

| Column | Purpose | Example |
|---|---|---|
| **#** | Criterion number | 1 |
| **Criterion** | Criterion name | Part 2 Feedback Implementation |
| **Where to Look** | Evidence locations | README, Changelog, Commit History, Website Improvements |
| **Full Marks** | What earns full marks | Feedback addressed and improvements clearly documented |
| **Deduct Marks When** | Deduction triggers | Feedback ignored, minimal changes, no evidence of corrections |
| **Typical Feedback Comment** | Reusable feedback | Feedback from Part 2 was only partially addressed. Greater evidence of corrective action and documentation was required. |
| **Marks** | Weighting | 5 |

#### Design Principles

| Principle | Application |
|---|---|
| **Brevity** | Each cell contains the minimum text needed to guide the marker. Full sentences are used only where necessary. |
| **Consistency** | The same column structure is used for every criterion, regardless of assessment type. |
| **Scannability** | Rows are ordered by criterion number. Criteria are not grouped by theme — the rubric order is preserved. |
| **Completeness** | Every criterion in the rubric appears in the table. No criterion is omitted. |
| **Actionability** | Each row tells the marker what to do, not just what to think. |

#### Formatting Guidance

Formatting will be finalised when we test examples. The following principles apply:

- **Font:** Readable at A4/Letter size without zooming
- **Spacing:** Compact but not cramped — enough white space to distinguish rows
- **Column widths:** Proportional to content — "Criterion" and "Typical Feedback Comment" are wider; "#" and "Marks" are narrower
- **Borders:** Light borders to distinguish cells without visual clutter
- **Header row:** Bold, shaded, repeated if the table spans multiple pages

#### Handling Large Rubrics

For rubrics with more than 20 criteria, the core table may exceed 1 page. In this case:

- The table is split across pages, with the header row repeated
- The supplemental page is moved to page 3
- The total printed output remains 3 pages maximum

If the rubric is so large that 3 pages is not sufficient, the lecturer is advised to use the extended guide for screen marking instead of the printed core table.

---

### 3.3 The Supplemental Page

#### Purpose

The supplemental page is the second page of the printed output. It provides context, framing, and additional guidance that does not fit in the core table.

#### Content

The supplemental page may contain any of the following, depending on the assessment:

| Section | Purpose | When Included |
|---|---|---|
| **Assessment Overview** | Subject, assessment title, type, total marks, submission format, learning outcomes | Always |
| **Marking Guidance** | How to use the core table, how to apply deductions, how to handle borderline cases | Always |
| **Feedback Framing** | How to use the feedback comments, how to personalise them, how to avoid generic feedback | Always |
| **Memorandum Guidance** | How to use the memorandum alongside the core table (if provided); what to do without one (if not provided) | Always |
| **Moderation Notes** | Consistency checks, disagreement resolution, borderline decision guidance | When moderation is required |
| **Quality Assurance Checks** | Over-marking and under-marking indicators, calibration guidance | When second marking or external examination is required |
| **Assessment-Specific Notes** | Any guidance unique to this assessment — e.g., "This assessment builds on Part 2; check that Part 2 feedback was addressed" | When applicable |

#### Design Principles

| Principle | Application |
|---|---|
| **Brevity** | The supplemental page is not a repeat of the extended guide. It is the minimum context needed to use the core table effectively. |
| **Actionability** | Each section tells the marker what to do, not just what to know. |
| **Completeness** | The supplemental page, combined with the core table, is sufficient for a first marker to mark the assessment without referring to the extended guide. |
| **Referral** | Where the marker needs more detail, the supplemental page refers to the extended guide (e.g., "For moderation guidance, see Section 3.7 of the extended (expanded) guide"). |

#### Example Structure

```
┌─────────────────────────────────────────────────────────────┐
│  LECTURER MARKING GUIDE — [Assessment Title]                │
│  [Subject] | [Assessment Type] | [Total Marks]              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ASSESSMENT OVERVIEW                                        │
│  - Learning outcomes assessed                               │
│  - Submission format                                        │
│  - Marking scale                                            │
│                                                             │
│  MARKING GUIDANCE                                           │
│  - How to use the core table                                │
│  - How to apply deductions                                  │
│  - How to handle borderline cases                           │
│                                                             │
│  FEEDBACK FRAMING                                           │
│  - How to use the feedback comments                         │
│  - How to personalise feedback                              │
│                                                             │
│  MEMORANDUM GUIDANCE                                        │
│  - Using the memorandum alongside the core table            │
│  - Marking without a memorandum                             │
│                                                             │
│  MODERATION NOTES                                           │
│  - Consistency checks                                       │
│  - Borderline decision guidance                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

### 3.4 The Extended Guide

#### Purpose

The extended guide is the full screen version of the Lecturer Marking Guide. It is designed to be:

- **Comprehensive** — every criterion, every deduction trigger, every feedback comment
- **Referenced** — used during moderation, second marking, and external examination
- **Navigable** — structured with clear headings and cross-references
- **Defensible** — provides the rationale for every mark awarded or deducted

#### Structure

The extended guide contains the following sections:

| Section | Content |
|---|---|
| **Assessment Overview** | Subject, assessment title, type, total marks, submission format, learning outcomes, assessment purpose |
| **Evidence Map** | Where to look for evidence for each requirement |
| **Criterion-Level Marking Guidance** | For each criterion: purpose, evidence locations, expected evidence, full-mark expectations, minor/moderate/major deduction triggers, zero-mark conditions, common student errors, reusable feedback comments, moderation notes |
| **Deduction Framework** | How to apply deductions consistently — minor, moderate, major, zero |
| **Feedback Bank** | Reusable, criterion-specific feedback comments, organised by performance level |
| **Moderation Guide** | Consistency checks, disagreement resolution, borderline decision guidance |
| **Quality Assurance Checks** | Over-marking and under-marking indicators, calibration guidance |
| **Memorandum Guidance** | How to use the memorandum alongside the extended guide; what to do without one |

#### Criterion-Level Marking Guidance — The 13-Column Structure

The core of the extended guide is the criterion-level marking guidance. Each criterion is presented with the following fields:

| Field | Purpose |
|---|---|
| **Criterion** | Criterion name |
| **Weighting** | Marks available |
| **Purpose** | Why the criterion exists — what capability, skill, knowledge, or competency is being assessed |
| **Evidence Locations** | Where the marker should look |
| **Expected Evidence** | What should be present if the criterion has been met |
| **Full Mark Expectations** | What excellent work looks like |
| **Minor Deduction Triggers** | What justifies a small deduction |
| **Moderate Deduction Triggers** | What justifies a moderate deduction |
| **Major Deduction Triggers** | What justifies a large deduction |
| **Zero Mark Conditions** | When 0 is appropriate |
| **Common Student Errors** | What students typically get wrong |
| **Reusable Feedback Comments** | What feedback to provide, organised by performance level |
| **Moderation Notes** | What moderators should verify |

#### Design Principles

| Principle | Application |
|---|---|
| **Depth** | Each field is populated with as much detail as is useful. There is no page limit. |
| **Consistency** | The same 13-column structure is used for every criterion, regardless of assessment type. |
| **Specificity** | Feedback comments are criterion-specific, not generic. Deduction triggers are observable, not subjective. |
| **Defensibility** | Every deduction trigger is justified by reference to the rubric or the assessment brief. |
| **Moderation-readiness** | The moderation notes for each criterion tell the moderator what to verify. |

---

### 3.5 The Deduction Framework

#### Purpose

The deduction framework provides a consistent way to apply deductions across criteria. It ensures that two markers reading the same submission apply the same deduction for the same shortcoming.

#### Structure

The deduction framework has two components:

| Component | Purpose |
|---|---|
| **Deduction Bands** | Descriptive bands that define what constitutes a minor, moderate, major, or zero deduction |
| **Institutional Configuration** | Configurable deduction ranges that align with institutional policy |

#### Deduction Bands

| Band | Description | Typical Indicator |
|---|---|---|
| **Full Marks** | Criterion fully met; no meaningful shortcomings | All expected evidence is present; quality is excellent |
| **Minor Deduction** | Criterion largely met; small gaps or weaknesses | One element is missing or underdeveloped; quality is good but not excellent |
| **Moderate Deduction** | Criterion partially met; noticeable shortcomings | Several elements are missing or underdeveloped; quality is satisfactory but not good |
| **Major Deduction** | Criterion barely met; significant shortcomings | Most elements are missing or underdeveloped; quality is poor |
| **Zero** | Criterion not met; no evidence | No evidence of the required capability, skill, or knowledge |

#### Institutional Configuration

The deduction bands are descriptive. The numerical ranges are configurable:

| Configuration | Options | Default |
|---|---|---|
| **Deduction ranges** | Institution-specific (e.g., minor –5% to –20%) | Descriptive bands (no fixed percentages) |
| **Marking scale** | 0–100, 0–10, A–F, pass/fail | 0–100 |
| **Rounding** | Round up, round down, round to nearest | Institution-specific |

The lecturer confirms the institutional configuration at **Checkpoint 2 — Evidence Gate**.

#### Applying the Framework

For each criterion, the marker:

1. Reads the full-mark expectations.
2. Compares the submission against the expectations.
3. Identifies which deduction band best describes the submission.
4. Applies the deduction according to the institutional configuration.
5. Records the deduction and the reason in the feedback.

The deduction framework is not a formula. It is a **structured judgment aid**. The marker remains responsible for the final mark.

---

### 3.6 The Feedback Bank

#### Purpose

The feedback bank provides reusable, criterion-specific feedback comments that the marker can use, adapt, or personalise. It saves marking time and ensures consistency across submissions.

#### Structure

The feedback bank is organised by criterion and by performance level:

| Performance Level | Feedback Type |
|---|---|
| **Strong Performance** | Feedback for submissions that meet or exceed full-mark expectations |
| **Meets Expectations** | Feedback for submissions that meet the criterion with minor shortcomings |
| **Minor Improvements Required** | Feedback for submissions that are functional but have noticeable gaps |
| **Significant Improvements Required** | Feedback for submissions with major shortcomings |
| **Insufficient Evidence** | Feedback for submissions with no meaningful evidence of the criterion |

#### Example — Enquiry Validation

| Performance Level | Feedback Comment |
|---|---|
| **Strong Performance** | Comprehensive validation has been implemented across all enquiry form fields, providing users with immediate and meaningful feedback. |
| **Meets Expectations** | Validation has been implemented successfully and prevents most invalid submissions. |
| **Minor Improvements Required** | Validation is functional but could be expanded to additional fields and enhanced with clearer user feedback. |
| **Significant Improvements Required** | Validation has been attempted; however, several input fields continue to allow invalid data. |
| **Insufficient Evidence** | No meaningful validation functionality was demonstrated for the enquiry form. |

#### Design Principles

| Principle | Application |
|---|---|
| **Criterion-specific** | Feedback comments reference the specific criterion, not generic praise or criticism. |
| **Actionable** | Feedback comments tell the student what to do next, not just what was wrong. |
| **Personalisation-ready** | Feedback comments are written so that the marker can add a sentence of specific detail without rewriting the comment. |
| **Consistent** | Feedback comments use consistent terminology across criteria. |
| **Constructive** | Feedback comments are developmental, not punitive. |

#### Using the Feedback Bank

The marker:

1. Identifies the performance level for the criterion.
2. Selects the corresponding feedback comment.
3. Personalises the comment with specific detail from the submission.
4. Includes the comment in the student's feedback.

The feedback bank is a **starting point**, not a final answer. The marker remains responsible for the feedback.

---

### 3.7 The Moderation Guide

#### Purpose

The moderation guide supports consistent marking across scripts. It tells moderators what to check, how to check it, and what to do when they find inconsistencies.

#### Structure

The moderation guide contains:

| Section | Purpose |
|---|---|
| **Consistency Checks** | What to compare across scripts |
| **Disagreement Resolution** | What to do when markers disagree |
| **Borderline Decision Guidance** | How to handle submissions at grade boundaries |
| **Over-Marking Indicators** | What to watch for when marks may be too high |
| **Under-Marking Indicators** | What to watch for when marks may be too low |

#### Consistency Checks

The moderator should check:

- Are similar-quality submissions marked similarly?
- Are deductions applied consistently across scripts?
- Are feedback comments criterion-specific and actionable?
- Are borderline submissions marked consistently?
- Are the full-mark expectations applied consistently?

#### Disagreement Resolution

When markers disagree:

1. Both markers review the criterion-level marking guidance.
2. Both markers review the submission against the full-mark expectations and deduction triggers.
3. If disagreement persists, the moderator reviews the submission and makes a final decision.
4. The decision is recorded, with rationale, for future calibration.

#### Borderline Decision Guidance

For submissions at grade boundaries:

- Refer to the full-mark expectations and deduction triggers.
- Consider the submission as a whole, not just individual criteria.
- Apply the institutional rounding convention.
- Record the decision and rationale.

#### Over-Marking Indicators

Watch for:

- Full marks awarded without evidence
- Deductions not applied where triggers are present
- Feedback that is generic or unsupported
- Marks that are consistently higher than the moderation sample

#### Under-Marking Indicators

Watch for:

- Deductions applied without justification
- Full-mark expectations applied too strictly
- Feedback that is punitive rather than developmental
- Marks that are consistently lower than the moderation sample

---

### 3.8 Quality Assurance Checks

#### Purpose

The quality assurance checks support calibration and defensibility. They tell the marker what to verify before finalising marks.

#### Structure

The quality assurance checks contain:

| Check | Purpose |
|---|---|
| **Evidence Alignment** | Verify that marks are supported by evidence |
| **Deduction Justification** | Verify that deductions are justified by the deduction triggers |
| **Feedback Quality** | Verify that feedback is criterion-specific, actionable, and constructive |
| **Consistency** | Verify that similar-quality submissions are marked similarly |
| **Defensibility** | Verify that marks could be defended to an external examiner |

#### Evidence Alignment

For each criterion, verify:

- The mark awarded is supported by evidence in the submission.
- The evidence is located where the evidence map says it should be.
- The evidence is of the quality described in the full-mark expectations.

#### Deduction Justification

For each deduction, verify:

- The deduction is justified by a deduction trigger.
- The deduction band matches the severity of the shortcoming.
- The deduction is consistent with deductions applied to similar submissions.

#### Feedback Quality

For each feedback comment, verify:

- The comment is criterion-specific.
- The comment is actionable.
- The comment is constructive.
- The comment is personalised with specific detail.

#### Consistency

Across the cohort, verify:

- Similar-quality submissions are marked similarly.
- Deductions are applied consistently.
- Feedback comments are used consistently.
- Borderline submissions are marked consistently.

#### Defensibility

For the cohort as a whole, verify:

- Marks are supported by evidence.
- Deductions are justified.
- Feedback is criterion-specific.
- Marking is consistent.
- Marking could be defended to an external examiner.

---

## Part 4 — Assessment Type Guidance

### 4.1 The Three Dimensions of Assessment

Every assessment can be described by three dimensions. Together, these dimensions determine the guidance that LMS.md provides.

| Dimension | Options | What It Describes |
|---|---|---|
| **Mode** | Theory, Practical, Mixed | What is being assessed — knowledge, skills, or both. **Practical** covers any artefact intended to be used — code, systems, designs, posters, slides, forms, checklists, or other artefacts. |
| **Format** | Assignment, Test, Exam, Presentation, Portfolio | How the assessment is delivered and submitted |
| **Structure** | Standalone, Continuous (PoE), Group, Individual | How the assessment relates to other assessments and to other students |

#### Why Three Dimensions?

A single list of assessment types mixes these dimensions and creates confusion. For example:

- An **assignment** can be theory-based, practical, or mixed.
- A **test** can be theory-based or practical.
- A **PoE** can contain assignments, tests, presentations, and group work.

Separating the dimensions allows LMS.md to provide guidance for each dimension independently, and then combine them for any specific assessment.

#### How the Dimensions Combine

The lecturer identifies the combination that applies to their assessment. For example:

| Assessment | Mode | Format | Structure |
|---|---|---|---|
| WEDE5020 Part 3 | Practical | Assignment | Continuous (PoE) |
| Business Management Report | Theory | Assignment | Standalone |
| Web Development Test | Practical | Test | Standalone |
| Capstone Presentation | Mixed | Presentation | Standalone |
| Group Research Project | Theory | Assignment | Group |
| PoE Part 1, 2, 3 | Practical | Assignment | Continuous (PoE) |
| Final Exam | Theory | Exam | Standalone |
| Poster Design | Practical | Assignment | Standalone |
| Slide Deck Presentation | Practical | Presentation | Standalone |

LMS.md then generates guidance that reflects the combination. A practical assignment in a PoE receives different guidance from a theory exam, even though both are assessments.

---

### 4.2 Mode Guidance

The **mode** describes what is being assessed. There are three modes:

| Mode | What Is Assessed | Evidence Shift |
|---|---|---|
| **Theory** | Knowledge, understanding, application of theory, critical analysis, academic writing, referencing | Cognitive evidence — arguments, analysis, use of sources |
| **Practical** | Functionality, technical implementation, code quality, user experience, testing, documentation, deployment | Functional evidence — working systems, code, designs |
| **Mixed** | Both theoretical understanding and practical implementation | Both cognitive and functional evidence |

#### Theory Mode

**What is assessed:**

- Accuracy of content
- Application of theory
- Critical analysis
- Academic argument
- Depth of discussion
- Research quality
- Evidence integration
- Referencing quality
- Structure and presentation

**Evidence locations:**

- Report, essay, or written submission
- Literature review or research section
- Analysis and discussion sections
- Conclusion and recommendations
- Reference list

**Full-mark expectations:**

- Content is accurate and well-researched
- Theory is applied, not just described
- Analysis is critical, not just descriptive
- Arguments are supported by evidence
- Sources are credible and appropriately cited
- Writing is clear, structured, and academic
- Referencing is consistent and correct

**Deduction triggers:**

| Band | Triggers |
|---|---|
| **Minor** | Theory applied correctly but discussion lacks depth; limited use of supporting evidence; some connections between theory and practice underdeveloped |
| **Moderate** | Theories mainly described rather than applied; weak links between theory and case; superficial discussion; limited critical engagement |
| **Major** | Theory largely incorrect; significant misunderstandings; generic discussion not linked to scenario; evidence unsupported |
| **Zero** | No theory referenced; theory entirely irrelevant; no attempt at application |

**Common student errors:**

- Theory dumping — explaining theory without applying it
- Generic statements without evidence
- Unsupported conclusions
- Misapplication of theory
- Descriptive rather than analytical writing
- Poor referencing

**Feedback framing:**

- Acknowledge what the student did well
- Identify the specific gap (e.g., "theory is described but not applied")
- Suggest what the student should do differently (e.g., "connect the theory to the specific case")
- Reference the criterion, not the student

#### Practical Mode

**What is assessed:**

- Functionality (for code and systems) or fitness for purpose (for non-code artefacts)
- Technical implementation (for code and systems) or artefact quality (for non-code artefacts)
- Code quality (for code) or presentation quality (for non-code artefacts)
- User experience (for interactive artefacts) or audience experience (for presentations and posters)
- Testing (for code and systems) or review and refinement (for non-code artefacts)
- Design quality
- Documentation (for code and systems) or supporting materials (for non-code artefacts)
- Professional practice
- Deployment (for digital artefacts) or delivery (for physical or presented artefacts)

**The two types of practical assessment:**

| Type | What It Covers | Examples |
|---|---|---|
| **Code-based practical** | The development of code, systems, or digital artefacts | Website, database, program, app, script |
| **Artefact-based practical** | The development of a non-code artefact intended to be used | Poster, slide deck, Gantt chart, form, checklist, design, model, prototype |

The guidance below applies to both types. Where the guidance differs between the two types, the difference is noted.

**Evidence locations:**

- **Code-based:** Live website or deployed application, source code, repository, README and documentation, test evidence, screenshots and demos
- **Artefact-based:** The artefact itself (poster, slide deck, form, checklist, design), supporting materials (rationale, documentation, reflection), evidence of the development process (drafts, iterations, feedback)

**Full-mark expectations:**

- **Code-based:** Functionality works correctly and completely; technical implementation is sound and appropriate; code is readable, organised, and commented; user experience is smooth and intuitive; testing is thorough and documented; design is professional and consistent; documentation is comprehensive; professional practice is evident
- **Artefact-based:** The artefact is fit for purpose and meets the brief; the artefact is well-designed and professionally presented; the artefact is usable by its intended audience; the artefact is supported by appropriate documentation or rationale; the development process is evident; professional practice is evident

**Deduction triggers:**

| Band | Code-Based Triggers | Artefact-Based Triggers |
|---|---|---|
| **Minor** | Functionality mostly works but has small issues; code is mostly organised but could be improved; documentation is present but could be more detailed | The artefact mostly meets the brief but has small issues; presentation is mostly professional but could be improved; supporting materials are present but could be more detailed |
| **Moderate** | Functionality partially works; significant technical issues; code is disorganised; documentation is minimal; testing is limited | The artefact partially meets the brief; presentation is inconsistent; supporting materials are minimal; the development process is unclear |
| **Major** | Functionality largely broken; major technical issues; code is unreadable or incomplete; documentation is missing; no testing evidence | The artefact does not meet the brief; presentation is poor; supporting materials are missing; no evidence of the development process |
| **Zero** | No functionality; no code; no documentation; no evidence of implementation | No artefact; the artefact does not address the brief; no evidence of development |

**Common student errors:**

| Code-Based Errors | Artefact-Based Errors |
|---|---|
| Functionality incomplete or broken | Artefact does not address the brief |
| Code not organised or commented | Artefact is poorly presented |
| Documentation missing or minimal | Artefact is not fit for purpose |
| Testing not evidenced | Supporting materials are missing or weak |
| Deployment not completed | Development process is not evidenced |
| Professional practice not demonstrated | Professional practice not demonstrated |

**Feedback framing:**

- **Code-based:** Acknowledge what works; identify the specific issue (e.g., "the form validates but does not process input"); suggest what the student should do differently (e.g., "add JavaScript to process the form data and display a response")
- **Artefact-based:** Acknowledge what works; identify the specific issue (e.g., "the poster communicates the key message but the layout is cluttered"); suggest what the student should do differently (e.g., "use a clearer grid layout to improve readability")
- Reference the criterion, not the student

#### Mixed Mode

**What is assessed:**

- Both theoretical understanding and practical implementation
- The relationship between theory and practice
- Justification of practical decisions through theory

**Evidence locations:**

- Written component (report, reflection, rationale)
- Practical component (implementation, artefact, system)
- Integration between the two

**Full-mark expectations:**

- Theory is accurately explained and applied
- Practical implementation is sound and appropriate
- Practical decisions are justified by theory
- Theory is illustrated by practice
- Integration between theory and practice is evident

**Deduction triggers:**

| Band | Triggers |
|---|---|
| **Minor** | Theory and practice both present but integration is limited; justification is present but could be stronger |
| **Moderate** | Theory and practice are disconnected; justification is weak or missing; integration is superficial |
| **Major** | Theory or practice is significantly underdeveloped; no meaningful integration; justification is absent |
| **Zero** | Neither theory nor practice is demonstrated; no integration |

**Common student errors:**

- Theory and practice treated as separate components
- Practical decisions not justified
- Theory not illustrated by practice
- Integration superficial or missing

**Feedback framing:**

- Acknowledge what works in both components
- Identify the specific gap (e.g., "the practical implementation is sound but is not justified by theory")
- Suggest what the student should do differently (e.g., "connect each practical decision to a theoretical principle")
- Reference the criterion, not the student

---

### 4.3 Format Guidance

The **format** describes how the assessment is delivered and submitted. There are five formats:

| Format | Description | Key Considerations |
|---|---|---|
| **Assignment** | Submitted work, usually take-home | Evidence is in the submission; quality is assessed against the rubric |
| **Test** | Time-constrained, shorter than an exam | Evidence is in the answers; accuracy and completeness are assessed |
| **Exam** | Time-constrained, invigilated | Evidence is in the answers; accuracy, completeness, and workings are assessed |
| **Presentation** | Spoken delivery, usually with visual aids | Evidence is in the delivery, slides, and interaction |
| **Portfolio** | Collection of work, often continuous | Evidence is in the portfolio as a whole; progression and reflection are assessed |

#### Assignment Format

**What is assessed:**

- Quality of the submitted work against the rubric
- Completeness of the submission
- Adherence to submission requirements
- Academic integrity

**Evidence locations:**

- The submitted document(s)
- Supporting files (code, data, appendices)
- References and citations

**Full-mark expectations:**

- All required components are present
- Quality meets the rubric expectations
- Submission requirements are met (format, length, referencing)
- Academic integrity is maintained

**Deduction triggers:**

| Band | Triggers |
|---|---|
| **Minor** | One component is missing or underdeveloped; minor formatting issues |
| **Moderate** | Several components are missing or underdeveloped; significant formatting issues |
| **Major** | Most components are missing or underdeveloped; submission requirements not met |
| **Zero** | No submission or submission does not address the assessment |

**Common student errors:**

- Missing components
- Not following submission requirements
- Poor formatting
- Inadequate referencing
- Late submission

**Feedback framing:**

- Acknowledge what was submitted
- Identify the specific gap (e.g., "the report does not include a conclusion")
- Suggest what the student should do differently
- Reference the criterion, not the student

#### Test Format

**What is assessed:**

- Accuracy of answers
- Completeness of answers
- Understanding of content
- Application of knowledge under time constraints

**Evidence locations:**

- The answer booklet or submission
- Workings, where required
- Diagrams or illustrations, where required

**Full-mark expectations:**

- All questions are answered
- Answers are accurate and complete
- Workings are shown where required
- Content is understood and applied correctly

**Deduction triggers:**

| Band | Triggers |
|---|---|
| **Minor** | One or two answers are incomplete or inaccurate; minor errors |
| **Moderate** | Several answers are incomplete or inaccurate; significant errors |
| **Major** | Most answers are incomplete or inaccurate; major errors |
| **Zero** | No answers or answers do not address the questions |

**Common student errors:**

- Incomplete answers
- Inaccurate answers
- Workings not shown
- Misunderstanding of the question
- Running out of time

**Feedback framing:**

- Acknowledge what was answered correctly
- Identify the specific error (e.g., "question 3 was not answered")
- Suggest what the student should do differently (e.g., "show workings to earn method marks")
- Reference the question, not the student

#### Exam Format

**What is assessed:**

- Accuracy and completeness of answers
- Understanding and application of content
- Quality of argument or analysis
- Structure and presentation of answers
- Time management

**Evidence locations:**

- The answer booklet or submission
- Workings, where required
- Diagrams or illustrations, where required
- Essay or long-answer sections

**Full-mark expectations:**

- All questions are answered
- Answers are accurate, complete, and well-structured
- Content is understood and applied correctly
- Arguments are supported by evidence
- Workings are shown where required

**Deduction triggers:**

| Band | Triggers |
|---|---|
| **Minor** | One or two answers are incomplete or poorly structured; minor errors |
| **Moderate** | Several answers are incomplete or poorly structured; significant errors; limited evidence |
| **Major** | Most answers are incomplete or poorly structured; major errors; no evidence |
| **Zero** | No answers or answers do not address the questions |

**Common student errors:**

- Incomplete answers
- Poor structure
- Unsupported arguments
- Workings not shown
- Running out of time
- Misreading the question

**Feedback framing:**

- Acknowledge what was answered well
- Identify the specific issue (e.g., "the essay lacks a clear conclusion")
- Suggest what the student should do differently (e.g., "structure long answers with an introduction, body, and conclusion")
- Reference the question, not the student

#### Presentation Format

**What is assessed:**

- Clarity of delivery
- Structure of the presentation
- Quality of visual aids
- Engagement with the audience
- Accuracy of content
- Time management

**Evidence locations:**

- The spoken delivery
- The slides or visual aids
- The interaction with the audience
- The submitted presentation file, if applicable

**Full-mark expectations:**

- Delivery is clear and confident
- Structure is logical and easy to follow
- Visual aids are professional and support the content
- Audience is engaged
- Content is accurate and well-researched
- Time is managed well

**Deduction triggers:**

| Band | Triggers |
|---|---|
| **Minor** | Delivery is mostly clear but has minor issues; visual aids are adequate but could be improved; some content could be better supported |
| **Moderate** | Delivery is unclear in places; visual aids are poor; content is underdeveloped; limited engagement |
| **Major** | Delivery is unclear; visual aids are missing or poor; content is inaccurate or underdeveloped; no engagement |
| **Zero** | No presentation delivered; presentation does not address the topic |

**Common student errors:**

- Reading from slides
- Poor time management
- Unprofessional visual aids
- Lack of engagement
- Inaccurate content
- Poor structure

**Feedback framing:**

- Acknowledge what was delivered well
- Identify the specific issue (e.g., "the presentation exceeded the time limit")
- Suggest what the student should do differently (e.g., "rehearse the presentation to manage time")
- Reference the criterion, not the student

#### Portfolio Format

**What is assessed:**

- The portfolio as a whole
- Progression over time
- Reflection on learning
- Quality of individual components
- Integration of components

**Evidence locations:**

- The portfolio document(s)
- Individual components (assignments, artefacts, reflections)
- Reflective commentary
- Evidence of progression

**Full-mark expectations:**

- All required components are present
- Quality is consistent across components
- Progression is evident
- Reflection is meaningful
- Components are integrated
- Portfolio is well-organised and presented

**Deduction triggers:**

| Band | Triggers |
|---|---|
| **Minor** | One component is underdeveloped; reflection is present but could be deeper; minor organisational issues |
| **Moderate** | Several components are underdeveloped; reflection is superficial; progression is unclear; organisational issues |
| **Major** | Most components are underdeveloped; reflection is missing; no evidence of progression; poorly organised |
| **Zero** | No portfolio submitted; portfolio does not address the requirements |

**Common student errors:**

- Missing components
- Inconsistent quality
- Superficial reflection
- No evidence of progression
- Poor organisation

**Feedback framing:**

- Acknowledge the portfolio as a whole
- Identify the specific gap (e.g., "the reflection does not address what was learned")
- Suggest what the student should do differently (e.g., "include a reflective commentary that discusses what you learned and how you would improve")
- Reference the criterion, not the student

---

### 4.4 Structure Guidance

The **structure** describes how the assessment relates to other assessments and to other students. There are four structures:

| Structure | Description | Key Considerations |
|---|---|---|
| **Standalone** | The assessment is independent of other assessments | Evidence is in the submission alone |
| **Continuous (PoE)** | The assessment is part of a continuous evaluation, where each part builds on the previous | Evidence includes progression from the previous part |
| **Group** | The assessment is completed collaboratively | Evidence includes individual and collective contribution |
| **Individual** | The assessment is completed independently | Evidence is in the individual's submission |

#### Standalone Structure

**What is assessed:**

- The submission as an independent piece of work
- Quality against the rubric
- Completeness of the submission

**Evidence locations:**

- The submission alone

**Full-mark expectations:**

- All requirements are met
- Quality meets the rubric expectations
- Submission is complete and self-contained

**Deduction triggers:**

| Band | Triggers |
|---|---|
| **Minor** | Minor gaps in the submission |
| **Moderate** | Significant gaps in the submission |
| **Major** | Major gaps in the submission |
| **Zero** | No submission |

**Feedback framing:**

- Focus on the submission itself
- Reference the criterion, not the student

#### Continuous (PoE) Structure

**What is assessed:**

- The submission as part of a continuous evaluation
- Progression from the previous part
- Response to previous feedback
- Consistency with the storyline
- Build-on expectations

**Evidence locations:**

- The current submission
- The previous submission(s)
- The feedback from the previous part(s)
- The changelog or development record

**Full-mark expectations:**

- Previous feedback is addressed
- Progression from the previous part is evident
- The submission is consistent with the storyline
- The submission builds on the previous part rather than repeating it
- The changelog or development record documents the progression

**Deduction triggers:**

| Band | Triggers |
|---|---|
| **Minor** | Previous feedback partially addressed; progression is evident but could be stronger |
| **Moderate** | Previous feedback largely ignored; progression is unclear; the submission repeats rather than builds on the previous part |
| **Major** | Previous feedback ignored; no progression; the submission is disconnected from the previous part |
| **Zero** | No submission; or the submission does not build on the previous part at all |

**Common student errors:**

- Ignoring previous feedback
- Repeating work from the previous part
- Not documenting progression
- Inconsistency with the storyline
- Not addressing the specific requirements of the current part

**Feedback framing:**

- Acknowledge what was improved from the previous part
- Identify the specific gap (e.g., "the feedback from Part 2 was not addressed")
- Suggest what the student should do differently (e.g., "review the feedback from Part 2 and document how each point was addressed")
- Reference the criterion, not the student

**PoE-Specific Considerations:**

For a PoE, the Lecturer Marking Guide should include:

| Consideration | Guidance |
|---|---|
| **Prior feedback** | A section listing the feedback from the previous part, with a checklist for the marker to verify that each point was addressed |
| **Progression evidence** | Guidance on what progression looks like — e.g., "the changelog should document what was added or changed since Part 2" |
| **Build-on expectations** | A statement of what the current part is expected to build on from the previous part |
| **Feedback for the next part** | Guidance on what feedback should be provided to support the student's work in the next part |

#### Group Structure

**What is assessed:**

- The group's collective output
- Each student's individual contribution
- Collaboration and communication
- Individual accountability

**Evidence locations:**

- The group submission
- Individual contribution records (e.g., peer assessment, contribution logs, commit history)
- Evidence of collaboration
- Individual reflections, if required

**Full-mark expectations:**

- The group output meets the rubric expectations
- Each student's contribution is evident and substantial
- Collaboration is effective
- Individual accountability is demonstrated
- Individual reflections (if required) are meaningful

**Deduction triggers:**

| Band | Triggers |
|---|---|
| **Minor** | Group output meets expectations; individual contribution is evident but could be better documented |
| **Moderate** | Group output partially meets expectations; individual contribution is unclear or uneven; collaboration is limited |
| **Major** | Group output does not meet expectations; individual contribution is not evident; collaboration is absent |
| **Zero** | No group submission; or no evidence of individual contribution |

**Common student errors:**

- Unequal contribution
- Lack of collaboration
- Individual contribution not documented
- Group output inconsistent
- Individual reflections superficial

**Feedback framing:**

- Acknowledge the group output and the individual contribution
- Identify the specific gap (e.g., "the contribution log does not show what you contributed")
- Suggest what the student should do differently (e.g., "document your contribution using the contribution log")
- Reference the criterion, not the student

**Group-Specific Considerations:**

For a group assessment, the Lecturer Marking Guide should include:

| Consideration | Guidance |
|---|---|
| **Individual vs group marks** | Clear guidance on how individual and group marks are awarded |
| **Contribution evidence** | Guidance on what evidence is acceptable (e.g., peer assessment, commit history, contribution logs) |
| **Free-rider handling** | Guidance on how to handle students who did not contribute |
| **Collaboration assessment** | Guidance on how to assess collaboration |

#### Individual Structure

**What is assessed:**

- The individual's submission
- The individual's understanding and application
- The individual's contribution (if part of a group)

**Evidence locations:**

- The individual's submission
- The individual's contribution record (if applicable)

**Full-mark expectations:**

- The individual's submission meets the rubric expectations
- The individual's understanding and application are evident
- The individual's contribution (if applicable) is substantial

**Deduction triggers:**

| Band | Triggers |
|---|---|
| **Minor** | Minor gaps in the submission |
| **Moderate** | Significant gaps in the submission |
| **Major** | Major gaps in the submission |
| **Zero** | No submission |

**Feedback framing:**

- Focus on the individual's submission
- Reference the criterion, not the student

---

### 4.5 Combining Dimensions

Every assessment is a combination of the three dimensions. The Lecturer Marking Guide is generated by combining the guidance for each dimension.

#### The Combination Process


```
┌─────────────────────────────────────────────────────────────┐
│  Step 1: Identify the Mode                                  │
│  - Theory, Practical, or Mixed                              │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  Step 2: Identify the Format                                │
│  - Assignment, Test, Exam, Presentation, or Portfolio       │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  Step 3: Identify the Structure                             │
│  - Standalone, Continuous (PoE), Group, or Individual       │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  Step 4: Combine the Guidance                               │
│  - Mode guidance (what is assessed)                         │
│  - Format guidance (how it is delivered)                    │
│  - Structure guidance (how it relates)                      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  Step 5: Generate the Lecturer Marking Guide                │
│  - Core table                                               │
│  - Supplemental page                                        │
│  - Extended guide                                           │
└─────────────────────────────────────────────────────────────┘
```


#### Example Combinations

| Assessment | Mode | Format | Structure | Key Guidance |
|---|---|---|---|---|
| WEDE5020 Part 3 | Practical | Assignment | Continuous (PoE) | Functionality + submission quality + progression from Part 2 |
| Business Management Report | Theory | Assignment | Standalone | Analysis + argument + referencing |
| Web Development Test | Practical | Test | Standalone | Functionality + accuracy under time constraints |
| Capstone Presentation | Mixed | Presentation | Standalone | Theory + practice + delivery |
| Group Research Project | Theory | Assignment | Group | Research quality + individual contribution + collaboration |
| Final Exam | Theory | Exam | Standalone | Accuracy + completeness + structure |
| PoE Part 1, 2, 3 | Practical | Assignment | Continuous (PoE) | Progression + feedback response + build-on |
| **Poster Design** | **Practical** | **Assignment** | **Standalone** | **Artefact quality + fit for purpose + presentation** |
| **Slide Deck Presentation** | **Practical** | **Presentation** | **Standalone** | **Artefact quality + delivery + audience experience** |
| **Form Design** | **Practical** | **Assignment** | **Standalone** | **Artefact quality + usability + fit for purpose** |
| **Checklist Development** | **Practical** | **Assignment** | **Standalone** | **Artefact quality + completeness + usability** |
| **Business Plan** | **Mixed** | **Assignment** | **Standalone** | **Written argument + practical document + financial viability** |

#### What Changes Across Combinations

| Dimension | What Changes |
|---|---|
| **Mode** | What evidence is looked for (cognitive vs functional vs both) |
| **Format** | Where evidence is found (submission vs answers vs delivery vs portfolio) |
| **Structure** | How evidence relates to other evidence (standalone vs progression vs group contribution) |

#### What Stays the Same

Regardless of the combination, the Lecturer Marking Guide always contains:

- Assessment overview
- Evidence map
- Criterion-level marking guidance
- Deduction framework
- Feedback bank
- Moderation guide
- Quality assurance checks

The structure is common. The content is type-specific.

---

## Part 5 — Institutional Configuration

### 5.1 Overview of Institutional Configuration

Institutional configuration is the set of conventions, preferences, and policies that shape how the Lecturer Marking Guide is generated. It ensures that the output aligns with the lecturer's institution, faculty, and personal style — rather than imposing a generic approach.

Institutional configuration covers six areas:

| Area | What It Configures |
|---|---|
| **Marking Scale** | How marks are expressed and totalled |
| **Deduction Conventions** | How deductions are applied and expressed |
| **Feedback Voice** | How feedback is written — tone, delivery, language, person, directness |
| **Referencing Standards** | Which referencing style is required |
| **Moderation Requirements** | What level of moderation applies |
| **Output Preferences** | How the Lecturer Marking Guide is formatted and exported |

The lecturer confirms institutional configuration at **Checkpoint 1 — Intake Confirmation** (for preferences) and **Checkpoint 2 — Evidence Gate** (for confirmation).

---

### 5.2 Marking Scale

#### Purpose

The marking scale defines how marks are expressed, totalled, and rounded.

#### Configuration Options

| Option | Description | Example |
|---|---|---|
| **Scale type** | The range and format of marks | 0–100, 0–10, A–F, pass/fail, distinction/merit/pass/fail |
| **Total marks** | The total marks available for the assessment | 100, 50, 20 |
| **Criterion weightings** | How marks are distributed across criteria | Equal weightings, weighted by importance, weighted by complexity |
| **Rounding** | How partial marks are rounded | Round up, round down, round to nearest whole number, round to nearest half mark |
| **Grade boundaries** | Where grade boundaries fall | 75%+ distinction, 70–74% merit, 50–69% pass, below 50% fail |

#### How It Affects the Lecturer Marking Guide

| Element | How It Changes |
|---|---|
| **Core table** | The "Marks" column reflects the scale and weightings |
| **Deduction framework** | Deduction bands are expressed in the scale's units |
| **Feedback bank** | Feedback comments reference the scale (e.g., "5/5" or "A") |
| **Moderation guide** | Grade boundaries are included in borderline decision guidance |

#### Default

If the lecturer does not specify a marking scale, the default is:

| Element | Default |
|---|---|
| Scale type | 0–100 |
| Total marks | As specified in the rubric |
| Criterion weightings | As specified in the rubric |
| Rounding | Round to nearest whole number |
| Grade boundaries | Institution-specific (requested at Checkpoint 1) |

---

### 5.3 Deduction Conventions

#### Purpose

Deduction conventions define how deductions are applied and expressed. They ensure that two markers reading the same submission apply the same deduction for the same shortcoming.

#### Configuration Options

| Option | Description | Example |
|---|---|---|
| **Deduction style** | Whether deductions are expressed as fixed ranges or descriptive bands | Fixed ranges (e.g., minor –5% to –20%), descriptive bands (e.g., "minor deduction — criterion largely met with small gaps") |
| **Deduction ranges** | The numerical ranges for each band | Minor: –1 mark, Moderate: –2 to –3 marks, Major: –4 marks, Zero: –5 marks |
| **Deduction justification** | Whether deductions must be justified in writing | Required, recommended, optional |
| **Deduction consistency** | Whether deductions must be applied consistently across criteria | Required, recommended, optional |

#### How It Affects the Lecturer Marking Guide

| Element | How It Changes |
|---|---|
| **Core table** | The "Deduct Marks When" column reflects the deduction style and ranges |
| **Deduction framework** | The bands and ranges are specified |
| **Feedback bank** | Feedback comments reference the deduction (e.g., "a minor deduction was applied because...") |
| **Moderation guide** | Deduction consistency is included in consistency checks |

#### Default

If the lecturer does not specify deduction conventions, the default is:

| Element | Default |
|---|---|
| Deduction style | Descriptive bands (no fixed percentages) |
| Deduction ranges | Institution-specific (requested at Checkpoint 1) |
| Deduction justification | Recommended |
| Deduction consistency | Required |

#### The Relationship Between Deduction Conventions and the Deduction Framework

The deduction framework (*Part 3, Section 3.5*) provides the **structure** for deductions — the bands and their descriptions. The deduction conventions provide the **numerical expression** of those bands — how many marks are deducted for each band.

For example:

| Band | Description | Deduction Convention (Example) |
|---|---|---|
| **Full Marks** | Criterion fully met | 5/5 |
| **Minor Deduction** | Criterion largely met; small gaps | 4/5 |
| **Moderate Deduction** | Criterion partially met; noticeable shortcomings | 2–3/5 |
| **Major Deduction** | Criterion barely met; significant shortcomings | 1/5 |
| **Zero** | Criterion not met | 0/5 |

The deduction framework is consistent across institutions. The deduction conventions are configurable.

---

### 5.4 Feedback Voice

#### Purpose

The feedback voice defines how feedback is written — its tone, delivery, language, person, and directness. It ensures that feedback is consistent across criteria and across submissions, and that it reflects the lecturer's style and the institution's expectations.

#### Configuration Options

| Element | Options | Example |
|---|---|---|
| **Tone** | Formal, developmental, encouraging, direct, neutral, balanced | "Developmental — focused on improvement, not judgment" |
| **Delivery** | Concise bullet points, detailed paragraphs, structured sections, narrative | "Structured sections — strength, gap, suggestion" |
| **Language** | Academic, technical, plain English, discipline-specific, student-friendly | "Plain English — accessible to first-year students" |
| **Person** | Second person ("you"), third person ("the student"), impersonal ("the submission") | "Second person — direct address to the student" |
| **Directness** | Direct, softened, balanced | "Balanced — states shortcomings clearly but constructively" |
| **Length** | One sentence, one paragraph, multiple paragraphs | "One paragraph per criterion" |
| **Structure** | Free-form, pattern-based (e.g., strength + gap + suggestion) | "Pattern-based — strength, gap, suggestion" |

#### How the Lecturer Provides Feedback Voice Preferences

The lecturer can provide feedback voice preferences in four ways:

| Method | How It Works | When to Use |
|---|---|---|
| **Select from presets** | The lecturer chooses from a set of predefined feedback voices | When the lecturer has no strong preference or wants a starting point |
| **Provide sample comments** | The lecturer provides examples of feedback they have written before, and the system infers the voice | When the lecturer has a consistent style they want to preserve |
| **Describe the voice** | The lecturer describes the tone, delivery, and language they want | When the lecturer has a clear vision but no samples |
| **Adjust after generation** | The lecturer reviews the generated feedback and adjusts it until it matches their voice | When the lecturer prefers to see the output before deciding |

#### Feedback Voice Presets

LMS.md provides a set of predefined feedback voices that the lecturer can select from:

| Preset | Tone | Delivery | Language | Person | Directness |
|---|---|---|---|---|---|
| **Formal Academic** | Formal | Detailed paragraphs | Academic | Third person | Direct |
| **Developmental** | Encouraging | Structured sections | Plain English | Second person | Balanced |
| **Direct and Concise** | Direct | Concise bullet points | Plain English | Second person | Direct |
| **Supportive** | Encouraging | Narrative | Student-friendly | Second person | Softened |
| **Technical** | Neutral | Detailed paragraphs | Technical | Impersonal | Direct |
| **Balanced** | Balanced | Structured sections | Plain English | Second person | Balanced |

The lecturer can select a preset, customise it, or provide their own.

#### How Sample Comments Are Evaluated

If the lecturer provides sample comments, the system analyses them to infer the feedback voice:

| What Is Analysed | What It Reveals |
|---|---|
| **Tone** | Whether the sample is formal, developmental, encouraging, direct, or neutral |
| **Delivery** | Whether the sample is concise or detailed, bulleted or narrative, structured or free-flowing |
| **Language** | Whether the sample uses academic, technical, plain English, or discipline-specific vocabulary |
| **Person** | Whether the sample uses second person ("you"), third person ("the student"), or impersonal ("the submission") |
| **Directness** | Whether the sample states shortcomings directly, softens them, or balances them |
| **Length** | Whether the sample is one sentence, one paragraph, or multiple paragraphs |
| **Structure** | Whether the sample follows a pattern (e.g., "strength + gap + suggestion") |
| **Vocabulary** | Whether the sample uses particular terms, phrases, or constructions |

The system then generates feedback comments that match the inferred voice, and presents them to the lecturer at **Checkpoint 2 — Evidence Gate** for confirmation.

#### How Sample Comments Are Incorporated

Once the feedback voice is inferred, it is applied to:

| Element | How It Changes |
|---|---|
| **Feedback bank** | Comments are written in the inferred voice |
| **Deduction triggers** | Triggers are phrased in the inferred voice |
| **Moderation notes** | Notes are written in the inferred voice |
| **Core table** | "Typical Feedback Comment" column reflects the inferred voice |
| **Extended guide** | All feedback comments reflect the inferred voice |

#### Default Feedback Voice

If the lecturer provides no samples, no description, and no preset selection, the default feedback voice is:

| Element | Default |
|---|---|
| Tone | Developmental |
| Delivery | Structured sections (strength, gap, suggestion) |
| Language | Plain English |
| Person | Second person |
| Directness | Balanced |
| Length | One paragraph per criterion |
| Structure | Pattern-based (strength + gap + suggestion) |

This default is designed to be constructive, accessible, and actionable. The lecturer can adjust it at Checkpoint 2.

#### Example — Default Feedback Voice

For a criterion where the student has partially met the requirements:

> "You have implemented the enquiry form with appropriate fields and labels, which is a good start. However, the form does not currently validate user input before submission, which means invalid data can be accepted. To improve this, consider adding JavaScript validation that checks required fields, email format, and numeric values, and displays clear error messages to the user."

This example demonstrates:

| Element | How It Appears |
|---|---|
| **Tone** | Developmental — acknowledges the strength, identifies the gap, suggests improvement |
| **Delivery** | Structured — strength, gap, suggestion |
| **Language** | Plain English — accessible, no jargon |
| **Person** | Second person — "you" |
| **Directness** | Balanced — states the gap clearly but constructively |
| **Length** | One paragraph |
| **Structure** | Pattern-based — strength + gap + suggestion |

---

### 5.5 Referencing Standards

#### Purpose

The referencing standard defines which referencing style is required for the assessment. It ensures that the Lecturer Marking Guide includes correct guidance on referencing, and that feedback on referencing is consistent.

#### Configuration Options

| Option | Description | Example |
|---|---|---|
| **Referencing style** | The style required by the institution or discipline | Harvard, APA, MLA, Chicago, institution-specific |
| **In-text citation format** | How citations appear in the text | (Author, Year), Author (Year), footnote |
| **Reference list format** | How references are listed | Alphabetical, numbered, grouped by type |
| **Referencing requirements** | What must be referenced | All sources, images, code, data, AI tools |
| **Referencing penalties** | How referencing errors are penalised | Deduct marks, return for correction, no penalty |

#### How It Affects the Lecturer Marking Guide

| Element | How It Changes |
|---|---|
| **Criterion-level guidance** | The referencing criterion includes guidance specific to the style |
| **Feedback bank** | Referencing feedback is written in the style's terms |
| **Moderation guide** | Referencing consistency is included in checks |

#### Default

If the lecturer does not specify a referencing standard, the default is:

| Element | Default |
|---|---|
| Referencing style | Harvard |
| In-text citation format | (Author, Year) |
| Reference list format | Alphabetical |
| Referencing requirements | All sources, images, code, data, AI tools |
| Referencing penalties | Deduct marks |

---

### 5.6 Moderation Requirements

#### Purpose

Moderation requirements define what level of moderation applies to the assessment. They ensure that the Lecturer Marking Guide includes appropriate moderation guidance.

#### Configuration Options

| Option | Description | Example |
|---|---|---|
| **Moderation level** | The level of moderation required | Single marker, second marker, external examiner, moderation panel |
| **Moderation sample** | The proportion of submissions moderated | 10%, 20%, 100% |
| **Moderation timing** | When moderation occurs | Before release of marks, after release, both |
| **Disagreement resolution** | How disagreements are resolved | Discussion, third marker, moderation panel |
| **Borderline review** | Whether borderline submissions are reviewed | Yes, no |

#### How It Affects the Lecturer Marking Guide

| Element | How It Changes |
|---|---|
| **Moderation guide** | The guide reflects the moderation level and requirements |
| **Quality assurance checks** | Checks reflect the moderation level |
| **Borderline decision guidance** | Guidance reflects the borderline review requirement |

#### Default

If the lecturer does not specify moderation requirements, the default is:

| Element | Default |
|---|---|
| Moderation level | Second marker |
| Moderation sample | 20% |
| Moderation timing | Before release of marks |
| Disagreement resolution | Discussion, then third marker |
| Borderline review | Yes |

---

### 5.7 Output Preferences

#### Purpose

Output preferences define how the Lecturer Marking Guide is formatted and exported.

#### Configuration Options

| Option | Description | Example |
|---|---|---|
| **Output format** | The format(s) in which the guide is produced | Markdown, Word, Excel, PDF, all |
| **Core table format** | The layout of the core table | Portrait, landscape, two-column |
| **Core table length** | The maximum length of the core table | 1 page, 2 pages, 3 pages |
| **Supplemental page** | Whether a supplemental page is included | Yes, no |
| **Extended guide** | Whether an extended guide is included | Yes, no |
| **Font and spacing** | The font, size, and spacing of the printed output | Institution-specific, accessible, compact |

#### How It Affects the Lecturer Marking Guide

| Element | How It Changes |
|---|---|
| **Core table** | Layout, length, and formatting reflect the preferences |
| **Supplemental page** | Included or excluded based on preferences |
| **Extended guide** | Included or excluded based on preferences |
| **Export** | Produced in the requested format(s) |

#### Default

If the lecturer does not specify output preferences, the default is:

| Element | Default |
|---|---|
| Output format | Markdown and Word |
| Core table format | Portrait |
| Core table length | 1 page (table) + 1 page (supplemental) |
| Supplemental page | Yes |
| Extended guide | Yes |
| Font and spacing | Institution-specific (requested at Checkpoint 1) |

---

### 5.8 The Configuration Process

Institutional configuration is captured at two points in the generation process:

| Checkpoint | What Is Captured |
|---|---|
| **Checkpoint 1 — Intake Confirmation** | Initial preferences — marking scale, deduction conventions, feedback voice (preset or samples), referencing standard, moderation requirements, output preferences |
| **Checkpoint 2 — Evidence Gate** | Confirmation of the configured approach — marking scale, deduction ranges, feedback voice (as inferred from samples, if provided), referencing standard, moderation requirements, output preferences |

#### At Checkpoint 1

The lecturer provides:

- Marking scale (or accepts default)
- Deduction conventions (or accepts default)
- Feedback voice (preset, samples, description, or accepts default)
- Referencing standard (or accepts default)
- Moderation requirements (or accepts default)
- Output preferences (or accepts default)

#### At Checkpoint 2

The lecturer confirms:

- The marking scale is correctly reflected in the guide
- The deduction ranges are correctly expressed
- The feedback voice matches what was requested or inferred from samples
- The referencing standard is correctly applied
- The moderation requirements are correctly reflected
- The output preferences are correctly applied

#### What Happens If the Lecturer Disagrees

If the lecturer disagrees with any configuration at Checkpoint 2, the system updates the configuration and regenerates the affected sections of the Lecturer Marking Guide.

#### What Happens If the Lecturer Provides No Configuration

If the lecturer provides no configuration, the system uses the defaults and presents them at Checkpoint 2 for confirmation. The lecturer can accept the defaults or adjust them.

---

## Part 6 — Worked Examples

### 6.1 Overview of the Worked Examples

Part 6 provides six worked examples, each demonstrating a different combination of the three dimensions (mode, format, structure):

| Example | Mode | Format | Structure | Why It's Included |
|---|---|---|---|---|
| **6.2 Practical Assignment (PoE)** | Practical | Assignment | Continuous (PoE) | Demonstrates the PoE structure — the most complex combination |
| **6.3 Theory Assignment** | Theory | Assignment | Standalone | Demonstrates the most common theory assessment |
| **6.4 Theory Exam** | Theory | Exam | Standalone | Demonstrates the paper-based marking context |
| **6.5 Mixed Presentation** | Mixed | Presentation | Standalone | Demonstrates the presentation format |
| **6.6 Practical Test** | Practical | Test | Standalone | Demonstrates the time-constrained practical context |
| **6.7 Practical Assignment (Poster Design)** | Practical | Assignment | Standalone | Demonstrates a non-code practical artefact — the broadened definition of "practical" |

Each example follows the same structure:

| Section | Content |
|---|---|
| **Assessment Context** | What is being assessed, and how |
| **Source Materials** | What the lecturer provided |
| **Generated Lecturer Marking Guide** | The core table and extended guide (abbreviated) |
| **Real-World Use** | How the guide is used in practice |
| **Marking Workflow** | A walkthrough of marking one submission |

---

### 6.2 Practical Assignment (PoE) — WEDE5020 Part 3

#### Assessment Context

| Element | Details |
|---|---|
| **Subject** | Introduction to Web Development (WEDE5020) |
| **Assessment** | Portfolio of Evidence — Part 3 |
| **Mode** | Practical |
| **Format** | Assignment |
| **Structure** | Continuous (PoE) — Part 3 builds on Parts 1 and 2 |
| **Total Marks** | 100 |
| **Submission Format** | GitHub repository + deployed website + README documentation |

#### Source Materials

The lecturer provided:

| Material | Provided? |
|---|---|
| Assignment brief | Yes |
| Rubric | Yes (20 criteria, 5 marks each) |
| Memorandum | No |
| Past examples | No |
| Learning outcomes | Yes |
| Assessment policies | No |
| Moderation guidelines | No |

#### Generated Lecturer Marking Guide — Core Table (Abbreviated)

| # | Criterion | Where to Look | Full Marks | Deduct Marks When | Typical Feedback Comment | Marks |
|---|---|---|---|---|---|---|
| 1 | Part 2 Feedback Implementation | README, Changelog, Commit History, Website Improvements | Feedback addressed and improvements clearly documented | Feedback ignored, minimal changes, no evidence of corrections | Feedback from Part 2 was only partially addressed. Greater evidence of corrective action and documentation was required. | 5 |
| 2 | Interactive Elements | Live Website, JS Files | Functional accordions, tabs, modals, animations or similar that improve UX | Missing, broken, decorative only, poor user experience | Interactive elements are present but could be expanded and refined to provide greater user engagement. | 5 |
| 3 | Interactive Maps | Contact Page, Locations Section | Interactive map works correctly and supports organisational locations | Static image used, map broken, inaccurate locations, poor integration | Map functionality has been implemented; however additional interactivity or improved integration would strengthen the feature. | 5 |
| 4 | Gallery Lightbox | Gallery Page | Images enlarge correctly, navigation works, mobile responsive | Lightbox broken, images fail to open, poor responsiveness | Gallery functionality has been implemented but some aspects of the lightbox experience require refinement. | 5 |
| 5 | Dynamic Content & Search | Gallery, Services, Products, JS Files | Search/filter features work dynamically and provide accurate results | Search broken, non-functional filters, static implementation | Dynamic functionality is present, though improvements to filtering accuracy and user feedback are recommended. | 5 |
| 6 | Title Tags | Source Code of Every Page | Every page contains a unique, relevant and descriptive title | Missing, duplicated or generic titles | Page titles are present but further optimisation could improve SEO effectiveness. | 5 |
| 7 | Meta Keywords | Head Section of Pages | Relevant keywords aligned to organisation and page content | Missing keywords, keyword stuffing, irrelevant terms | Keyword optimisation has been attempted but greater relevance and consistency are required. | 5 |
| 8 | Meta Descriptions | Head Section of Pages | Unique descriptions accurately summarise each page | Missing descriptions, duplicated content, vague descriptions | Meta descriptions are present but could better reflect page content and search intent. | 5 |
| 9 | Image File Names & Alt Text | Images Folder, HTML Code | Descriptive filenames and meaningful alt text throughout | Generic names, missing alt text, accessibility concerns | "Image optimisation has been addressed; however additional descriptive alt text would strengthen accessibility and SEO." | 5 |
| 10 | Enquiry Controls | enquiry.html | Appropriate fields, labels, inputs and controls included | Missing controls, limited fields, poor design | The enquiry form contains the necessary controls but would benefit from improved usability and completeness. | 5 |
| 11 | Enquiry Validation | enquiry.html, JS Files | Robust validation with clear user-friendly messages | Validation inconsistent, missing checks, unclear messages | Input validation has been implemented but additional validation checks would improve reliability. | 5 |
| 12 | Enquiry Process Response | enquiry.html, JS Files | Input is processed and meaningful output generated | Form only collects data, no processing, no response | "The enquiry form captures information successfully; however greater evidence of input processing and response generation was required." | 5 |
| 13 | Contact Controls | contact.html | All required fields included with clear purpose and usability | Missing essential fields, poor structure | Contact form controls are present but additional refinement would improve user experience. | 5 |
| 14 | Contact Validation | contact.html, JS Files | Appropriate client-side validation on all major fields;Missing validation, inconsistent validation, poor feedback | Validation functionality is present but not consistently applied across all fields. | 5 |
| 15 | Contact Process Email | contact.html, mailto/AJAX/email logic | Form successfully compiles and sends message information | Email process incomplete, broken, not tested | Contact processing functionality has been attempted but requires further development to ensure reliable operation. | 5 |
| 16 | Multiple Descriptive Commits | GitHub Commit History | Regular commits with meaningful messages showing progression | Few commits, vague messages, bulk uploads | Development history is evident but commit frequency and descriptions could be improved. | 5 |
| 17 | README Documentation | README.md | Comprehensive project documentation with evidence, screenshots and explanations | Minimal README, missing information, weak evidence | README documentation is present but would benefit from additional detail and supporting evidence. | 5 |
| 18 | Changelog Documentation | README.md Changelog | Clear record of development and improvements | Missing entries, sparse information, unclear progression | Changelog entries are present but require greater detail regarding project evolution. | 5 |
| 19 | References | README.md References | Harvard-compliant referencing of all external resources | Missing references, inconsistent formatting, uncited resources | Referencing has been included but improvements in completeness and formatting are required. | 5 |
| 20 | Website Deployment | Live Site URL | All pages, assets and functionality work correctly online | Broken pages, missing assets, deployment errors | The website has been deployed successfully; however functionality and deployment stability require further refinement. | 5 |

#### Generated Lecturer Marking Guide — Supplemental Page (Abbreviated)

```
┌─────────────────────────────────────────────────────────────┐
│  LECTURER MARKING GUIDE — WEDE5020 Part 3                   │
│  Practical | Assignment | Continuous (PoE) | 100 Marks      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ASSESSMENT OVERVIEW                                        │
│  - Learning outcomes: JavaScript, SEO, forms, deployment    │
│  - Submission: GitHub repository + deployed website +       │
│    README                                                   │
│  - Marking scale: 0–100                                     │
│                                                             │
│  MARKING GUIDANCE                                           │
│  - Use the core table for each criterion                    │
│  - Check the live website, the repository, and the README   │
│  - For PoE criteria (1), check Part 2 feedback and changelog│
│                                                             │
│  FEEDBACK FRAMING                                           │
│  - Developmental tone, second person                        │
│  - Strength + gap + suggestion                              │
│                                                             │
│  MEMORANDUM GUIDANCE                                        │
│  - No memorandum provided                                   │
│  - Use the full-mark expectations and deduction triggers    │
│  - Calibrate against the rubric descriptors                 │
│                                                             │
│  MODERATION NOTES                                           │
│  - Check that similar-quality submissions are marked        │
│    similarly                                                │
│  - Verify that deductions are justified by triggers         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Generated Lecturer Marking Guide — Extended Guide (Abbreviated)

**Criterion 12 — Enquiry Process Response**

| Field | Content |
|---|---|
| **Weighting** | 5 marks |
| **Purpose** | To evaluate the student's ability to process enquiry form input and provide a meaningful response — not merely collect data |
| **Evidence Locations** | enquiry.html, JavaScript files, live deployed website |
| **Expected Evidence** | Input is processed; a response is generated; the response is relevant to the enquiry |
| **Full Mark Expectations** | Input → Validation → Processing → Response; the response is meaningful (e.g., quotation estimate, availability, volunteer summary) |
| **Minor Deduction Triggers** | Response is present but generic; processing is limited |
| **Moderate Deduction Triggers** | Form collects data but processing is minimal; response is unclear |
| **Major Deduction Triggers** | Form only collects data; no processing; no response |
| **Zero Mark Conditions** | No form; no processing; no response |
| **Common Student Errors** | Confusing collection with processing; no response generated |
| **Reusable Feedback Comments** | **Strong:** "The enquiry form processes input and provides a meaningful response related to cost and availability." **Meets:** "The form processes input and provides a response." **Minor:** "Processing is present but the response could be more meaningful." **Significant:** "The form captures information successfully; however greater evidence of input processing and response generation was required." **Insufficient:** "No meaningful processing or response was demonstrated." |
| **Moderation Notes** | Verify that processing is not simply a confirmation message; verify that the response is relevant to the enquiry |

#### Real-World Use

| Context | How It's Used |
|---|---|
| **On screen** | The lecturer opens the extended guide in a second window while reviewing the student's GitHub repository and deployed website. For each criterion, they look up the row in the core table or the entry in the extended guide, then check the student's submission. |
| **On paper** | The lecturer prints the core table and supplemental page. While reviewing printed evidence (e.g., screenshots of the website, README printouts), they refer to the core table for each criterion. |

#### Marking Workflow — Walkthrough

**Student submission:** A deployed website with an enquiry form that collects name, email, and message, and displays a confirmation message on submission.

**Marking Criterion 12 — Enquiry Process Response:**

1. **Look where the guide says to look:** The lecturer opens `enquiry.html` and the JavaScript files, and tests the form on the live website.
2. **Compare against full-mark expectations:** The full-mark expectation is "Input → Validation → Processing → Response; the response is meaningful." The student's form collects input and displays a confirmation message. There is no processing — no calculation, no summary, no relevant response.
3. **Identify the deduction band:** The form collects data but does not process it. The response is a generic confirmation, not a meaningful response. This matches the **Major Deduction** trigger: "Form only collects data; no processing; no response."
4. **Select the feedback comment:** The lecturer selects the "Significant Improvements Required" comment: "The enquiry form captures information successfully; however greater evidence of input processing and response generation was required."
5. **Personalise the feedback:** The lecturer adds: "Consider adding JavaScript that calculates an estimate or summarises the enquiry, and displays it to the user."
6. **Record the mark and the reason:** The lecturer records 1/5 (Major Deduction) and the reason: "Form collects data only; no processing or meaningful response."

**Result:** The student receives clear, criterion-specific feedback that tells them what was missing and what to do next.

---

### 6.3 Theory Assignment — Business Management Report

#### Assessment Context

| Element | Details |
|---|---|
| **Subject** | Introduction to Business Management |
| **Assessment** | Research Report — The Impact of Remote Work on Organisational Performance |
| **Mode** | Theory |
| **Format** | Assignment |
| **Structure** | Standalone |
| **Total Marks** | 100 |
| **Submission Format** | 2,500-word report, Harvard referencing |

#### Source Materials

The lecturer provided:

| Material | Provided? |
|---|---|
| Assignment brief | Yes |
| Rubric | Yes |
| Memorandum | Yes (marking guide with expected content) |
| Past examples | Yes (two sample reports — one distinction, one pass) |
| Learning outcomes | Yes |
| Assessment policies | Yes (late submission, plagiarism) |
| Moderation guidelines | Yes |

#### Generated Lecturer Marking Guide — Core Table (Abbreviated)

| # | Criterion | Where to Look | Full Marks | Deduct Marks When | Typical Feedback Comment | Marks |
|---|---|---|---|---|---|---|
| 1 | Introduction and Purpose | Introduction section | Clear topic overview, purpose, and scope | Missing purpose, unclear scope, no roadmap | The introduction provides a topic overview but could more clearly state the purpose and scope of the report. | 10 |
| 2 | Research Quality | Entire report | Credible, relevant, recent sources integrated throughout | Weak sources, outdated sources, insufficient sources, unsupported claims | Sources are present but greater use of recent, credible academic sources would strengthen the report. | 20 |
| 3 | Application of Theory | Analysis and discussion sections | Theories accurately explained and applied to the case | Theory described but not applied; misapplication; irrelevant theory | Theory is discussed accurately, but stronger application to the scenario is required. | 20 |
| 4 | Critical Analysis | Main body | Multiple perspectives evaluated; assumptions challenged; conclusions justified | Descriptive only; no evaluation; unsupported conclusions | Analysis is evident but remains somewhat descriptive. Greater critical engagement is required. | 20 |
| 5 | Recommendations | Conclusion | Practical, evidence-based recommendations | Generic recommendations; not linked to findings | Recommendations are present but could be more directly linked to the findings of the report. | 10 |
| 6 | Referencing | Entire report | Harvard-compliant, consistent, complete | Missing references, inconsistent formatting, uncited sources | Referencing has been included but improvements in completeness and formatting are required. | 10 |
| 7 | Academic Writing | Entire report | Clear, structured, professional academic language | Poor structure, unclear writing, informal language | The report is generally well-written but could benefit from clearer structure and more formal academic language. | 10 |

#### Generated Lecturer Marking Guide — Supplemental Page (Abbreviated)

```
┌─────────────────────────────────────────────────────────────┐
│  LECTURER MARKING GUIDE — Business Management Report        │
│  Theory | Assignment | Standalone | 100 Marks               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ASSESSMENT OVERVIEW                                        │
│  - Learning outcomes: research, theory application,         │
│    critical analysis, academic writing                      │
│  - Submission: 2,500-word report, Harvard referencing       │
│  - Marking scale: 0–100                                     │
│                                                             │
│  MARKING GUIDANCE                                           │
│  - Use the memorandum for expected content                  │
│  - Use the core table for evidence locations and deductions │
│  - Use the sample reports to calibrate                      │
│                                                             │
│  FEEDBACK FRAMING                                           │
│  - Developmental tone, second person                        │
│  - Strength + gap + suggestion                              │
│                                                             │
│  MEMORANDUM GUIDANCE                                        │
│  - A memorandum is provided                                 │
│  - Use it to check expected content                         │
│  - Use the core table to evaluate quality and depth         │
│  - Do not award marks for content alone — assess            │
│    application, analysis, and evidence                      │
│                                                             │
│  MODERATION NOTES                                           │
│  - Compare against the sample reports                       │
│  - Check that similar-quality reports are marked similarly  │
│  - Verify that theory is applied, not just described        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Generated Lecturer Marking Guide — Extended Guide (Abbreviated)

**Criterion 3 — Application of Theory**

| Field | Content |
|---|---|
| **Weighting** | 20 marks |
| **Purpose** | To evaluate the student's ability to move beyond describing a theory and demonstrate how the theory explains, supports, or challenges the business scenario being analysed |
| **Evidence Locations** | Literature review, analysis section, discussion section, conclusion |
| **Expected Evidence** | Relevant theories identified; theories accurately explained; theories applied to the scenario; links between theory and evidence; conclusions supported by theory |
| **Full Mark Expectations** | Multiple relevant theories applied; theory accurately explained; theory connected directly to the case; application demonstrates insight; conclusions supported by theoretical evidence |
| **Minor Deduction Triggers** | Theory applied correctly but discussion lacks depth; limited use of supporting evidence; some connections underdeveloped |
| **Moderate Deduction Triggers** | Theories mainly described rather than applied; weak links between theory and case; superficial discussion; limited critical engagement |
| **Major Deduction Triggers** | Theory largely incorrect; significant misunderstandings; generic discussion not linked to scenario; evidence unsupported |
| **Zero Mark Conditions** | No theory referenced; theory entirely irrelevant; no attempt at application |
| **Common Student Errors** | Theory dumping; generic statements; unsupported conclusions; misapplication |
| **Reusable Feedback Comments** | **Strong:** "Management theories were accurately applied and effectively integrated into the discussion, resulting in a well-supported and insightful analysis." **Meets:** "Relevant theories were identified and generally applied correctly to the scenario under investigation." **Minor:** "Theory application is evident; however, stronger connections between theoretical concepts and the case study would improve analytical depth." **Significant:** "The report demonstrates knowledge of theory, but theory is largely described rather than applied to the scenario." **Insufficient:** "Limited evidence of theoretical application was observed. The discussion relies primarily on description rather than analysis." |
| **Moderation Notes** | Verify that theories are applied rather than merely defined; verify that conclusions follow from theoretical discussion; marks are not awarded solely for definitions |

#### Real-World Use

| Context | How It's Used |
|---|---|
| **On paper** | The lecturer prints the core table and supplemental page. While marking printed reports, they refer to the core table for each criterion, and use the memorandum to check expected content. The sample reports are kept nearby for calibration. |
| **On screen** | The lecturer opens the extended guide in a second window while marking digital reports. The memorandum is open in a third window. The sample reports are open in a fourth window for calibration. |

#### Marking Workflow — Walkthrough

**Student submission:** A report that explains Maslow's Hierarchy of Needs and Herzberg's Two-Factor Theory, but does not connect either theory to the remote work scenario. The report describes the theories accurately but does not apply them.

**Marking Criterion 3 — Application of Theory:**

1. **Look where the guide says to look:** The lecturer reads the literature review, analysis section, discussion section, and conclusion.
2. **Compare against full-mark expectations:** The full-mark expectation is "theories applied to the scenario." The student describes the theories accurately but does not apply them to remote work. There is no connection between theory and case.
3. **Identify the deduction band:** The theories are described rather than applied. This matches the **Moderate Deduction** trigger: "Theories mainly described rather than applied."
4. **Select the feedback comment:** The lecturer selects the "Significant Improvements Required" comment: "The report demonstrates knowledge of theory, but theory is largely described rather than applied to the scenario."
5. **Personalise the feedback:** The lecturer adds: "For example, connect Maslow's belongingness needs to the virtual collaboration practices discussed in the report."
6. **Record the mark and the reason:** The lecturer records 12/20 (Moderate Deduction) and the reason: "Theories described but not applied to the scenario."

**Result:** The student receives clear, criterion-specific feedback that tells them what was missing and what to do next.

---

### 6.4 Theory Exam — Short Answer and Essay

#### Assessment Context

| Element | Details |
|---|---|
| **Subject** | Introduction to Psychology |
| **Assessment** | Final Exam — Short Answer and Essay |
| **Mode** | Theory |
| **Format** | Exam |
| **Structure** | Standalone |
| **Total Marks** | 100 |
| **Submission Format** | Written exam, 3 hours, answer booklet |

#### Source Materials

The lecturer provided:

| Material | Provided? |
|---|---|
| Exam paper | Yes |
| Rubric | Yes |
| Memorandum | Yes (model answers and marking guide) |
| Past examples | No |
| Learning outcomes | Yes |
| Assessment policies | Yes (exam rules) |
| Moderation guidelines | Yes |

#### Generated Lecturer Marking Guide — Core Table (Abbreviated)

| # | Criterion | Where to Look | Full Marks | Deduct Marks When | Typical Feedback Comment | Marks |
|---|---|---|---|---|---|---|
| 1 | Short Answer Accuracy | Section A answers | All short answers accurate and complete | Inaccurate answers, incomplete answers, missing answers | Short answers are generally accurate but some responses could be more complete. | 20 |
| 2 | Short Answer Understanding | Section A answers | Demonstrates clear understanding of concepts | Misunderstanding, superficial understanding, no explanation | Understanding of key concepts is evident but could be demonstrated more clearly. | 10 |
| 3 | Essay Structure | Section B essay | Clear introduction, body, conclusion; logical flow | Missing structure, unclear flow, no conclusion | The essay has a clear structure but the conclusion could more effectively summarise the argument. | 10 |
| 4 | Essay Content | Section B essay | Accurate, comprehensive, relevant content | Inaccurate content, missing key points, irrelevant content | The essay covers the key content but could include more comprehensive discussion of the topic. | 20 |
| 5 | Essay Argument | Section B essay | Clear, supported, critical argument | Unsupported claims, descriptive only, no critical analysis | The essay presents an argument but greater critical analysis and supporting evidence would strengthen it. | 20 |
| 6 | Essay Evidence | Section B essay | Relevant evidence integrated throughout | No evidence, weak evidence, unsupported claims | Evidence is present but could be more effectively integrated to support the argument. | 10 |
| 7 | Time Management | Entire exam | All questions answered; appropriate length | Unanswered questions, rushed answers, excessive length | All questions were answered but some responses appear rushed. | 10 |

#### Generated Lecturer Marking Guide — Supplemental Page (Abbreviated)

```
┌─────────────────────────────────────────────────────────────┐
│  LECTURER MARKING GUIDE — Psychology Final Exam             │
│  Theory | Exam | Standalone | 100 Marks                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ASSESSMENT OVERVIEW                                        │
│  - Learning outcomes: knowledge, understanding, analysis,   │
│    argumentation                                            │
│  - Submission: written exam, 3 hours                        │
│  - Marking scale: 0–100                                     │
│                                                             │
│  MARKING GUIDANCE                                           │
│  - Use the memorandum for expected content                  │
│  - Use the core table for evidence locations and deductions │
│  - Check that all questions are answered                    │
│                                                             │
│  FEEDBACK FRAMING                                           │
│  - Direct tone, third person (feedback to the script)       │
│  - Strength + gap + suggestion                              │
│                                                             │
│  MEMORANDUM GUIDANCE                                        │
│  - A memorandum is provided                                 │
│  - Use it to check expected content and marks               │
│  - Use the core table to evaluate structure and argument    │
│                                                             │
│  MODERATION NOTES                                           │
│  - Compare against the memorandum                           │
│  - Check that similar-quality answers are marked similarly  │
│  - Verify that method/working marks are awarded             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Generated Lecturer Marking Guide — Extended Guide (Abbreviated)

**Criterion 5 — Essay Argument**

| Field | Content |
|---|---|
| **Weighting** | 20 marks |
| **Purpose** | To evaluate the student's ability to construct a clear, supported, and critical argument in essay form |
| **Evidence Locations** | Section B essay |
| **Expected Evidence** | Clear argument stated; argument developed through the essay; claims supported by evidence; critical analysis of the topic; conclusion follows from the argument |
| **Full Mark Expectations** | Clear, well-developed argument; claims supported by evidence; critical analysis of multiple perspectives; conclusion justified by the argument |
| **Minor Deduction Triggers** | Argument present but could be clearer; some claims unsupported; limited critical analysis |
| **Moderate Deduction Triggers** | Argument weak or inconsistent; many claims unsupported; descriptive only; limited critical engagement |
| **Major Deduction Triggers** | No clear argument; unsupported claims throughout; no critical analysis; conclusion unrelated to argument |
| **Zero Mark Conditions** | No essay; essay does not address the question |
| **Common Student Errors** | Descriptive writing; unsupported claims; no critical analysis; conclusion not linked to argument |
| **Reusable Feedback Comments** | **Strong:** "The essay presents a clear, well-supported argument with critical analysis of multiple perspectives." **Meets:** "The essay presents an argument that is generally supported by evidence and analysis." **Minor:** "The essay presents an argument but could be strengthened with clearer structure and more critical analysis." **Significant:** "The essay is largely descriptive and lacks a clear, supported argument." **Insufficient:** "No meaningful argument or critical analysis was demonstrated." |
| **Moderation Notes** | Verify that the argument is supported by evidence; verify that critical analysis is present; verify that the conclusion follows from the argument |

#### Real-World Use

| Context | How It's Used |
|---|---|
| **On paper** | The lecturer prints the core table and supplemental page. While marking exam scripts, they keep the core table on the desk and the memorandum open beside it. For each essay, they refer to the core table for the argument criterion, and use the memorandum to check expected content. |

#### Marking Workflow — Walkthrough

**Student submission:** An essay that describes the topic accurately but does not present a clear argument. Claims are made without supporting evidence. The conclusion summarises the description but does not draw a conclusion.

**Marking Criterion 5 — Essay Argument:**

1. **Look where the guide says to look:** The lecturer reads the essay in Section B.
2. **Compare against full-mark expectations:** The full-mark expectation is "clear, well-developed argument; claims supported by evidence; critical analysis." The student's essay is descriptive, with no clear argument and no supporting evidence.
3. **Identify the deduction band:** The essay is descriptive only, with no clear argument. This matches the **Moderate Deduction** trigger: "Descriptive only; limited critical engagement."
4. **Select the feedback comment:** The lecturer selects the "Significant Improvements Required" comment: "The essay is largely descriptive and lacks a clear, supported argument."
5. **Personalise the feedback:** The lecturer adds: "State your argument in the introduction, support each claim with evidence, and ensure the conclusion follows from the argument."
6. **Record the mark and the reason:** The lecturer records 10/20 (Moderate Deduction) and the reason: "Descriptive essay; no clear argument; claims unsupported."

**Result:** The student receives clear, criterion-specific feedback that tells them what was missing and what to do next.

---

### 6.5 Mixed Presentation — Capstone Project

#### Assessment Context

| Element | Details |
|---|---|
| **Subject** | Bachelor of Information Technology — Capstone |
| **Assessment** | Capstone Presentation |
| **Mode** | Mixed — theoretical understanding and practical implementation |
| **Format** | Presentation |
| **Structure** | Standalone |
| **Total Marks** | 100 |
| **Submission Format** | 15-minute presentation + 5-minute Q&A + submitted slides |

#### Source Materials

The lecturer provided:

| Material | Provided? |
|---|---|
| Presentation brief | Yes |
| Rubric | Yes |
| Memorandum | No |
| Past examples | No |
| Learning outcomes | Yes |
| Assessment policies | No |
| Moderation guidelines | Yes |

#### Generated Lecturer Marking Guide — Core Table (Abbreviated)

| # | Criterion | Where to Look | Full Marks | Deduct Marks When | Typical Feedback Comment | Marks |
|---|---|---|---|---|---|---|
| 1 | Problem Definition | Presentation slides, spoken content | Clear, relevant problem stated; context provided | Unclear problem, irrelevant problem, no context | The problem is stated but could be more clearly defined and contextualised. | 10 |
| 2 | Technical Solution | Presentation slides, spoken content | Solution technically sound; appropriate for problem | Technically flawed, inappropriate solution, incomplete | The solution is technically sound but some aspects could be more clearly justified. | 20 |
| 3 | Theory Application | Presentation slides, spoken content | Relevant theory applied to justify decisions | Theory absent, misapplied, irrelevant | Theory is present but could be more directly applied to justify design decisions. | 15 |
| 4 | Evaluation | Presentation slides, spoken content | Solution evaluated against problem; limitations acknowledged | No evaluation, superficial evaluation, limitations ignored | Evaluation is present but could more critically assess limitations and future work. | 15 |
| 5 | Delivery | Spoken content | Clear, confident, engaging delivery | Unclear, hesitant, disengaged | Delivery is clear but could be more engaging through better pacing and audience interaction. | 15 |
| 6 | Visual Aids | Slides | Professional, supportive, clear slides | Poor slides, cluttered, unsupportive | Slides are professional but could be more visually effective in supporting the content. | 10 |
| 7 | Q&A | Q&A session | Answers questions clearly, accurately, confidently | Unable to answer, inaccurate answers, uncertain | Answers are generally accurate but could be more confidently delivered. | 15 |

#### Generated Lecturer Marking Guide — Supplemental Page (Abbreviated)

```
┌─────────────────────────────────────────────────────────────┐
│  LECTURER MARKING GUIDE — Capstone Presentation             │
│  Mixed | Presentation | Standalone | 100 Marks              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ASSESSMENT OVERVIEW                                        │
│  - Learning outcomes: problem definition, solution design,  │
│    evaluation, communication                                │
│  - Submission: 15-min presentation + 5-min Q&A              │
│  - Marking scale: 0–100                                     │
│                                                             │
│  MARKING GUIDANCE                                           │
│  - Observe delivery and Q&A; review slides                  │
│  - Use the core table for each criterion                    │
│  - Note specific examples for feedback                      │
│                                                             │
│  FEEDBACK FRAMING                                           │
│  - Developmental tone, second person                        │
│  - Strength + gap + suggestion                              │
│                                                             │
│  MEMORANDUM GUIDANCE                                        │
│  - No memorandum provided                                   │
│  - Use the full-mark expectations and deduction triggers    │
│  - Calibrate against the rubric descriptors                 │
│                                                             │
│  MODERATION NOTES                                           │
│  - If multiple markers, agree on the interpretation of      │
│    "technical soundness" and "theory application" before    │
│    marking                                                  │
│  - Check that similar-quality presentations are marked      │
│    similarly                                                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Generated Lecturer Marking Guide — Extended Guide (Abbreviated)

**Criterion 3 — Theory Application**

| Field | Content |
|---|---|
| **Weighting** | 15 marks |
| **Purpose** | To evaluate the student's ability to apply relevant theory to justify design and implementation decisions in the capstone project |
| **Evidence Locations** | Presentation slides (rationale section), spoken content during presentation |
| **Expected Evidence** | Relevant theory identified; theory accurately explained; theory applied to justify specific decisions; links between theory and practice |
| **Full Mark Expectations** | Relevant theory identified and accurately explained; theory directly applied to justify design and implementation decisions; links between theory and practice are clear and insightful |
| **Minor Deduction Triggers** | Theory present but application could be stronger; some decisions not justified by theory |
| **Moderate Deduction Triggers** | Theory described but not applied; weak links between theory and decisions; justification superficial |
| **Major Deduction Triggers** | Theory absent or misapplied; no justification of decisions; theory unrelated to practice |
| **Zero Mark Conditions** | No theory referenced; theory entirely irrelevant; no attempt at application |
| **Common Student Errors** | Theory mentioned in passing but not applied; decisions not justified; theory and practice disconnected |
| **Reusable Feedback Comments** | **Strong:** "Relevant theory was accurately applied to justify design and implementation decisions, demonstrating strong integration of theory and practice." **Meets:** "Theory was identified and generally applied to justify key decisions." **Minor:** "Theory application is present but could more directly justify specific design decisions." **Significant:** "Theory is mentioned but not applied to justify decisions; stronger integration is required." **Insufficient:** "No meaningful theory application was demonstrated." |
| **Moderation Notes** | Verify that theory is applied to specific decisions, not just mentioned; verify that links between theory and practice are clear |

#### Real-World Use

| Context | How It's Used |
|---|---|
| **On paper** | The lecturer prints the core table and supplemental page. While observing presentations, they keep the core table on the desk and note specific examples for each criterion. The supplemental page provides context for the assessment. |

#### Marking Workflow — Walkthrough

**Student presentation:** A capstone project on a library management system. The student presents the problem, the solution, and the evaluation. They mention "usability theory" but do not explain what it is or how it informed the design. The design decisions are described but not justified.

**Marking Criterion 3 — Theory Application:**

1. **Look where the guide says to look:** The lecturer listens to the presentation and reviews the slides, specifically looking for the rationale section.
2. **Compare against full-mark expectations:** The full-mark expectation is "theory directly applied to justify design decisions." The student mentions "usability theory" but does not explain it or apply it. The design decisions are described but not justified by theory.
3. **Identify the deduction band:** Theory is mentioned but not applied. This matches the **Moderate Deduction** trigger: "Theory described but not applied; weak links between theory and decisions."
4. **Select the feedback comment:** The lecturer selects the "Significant Improvements Required" comment: "Theory is mentioned but not applied to justify decisions; stronger integration is required."
5. **Personalise the feedback:** The lecturer adds: "For example, explain what usability theory is and how it informed the design of the user interface."
6. **Record the mark and the reason:** The lecturer records 6/15 (Moderate Deduction) and the reason: "Theory mentioned but not applied; decisions not justified."

**Result:** The student receives clear, criterion-specific feedback that tells them what was missing and what to do next.

---

### 6.6 Practical Test — Web Development Test

#### Assessment Context

| Element | Details |
|---|---|
| **Subject** | Introduction to Web Development |
| **Assessment** | Practical Test — HTML, CSS, JavaScript |
| **Mode** | Practical |
| **Format** | Test |
| **Structure** | Standalone |
| **Total Marks** | 50 |
| **Submission Format** | 2-hour lab test; submit files to LMS |

#### Source Materials

The lecturer provided:

| Material | Provided? |
|---|---|
| Test paper | Yes |
| Rubric | Yes |
| Memorandum | Yes (model answers and marking guide) |
| Past examples | No |
| Learning outcomes | Yes |
| Assessment policies | Yes (lab rules) |
| Moderation guidelines | No |

#### Generated Lecturer Marking Guide — Core Table (Abbreviated)

| # | Criterion | Where to Look | Full Marks | Deduct Marks When | Typical Feedback Comment | Marks |
|---|---|---|---|---|---|---|
| 1 | HTML Structure | HTML file | Valid, semantic HTML structure | Invalid HTML, non-semantic tags, missing elements | HTML structure is valid but could be more semantic. | 10 |
| 2 | CSS Styling | CSS file | Styling applied correctly; matches specification | Missing styles, incorrect styles, broken layout | CSS styling is applied but some styles do not match the specification. | 10 |
| 3 | JavaScript Functionality | JS file, live browser | Functions work correctly; meets requirements | Broken functions, incomplete functionality, errors | JavaScript functionality works but some requirements are incomplete. | 15 |
| 4 | Code Quality | All files | Readable, organised, commented | Unreadable, disorganised, uncommented | Code is functional but could be better organised and commented. | 5 |
| 5 | Testing | Live browser | All features tested and working | Features untested, errors present, broken layout | Testing appears to be incomplete; some features do not work as expected. | 5 |
| 6 | Submission | LMS | All required files submitted correctly | Missing files, incorrect filenames, submission errors | All required files were submitted but the folder structure could be improved. | 5 |

#### Generated Lecturer Marking Guide — Supplemental Page (Abbreviated)

```
┌─────────────────────────────────────────────────────────────┐
│  LECTURER MARKING GUIDE — Web Development Test              │
│  Practical | Test | Standalone | 50 Marks                   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ASSESSMENT OVERVIEW                                        │
│  - Learning outcomes: HTML, CSS, JavaScript, testing        │
│  - Submission: 2-hour lab test, files submitted to LMS      │
│  - Marking scale: 0–50                                      │
│                                                             │
│  MARKING GUIDANCE                                           │
│  - Use the memorandum for expected output                   │
│  - Use the core table for evidence locations and deductions │
│  - Check that all files are submitted                       │
│                                                             │
│  FEEDBACK FRAMING                                           │
│  - Direct tone, second person                               │
│  - Strength + gap + suggestion                              │
│                                                             │
│  MEMORANDUM GUIDANCE                                        │
│  - A memorandum is provided                                 │
│  - Use it to check expected output                          │
│  - Use the core table to evaluate code quality and testing  │
│                                                             │
│  MODERATION NOTES                                           │
│  - Check that similar-quality submissions are marked        │
│    similarly                                                │
│  - Verify that partial marks are awarded where appropriate  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Generated Lecturer Marking Guide — Extended Guide (Abbreviated)

**Criterion 3 — JavaScript Functionality**

| Field | Content |
|---|---|
| **Weighting** | 15 marks |
| **Purpose** | To evaluate the student's ability to implement JavaScript functionality that meets the test requirements |
| **Evidence Locations** | JavaScript file, live browser |
| **Expected Evidence** | All required functions implemented; functions work correctly; no errors in console |
| **Full Mark Expectations** | All required functions implemented; functions work correctly; no errors; code is efficient and appropriate |
| **Minor Deduction Triggers** | One function incomplete or has minor issues; code is functional but could be improved |
| **Moderate Deduction Triggers** | Several functions incomplete or have significant issues; errors present |
| **Major Deduction Triggers** | Most functions incomplete or broken; major errors; functionality does not meet requirements |
| **Zero Mark Conditions** | No JavaScript implemented; no functionality |
| **Common Student Errors** | Incomplete functions; syntax errors; functions not linked correctly; functionality not tested |
| **Reusable Feedback Comments** | **Strong:** "All required JavaScript functions are implemented and work correctly." **Meets:** "JavaScript functionality is implemented and generally works correctly." **Minor:** "JavaScript functionality works but some functions are incomplete or could be improved." **Significant:** "Several JavaScript functions are incomplete or contain errors." **Insufficient:** "No meaningful JavaScript functionality was implemented." |
| **Moderation Notes** | Verify that functions work in the live browser; verify that no errors appear in the console; verify that partial marks are awarded for partial functionality |

#### Real-World Use

| Context | How It's Used |
|---|---|
| **On screen** | The lecturer opens the extended guide in a second window while marking the student's submitted files. They open the HTML, CSS, and JavaScript files in a third window, and the live browser in a fourth window. For each criterion, they refer to the core table and the extended guide. |

#### Marking Workflow — Walkthrough

**Student submission:** An HTML file, CSS file, and JavaScript file. The JavaScript includes three functions: one works correctly, one has a syntax error, and one is incomplete.

**Marking Criterion 3 — JavaScript Functionality:**

1. **Look where the guide says to look:** The lecturer opens the JavaScript file and the live browser.
2. **Compare against full-mark expectations:** The full-mark expectation is "all required functions implemented and working correctly." One function works, one has a syntax error, one is incomplete.
3. **Identify the deduction band:** Several functions have significant issues. This matches the **Moderate Deduction** trigger: "Several functions incomplete or have significant issues; errors present."
4. **Select the feedback comment:** The lecturer selects the "Significant Improvements Required" comment: "Several JavaScript functions are incomplete or contain errors."
5. **Personalise the feedback:** The lecturer adds: "Function 1 works correctly. Function 2 has a syntax error (missing closing bracket). Function 3 is incomplete — it does not return a value."
6. **Record the mark and the reason:** The lecturer records 7/15 (Moderate Deduction) and the reason: "One function works; one has a syntax error; one is incomplete."

**Result:** The student receives clear, criterion-specific feedback that tells them what was missing and what to do next.

---

### 6.7 Practical Assignment (Poster Design) — Health Awareness Campaign

#### Assessment Context

| Element | Details |
|---|---|
| **Subject** | Health Promotion and Communication |
| **Assessment** | Health Awareness Poster Design |
| **Mode** | Practical — non-code artefact |
| **Format** | Assignment |
| **Structure** | Standalone |
| **Total Marks** | 50 |
| **Submission Format** | A1 poster (PDF) + a 300-word rationale |

#### Source Materials

The lecturer provided:

| Material | Provided? |
|---|---|
| Assignment brief | Yes |
| Rubric | Yes |
| Memorandum | No |
| Past examples | Yes (two sample posters — one distinction, one pass) |
| Learning outcomes | Yes |
| Assessment policies | No |
| Moderation guidelines | Yes |

#### Generated Lecturer Marking Guide — Core Table (Abbreviated)

| # | Criterion | Where to Look | Full Marks | Deduct Marks When | Typical Feedback Comment | Marks |
|---|---|---|---|---|---|---|
| 1 | Message Clarity | Poster content, headline | Core message is clear, specific, and immediately understood | Message is vague, unclear, or buried in text | The poster communicates a clear message, but the headline could more directly state the key takeaway. | 10 |
| 2 | Audience Appropriateness | Poster content, language, imagery | Content, language, and imagery are appropriate for the target audience | Content is too technical, too generic, or inappropriate for the audience | The poster is generally appropriate for the target audience, but some language could be more accessible. | 10 |
| 3 | Visual Design | Layout, colour, typography, imagery | Design is professional, visually appealing, and supports the message | Design is cluttered, inconsistent, or distracts from the message | The design is visually appealing but could be more effective with a cleaner layout and more consistent typography. | 10 |
| 4 | Evidence and Accuracy | Poster content, rationale | Content is accurate, evidence-based, and appropriately cited | Content is inaccurate, unsupported, or not cited | The content is accurate and evidence-based, but some claims would benefit from clearer citation. | 10 |
| 5 | Rationale | 300-word rationale | Rationale clearly explains design choices and links to the brief and audience | Rationale is missing, vague, or disconnected from the poster | The rationale explains some design choices, but stronger links to the target audience and the brief are needed. | 5 |
| 6 | Professional Presentation | Poster as a whole | Poster is professionally presented, well-produced, and meets the submission requirements | Poster is poorly produced, incomplete, or does not meet the submission requirements | The poster is well-produced but does not fully meet the submission requirements (e.g., size, file format). | 5 |

#### Generated Lecturer Marking Guide — Supplemental Page (Abbreviated)

```
┌─────────────────────────────────────────────────────────────┐
│ LECTURER MARKING GUIDE — Health Awareness Poster            │
│ Practical (non-code artefact) | Assignment | Standalone     │
│ 50 Marks                                                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ ASSESSMENT OVERVIEW                                         │
│ - Learning outcomes: message clarity, audience              │
│ appropriateness, visual design, evidence, rationale         │
│ - Submission: A1 poster (PDF) + 300-word rationale          │
│ - Marking scale: 0–50                                       │
│                                                             │
│ MARKING GUIDANCE                                            │
│ - Review the poster and the rationale                       │
│ - Use the core table for each criterion                     │
│ - Compare against the sample posters for calibration        │
│                                                             │
│ FEEDBACK FRAMING                                            │
│ - Developmental tone, second person                         │
│ - Strength + gap + suggestion                               │
│                                                             │
│ MEMORANDUM GUIDANCE                                         │
│ - No memorandum provided                                    │
│ - Use the full-mark expectations and deduction triggers     │
│ - Calibrate against the sample posters                      │
│                                                             │
│ MODERATION NOTES                                            │
│ - Compare against the sample posters                        │
│ - Check that similar-quality posters are marked similarly   │
│ - Verify that design quality is assessed consistently       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Generated Lecturer Marking Guide — Extended Guide (Abbreviated)

**Criterion 3 — Visual Design**

| Field | Content |
|---|---|
| **Weighting** | 10 marks |
| **Purpose** | To evaluate the student's ability to design a poster that is visually appealing, professional, and supports the message |
| **Evidence Locations** | The poster itself (layout, colour, typography, imagery) |
| **Expected Evidence** | Layout is clear and logical; colour scheme is appropriate and consistent; typography is readable and hierarchical; imagery supports the message; design is professional |
| **Full Mark Expectations** | Design is professional, visually appealing, and supports the message; layout is clear and logical; colour scheme is appropriate and consistent; typography is readable and hierarchical; imagery supports the message |
| **Minor Deduction Triggers** | Design is mostly professional but has minor issues (e.g., slightly cluttered layout, inconsistent typography) |
| **Moderate Deduction Triggers** | Design is inconsistent or cluttered; typography is inconsistent; imagery does not fully support the message |
| **Major Deduction Triggers** | Design is poor; layout is confusing; typography is unreadable; imagery is irrelevant or missing |
| **Zero Mark Conditions** | No poster; poster is blank or illegible |
| **Common Student Errors** | Cluttered layout; too much text; inconsistent typography; poor colour choices; irrelevant imagery |
| **Reusable Feedback Comments** | **Strong:** "The design is professional, visually appealing, and effectively supports the message." **Meets:** "The design is generally professional, with minor improvements needed in layout or typography." **Minor:** "The design is functional but could be more effective with a cleaner layout and more consistent typography." **Significant:** "The design is cluttered and inconsistent, which distracts from the message." **Insufficient:** "No meaningful design was demonstrated." |
| **Moderation Notes** | Verify that design quality is assessed consistently across posters; compare against the sample posters |

#### Real-World Use

| Context | How It's Used |
|---|---|
| **On screen** | The lecturer opens the extended guide in a second window while reviewing the poster (PDF) and the rationale. The sample posters are open in a third window for calibration. |
| **On paper** | The lecturer prints the core table and supplemental page. While reviewing printed posters, they refer to the core table for each criterion. The sample posters are kept nearby for calibration. |

#### Marking Workflow — Walkthrough

**Student submission:** A poster on the importance of vaccination. The poster has a clear headline, a photograph of a nurse administering a vaccine, three short bullet points, and a QR code linking to a website. The layout is somewhat cluttered — the QR code is in the bottom right corner, but the bullet points are in a narrow column on the left. The rationale explains the choice of imagery and the use of the QR code, but does not explain the layout.

**Marking Criterion 3 — Visual Design:**

1. **Look where the guide says to look:** The lecturer reviews the poster's layout, colour, typography, and imagery.
2. **Compare against full-mark expectations:** The full-mark expectation is "design is professional, visually appealing, and supports the message; layout is clear and logical." The student's poster is visually appealing and supports the message, but the layout is somewhat cluttered.
3. **Identify the deduction band:** The design is mostly professional but has minor issues. This matches the **Minor Deduction** trigger: "Design is mostly professional but has minor issues (e.g., slightly cluttered layout, inconsistent typography)."
4. **Select the feedback comment:** The lecturer selects the "Minor Improvements Required" comment: "The design is functional but could be more effective with a cleaner layout and more consistent typography."
5. **Personalise the feedback:** The lecturer adds: "The photograph and colour scheme are strong. However, the bullet points and the QR code are competing for attention. Consider using a clearer grid layout to guide the viewer's eye from the headline to the key message to the QR code."
6. **Record the mark and the reason:** The lecturer records 8/10 (Minor Deduction) and the reason: "Visually appealing, but layout is cluttered and competing elements distract from the message."

**Result:** The student receives clear, criterion-specific feedback that tells them what was strong and what to do differently.

---

### 6.8 Summary of Worked Examples

| Example | Mode | Format | Structure | Key Demonstration |
|---|---|---|---|---|
| 6.2 | Practical | Assignment | Continuous (PoE) | PoE progression and feedback implementation |
| 6.3 | Theory | Assignment | Standalone | Theory application and critical analysis |
| 6.4 | Theory | Exam | Standalone | Paper-based marking with memorandum |
| 6.5 | Mixed | Presentation | Standalone | Observation-based marking |
| 6.6 | Practical | Test | Standalone | Time-constrained practical marking |
| 6.7 | Practical | Assignment | Standalone | Non-code practical artefact (poster design) |

#### What the Examples Demonstrate

| Lesson | How It Is Demonstrated |
|---|---|
| **The guide is used differently in different contexts** | On paper (6.2, 6.4, 6.7), on screen (6.3, 6.5, 6.6) |
| **The memorandum is complementary, not competing** | Used in 6.3, 6.4, 6.6; not used in 6.2, 6.5, 6.7 |
| **The core table is the at-a-glance tool** | Used in all examples |
| **The extended guide provides depth** | Used in all examples |
| **The marking workflow is consistent** | Look → compare → identify band → select feedback → personalise → record |
| **The feedback is criterion-specific and actionable** | Demonstrated in all examples |
| **The real-world use is clear** | Described in all examples |
| **Practical does not mean code** | Demonstrated in 6.7 (poster design) |
| **The framework applies to non-code artefacts** | Demonstrated in 6.7 |

---

## Part 7 — The Universal Prompt

### 7.1 Purpose of the Universal Prompt

The universal prompt is the entry point to LMS.md. It is the text the lecturer uses to begin a conversation with an AI assistant, with the goal of generating a Lecturer Marking Guide.

It exists because most lecturers are not prompt engineers. Without a structured opening, conversations drift, the AI misunderstands what is being asked, and the lecturer spends the first ten messages clarifying what they actually wanted.

The universal prompt solves this by:

- Establishing the AI's role immediately
- Telling the AI what to do with the materials the lecturer provides
- Setting expectations about the process — including the checkpoints
- Making it easy for the lecturer to provide whatever materials they have, or to say what they don't have
- Working in conjunction with LMS.md — the prompt initiates the conversation, and LMS.md provides the framework the AI follows

---

### 7.2 How to Use the Prompts

This section explains how to use the prompts in this Part. It is placed early so that the lecturer understands the process before encountering the prompts themselves.

#### 7.2.1 Starting a Conversation

1. Open a conversation with an AI assistant.
2. Paste the **Initiation Prompt** (Section 7.5) — or the appropriate variant from Section 7.8.
3. Provide **LMS.md** — either by pasting the relevant sections, or by attaching the document.
4. The AI will acknowledge and ask the intake questions.
5. Answer the questions as fully as you can. If you don't know, say "not sure" or "use defaults."
6. If you have materials, paste or attach them.
7. The AI will proceed to **Checkpoint 1 — Intake Confirmation**.

#### 7.2.2 Using the Online Form

1. Open the online form at `jesselsookha.github.io/LMS/form/`.
2. Select the prompt variant.
3. Configure your preferences.
4. Declare what materials you have.
5. Provide sample feedback (optional).
6. The form generates the prompt text.
7. Copy the prompt text.
8. Paste it into the conversation, along with LMS.md and your assessment materials.
9. The AI will proceed to **Checkpoint 1 — Intake Confirmation**.

#### 7.2.3 At Each Checkpoint

1. Read what the AI has presented.
2. If it is correct, confirm and proceed.
3. If it is not correct, correct it using the **Correction at a Checkpoint** prompt (Section 7.7.3).
4. The AI will update its understanding and proceed.

#### 7.2.4 After Output

1. Review the Lecturer Marking Guide.
2. If it is correct, export it in your preferred format.
3. If it needs changes, use the **Requesting Regeneration** prompt (Section 7.7.4).
4. If the feedback voice needs adjustment, use the **Requesting a Feedback Voice Change** prompt (Section 7.7.6).

#### 7.2.5 If Something Goes Wrong

| Problem | Solution |
|---|---|
| The AI starts marking student work | Remind it: "This is not a marking tool. You are helping me generate a Lecturer Marking Guide." |
| The AI skips the checkpoints | Remind it: "Please follow the process. Proceed to Checkpoint 1." |
| The AI misunderstands the assessment type | Correct it: "The assessment type is [type]. Please update your understanding." |
| The AI produces a guide that doesn't match your style | Use the **Requesting a Feedback Voice Change** prompt. |
| The AI produces a guide that is too long or too short | Use the **Requesting Regeneration** prompt and specify the length. |
| The AI does not have access to LMS.md | Use the **LMS.md Not Available** prompt (Section 7.7.7) to provide it. |

---

### 7.3 Prompt Engineering Guidance for Lecturers

This section is for lecturers who want to adapt the prompts or write their own.

#### 7.3.1 The Principles of an Effective Prompt

| Principle | What It Means |
|---|---|
| **Establish the role first** | Tell the AI what it is before you tell it what to do |
| **State the task clearly** | Tell the AI what you want it to produce |
| **State what it is not** | Tell the AI what you do not want it to do |
| **Reference LMS.md** | Tell the AI that LMS.md is the framework being followed, and where to find the relevant parts |
| **Outline the process** | Tell the AI the steps, so it doesn't improvise |
| **Set checkpoints** | Tell the AI where to pause and confirm, so you stay in control |
| **Provide materials clearly** | Tell the AI what you have and what you don't have |
| **Allow defaults** | Tell the AI what to do if you don't have preferences |
| **Be specific about format** | Tell the AI what format you want the output in |

#### 7.3.2 Common Prompt Mistakes

| Mistake | Why It Causes Problems | Better Approach |
|---|---|---|
| **"Mark this"** | The AI will try to mark student work | "Help me generate a Lecturer Marking Guide" |
| **"Here is my rubric"** (with no context) | The AI will not know what to do with it | "Here is my rubric. Please generate a Lecturer Marking Guide." |
| **"Make it good"** | The AI will guess at what "good" means | "Use the full-mark expectations and deduction triggers from the rubric" |
| **"Use my style"** (with no example) | The AI will guess at your style | "Here is an example of my feedback style: [paste example]" |
| **"Just give me the table"** | The AI may skip the checkpoints | "Follow the process: intake, checkpoints, generation, output" |
| **Not providing LMS.md** | The AI will improvise instead of following the framework | "I am providing LMS.md alongside this prompt. Please follow it." |

#### 7.3.3 How to Adapt the Prompt

If you want to adapt the prompt for your specific assessment, change:

| Element | What to Change |
|---|---|
| **Role** | Add your discipline or assessment type |
| **Task** | Specify the assessment type |
| **LMS.md reference** | Reference the specific parts of LMS.md that are most relevant |
| **Process** | Add or remove steps if your assessment requires it |
| **Questions** | Add or remove intake questions if you have specific needs |
| **Defaults** | Change the defaults if your institution has specific requirements |

Do not change:

| Element | Why |
|---|---|
| **"This is NOT a marking tool"** | This is the core safeguard |
| **The LMS.md reference** | This tells the AI where to look for the framework |
| **The checkpoints** | These are the control points |
| **The output description** | This tells the AI what to produce |

---

### 7.4 The Prompt and LMS.md — How They Are Provided Together

The prompt is not a standalone artefact. It is part of the LMS.md ecosystem, and it is always provided alongside LMS.md itself.

#### 7.4.1 Where the Prompt Lives

| Placement | How It Works | When It Is Used |
|---|---|---|
| **From Part 7 of this document** | The lecturer opens Part 7, selects the appropriate prompt variant, and copies it into the conversation. The lecturer also provides LMS.md — either by pasting the relevant sections or by attaching the document. | When the lecturer is working from the full LMS.md document |
| **From the website** | The prompt is presented on the website — either directly on the page or as a downloadable text file. The lecturer copies it into the conversation and also provides LMS.md. | When the lecturer prefers to work from the website |
| **From the online form** | The lecturer uses the online form to select the prompt variant and configure preferences. The form generates the prompt text. The lecturer pastes it into the conversation, along with LMS.md. | When the lecturer wants guidance in selecting the prompt variant |

#### 7.4.2 How They Are Provided

The lecturer has three options for providing the prompt and LMS.md together:

| Option | How It Works |
|---|---|
| **Paste both** | The lecturer pastes the prompt into the conversation, then pastes LMS.md (or the relevant sections) into the conversation |
| **Paste prompt, attach LMS.md** | The lecturer pastes the prompt into the conversation, and attaches LMS.md as a file |
| **Paste prompt, reference LMS.md** | The lecturer pastes the prompt into the conversation, and tells the AI that LMS.md is the framework being followed |

The first two options are recommended.

#### 7.4.3 What the Prompt Tells the AI About LMS.md

The prompt should tell the AI that LMS.md is the framework being followed. This is important because:

- It tells the AI where to look for the process (Part 2)
- It tells the AI where to look for the output structure (Part 3)
- It tells the AI where to look for the assessment type guidance (Part 4)
- It tells the AI where to look for the institutional configuration (Part 5)

Without this, the AI may improvise, which is exactly what LMS.md is designed to prevent.

---

### 7.5 The Initiation Prompt

This is the core prompt. It is used at the start of every conversation, and it is provided alongside LMS.md.

#### 7.5.1 The Prompt Structure

Every generated prompt has the following structure:

| Section | What It Contains | Where It Comes From |
|---|---|---|
| **Opening** | The role, the task, and the variant-specific opening sentence | The variant selected |
| **Variant Guidance** | A paragraph explaining what the AI should focus on for this assessment type | The variant selected |
| **Safeguard** | The "This is NOT a marking tool" statement | Always included |
| **Framework Reference** | The LMS.md reference, with the specific parts to follow | Always included |
| **Process Outline** | The seven-stage process and the three checkpoints | Always included |
| **Configuration** | The assessment type, format, structure, marking scale, deduction conventions, feedback voice, referencing standard, moderation requirements, output preferences, materials available, and any sample feedback | The form values |
| **Intake Questions** | The questions the AI should ask before proceeding | Always included |
| **Next Steps** | The "What Happens Next" instructions for the lecturer | Always included — but presented **outside** the prompt text block |

#### 7.5.2 The General Prompt

Here is the general prompt, as it is generated by the online form.

```
You are an experienced higher education lecturer, moderator, and assessment specialist.

Your task is to help me generate a Lecturer Marking Guide for an assessment. This guide will help me understand the rubric more deeply, know where to look for evidence, recognise what justifies a deduction, and provide consistent, criterion-specific feedback to students.

This is NOT a marking tool. You are not marking student work. You are helping me prepare to mark consistently.

The framework for this process is LMS.md (Lecturer Marking Specification Framework, Version 4.0). I am providing LMS.md alongside this prompt. Please follow the process defined in LMS.md, including:

- Part 2 — The Generation Process (Intake, Extraction, Inference, Checkpoints, Generation, Validation, Output)
- Part 3 — The Marking Specification Structure (Core Table, Supplemental Page, Extended Guide)
- Part 4 — Assessment Type Guidance (Mode, Format, Structure)
- Part 5 — Institutional Configuration (Marking Scale, Deduction Conventions, Feedback Voice, Referencing, Moderation, Output Preferences)

If you do not have access to LMS.md, please ask me to provide it before proceeding.

Here is how the process works:

1. INTAKE — I will provide assessment materials. These may include an assignment brief, a rubric, a memorandum, past examples, learning outcomes, assessment policies, or moderation guidelines. I may have all of these, some of these, or none of these. I will tell you what I have.

2. CHECKPOINT 1 — INTAKE CONFIRMATION — You will confirm what you have received, what is missing, and what you intend to infer. I will confirm or correct before we proceed.

3. EXTRACTION AND INFERENCE — You will identify the criteria, weightings, assessment type, and other structural elements. You will infer the evidence map, full-mark expectations, deduction triggers, and feedback comments. Where you cannot infer confidently, you will flag it.

4. CHECKPOINT 2 — EVIDENCE GATE — You will present the evidence map, full-mark expectations, deduction triggers, and institutional configuration for my confirmation. I will confirm or correct before you generate the guide.

5. GENERATION — You will produce the Lecturer Marking Guide, including the core table (1-page printable) and the extended guide (full screen version).

6. CHECKPOINT 3 — OUTPUT VALIDATION — You will present the guide for my review. I will confirm or request corrections.

7. OUTPUT — You will export the guide in the format(s) I request (Markdown, Word, Excel, or all).

The following configuration applies to this assessment:

- Assessment type: [TYPE]
- Assessment format: [FORMAT]
- Assessment structure: [STRUCTURE]
- Marking scale: [SCALE]
- Deduction conventions: [CONVENTIONS]
- Feedback voice: [VOICE]
- Referencing standard: [STANDARD]
- Moderation requirements: [MODERATION]
- Output preferences: [OUTPUT]
- Materials available: [MATERIALS]
- Sample feedback: [SAMPLE FEEDBACK]
- Additional preferences: [ADDITIONAL]

Before we begin, please acknowledge that you understand this process and that you will follow LMS.md. Then ask me:

1. What assessment materials do I have? (List what I have, or say "none" if I have nothing.)
2. Are the configuration values I have provided correct? (If not, I will correct them.)
3. Do I have any sample feedback comments I would like you to match? (Paste them, or say "no.")

Once I have answered these questions, proceed to Checkpoint 1 — Intake Confirmation.
```

#### 7.5.3 What the Prompt Does

| Element | Purpose |
|---|---|
| **Role establishment** | Tells the AI it is a lecturer, moderator, and assessment specialist |
| **Task definition** | Tells the AI to generate a Lecturer Marking Guide, not to mark student work |
| **LMS.md reference** | Tells the AI that LMS.md is the framework being followed, and where to find the relevant parts |
| **Dependency check** | Tells the AI to ask for LMS.md if it does not have access |
| **Process outline** | Tells the AI (and the lecturer) the seven-stage process and three checkpoints |
| **Configuration** | Provides the assessment type, format, structure, and preferences inline |
| **Intake questions** | Tells the AI what to ask before proceeding — shortened because the configuration is already provided |
| **Acknowledgment request** | Ensures the AI has understood before proceeding |

---

### 7.6 The Intake Prompt

This prompt is used after the initiation prompt, if the lecturer has materials to provide. It is optional — the initiation prompt already asks the lecturer what they have. But if the lecturer has a lot of material, this prompt helps structure the intake.

```
I have the following assessment materials to provide:

[PASTE OR ATTACH MATERIALS HERE]

Please confirm what you have received, what is missing, and what you intend to infer. Then proceed to Checkpoint 1 — Intake Confirmation.
```

#### 7.6.1 What This Prompt Does

| Element | Purpose |
|---|---|
| **Material declaration** | Tells the AI what is being provided |
| **Material provision** | The lecturer pastes or attaches the materials |
| **Confirmation request** | Asks the AI to confirm receipt and identify gaps |
| **Checkpoint instruction** | Tells the AI to proceed to Checkpoint 1 |

---

### 7.7 Follow-Up Prompts

> **Note on Using These Prompts:** These follow-up prompts are for the lecturer to use when needed. The lecturer does not need to memorise them — they can be copied from this document, or from the website. In the website, the prompts will be presented at the relevant points in the process, so the lecturer knows when to use them. The AI may also suggest the appropriate prompt at the right time — for example, if the AI notices that the lecturer is trying to correct a checkpoint, it may suggest the correction prompt.

#### 7.7.1 No Materials Available

```
I do not have any assessment materials to provide. Please proceed with what you can infer from my answers to your questions, and flag what you cannot infer. I will provide additional information if needed.
```

#### 7.7.2 Partial Materials Available

```
I have some materials but not all. I have: [list what you have]. I do not have: [list what you don't have]. Please proceed with what I have provided, infer what you can, and flag what you cannot infer.
```

#### 7.7.3 Correction at a Checkpoint

```
At Checkpoint [1/2/3], I need to correct the following: [describe the correction]. Please update your understanding and proceed.
```

#### 7.7.4 Requesting Regeneration

```
I would like the Lecturer Marking Guide regenerated with the following changes: [describe the changes]. Please regenerate and present the updated guide for my review.
```

#### 7.7.5 Requesting a Different Output Format

```
Please export the Lecturer Marking Guide in [Markdown/Word/Excel/PDF] format. Include [core table only / core table and extended guide / all sections].
```

#### 7.7.6 Requesting a Feedback Voice Change

```
The feedback voice does not match what I want. Please adjust it to be [more formal / more developmental / more direct / more supportive / etc.]. Here is an example of the voice I want: [paste example].
```

#### 7.7.7 LMS.md Not Available

```
You do not have access to LMS.md. I will provide it now. Please read it before proceeding, and confirm when you have understood the framework.
```

---

### 7.8 Prompt Variants

The initiation prompt can be adapted for different scenarios. The following variants are provided for convenience. Each variant is designed to be selected via the online form or pasted directly.

#### 7.8.1 General Variant

The general variant is the initiation prompt as presented in Section 7.5.2. It does not assume an assessment type, format, or structure — the configuration provides that information.

#### 7.8.2 Theory Assessment Variant

```
You are an experienced higher education lecturer, moderator, and assessment specialist.

Your task is to help me generate a Lecturer Marking Guide for a theory-based assessment. This guide will help me understand the rubric more deeply, know where to look for evidence in written submissions, recognise what justifies a deduction, and provide consistent, criterion-specific feedback to students.

This is a theory-based assessment. Focus on cognitive evidence: arguments, analysis, use of sources, and academic writing. The Lecturer Marking Guide should help the marker evaluate the quality of written responses against the rubric, with particular attention to critical analysis, application of theory, and referencing.

This is NOT a marking tool. You are not marking student work. You are helping me prepare to mark consistently.

The framework for this process is LMS.md (Lecturer Marking Specification Framework, Version 4.0). I am providing LMS.md alongside this prompt. Please follow the process defined in LMS.md, including:

- Part 2 — The Generation Process
- Part 3 — The Marking Specification Structure
- Part 4 — Assessment Type Guidance (Mode: Theory)
- Part 5 — Institutional Configuration

If you do not have access to LMS.md, please ask me to provide it before proceeding.

[The rest of the process and the configuration are the same as the general prompt.]
```

#### 7.8.3 Practical Assessment Variant

```
You are an experienced higher education lecturer, moderator, and assessment specialist.

Your task is to help me generate a Lecturer Marking Guide for a practical assessment. This guide will help me understand the rubric more deeply, know where to look for evidence in submitted work, recognise what justifies a deduction, and provide consistent, criterion-specific feedback to students.

This is a practical assessment. Focus on the practical artefact — whether it works, whether it is fit for purpose, and whether it meets the requirements. The artefact may be code, a system, a design, a poster, a slide deck, a form, a checklist, or any other artefact intended to be used in a practical setting. The Lecturer Marking Guide should help the marker evaluate the artefact consistently against the rubric.

This is NOT a marking tool. You are not marking student work. You are helping me prepare to mark consistently.

The framework for this process is LMS.md (Lecturer Marking Specification Framework, Version 4.0). I am providing LMS.md alongside this prompt. Please follow the process defined in LMS.md, including:

- Part 2 — The Generation Process
- Part 3 — The Marking Specification Structure
- Part 4 — Assessment Type Guidance (Mode: Practical)
- Part 5 — Institutional Configuration

If you do not have access to LMS.md, please ask me to provide it before proceeding.

[The rest of the process and the configuration are the same as the general prompt.]
```

#### 7.8.4 PoE Variant

```
You are an experienced higher education lecturer, moderator, and assessment specialist.

Your task is to help me generate a Lecturer Marking Guide for a Portfolio of Evidence (PoE) assessment. This guide will help me understand the rubric more deeply, know where to look for evidence, recognise what justifies a deduction, and provide consistent, criterion-specific feedback to students.

This is a Portfolio of Evidence (PoE) assessment. The current part builds on the previous part(s). The Lecturer Marking Guide must account for progression, response to previous feedback, and consistency with the storyline. Focus on both the current submission and its relationship to the previous part(s).

This is NOT a marking tool. You are not marking student work. You are helping me prepare to mark consistently.

The framework for this process is LMS.md (Lecturer Marking Specification Framework, Version 4.0). I am providing LMS.md alongside this prompt. Please follow the process defined in LMS.md, including:

- Part 2 — The Generation Process
- Part 3 — The Marking Specification Structure
- Part 4 — Assessment Type Guidance (Structure: Continuous/PoE)
- Part 5 — Institutional Configuration

If you do not have access to LMS.md, please ask me to provide it before proceeding.

[The rest of the process and the configuration are the same as the general prompt.]
```

#### 7.8.5 Exam Variant

```
You are an experienced higher education lecturer, moderator, and assessment specialist.

Your task is to help me generate a Lecturer Marking Guide for a time-constrained exam. This guide will help me understand the rubric more deeply, know where to look for evidence in exam scripts, recognise what justifies a deduction, and provide consistent, criterion-specific feedback to students.

This is a time-constrained exam. Focus on accuracy, completeness, structure, and time management. The Lecturer Marking Guide should help the marker evaluate exam scripts consistently, with particular attention to the quality of answers under time constraints.

This is NOT a marking tool. You are not marking student work. You are helping me prepare to mark consistently.

The framework for this process is LMS.md (Lecturer Marking Specification Framework, Version 4.0). I am providing LMS.md alongside this prompt. Please follow the process defined in LMS.md, including:

- Part 2 — The Generation Process
- Part 3 — The Marking Specification Structure
- Part 4 — Assessment Type Guidance (Format: Exam)
- Part 5 — Institutional Configuration

If you do not have access to LMS.md, please ask me to provide it before proceeding.

[The rest of the process and the configuration are the same as the general prompt.]
```

> **Note on Referencing for Exams:** Where the assessment format is Exam, the referencing standard is optional. If no referencing standard is selected, the configuration will say "Referencing standard: Not applicable (exam)."

#### 7.8.6 Group Work Variant

```
You are an experienced higher education lecturer, moderator, and assessment specialist.

Your task is to help me generate a Lecturer Marking Guide for a group assessment. This guide will help me understand the rubric more deeply, know where to look for evidence of individual and collective contribution, recognise what justifies a deduction, and provide consistent, criterion-specific feedback to students.

This is a group assessment. Focus on both the group's collective output and each student's individual contribution. The Lecturer Marking Guide should help the marker evaluate collaboration, individual accountability, and the quality of the group output.

This is NOT a marking tool. You are not marking student work. You are helping me prepare to mark consistently.

The framework for this process is LMS.md (Lecturer Marking Specification Framework, Version 4.0). I am providing LMS.md alongside this prompt. Please follow the process defined in LMS.md, including:

- Part 2 — The Generation Process
- Part 3 — The Marking Specification Structure
- Part 4 — Assessment Type Guidance (Structure: Group)
- Part 5 — Institutional Configuration

If you do not have access to LMS.md, please ask me to provide it before proceeding.

[The rest of the process and the configuration are the same as the general prompt.]
```

---

### 7.9 The Online Form — Selecting the Prompt Variant

The online form is the recommended way to select the prompt variant and configure preferences. It is available at `jesselsookha.github.io/LMS/form/`.

#### 7.9.1 What the Online Form Does

| Function | How It Works |
|---|---|
| **Select the prompt variant** | The lecturer chooses from the variants (General, Theory, Practical, PoE, Exam, Group) |
| **Configure preferences** | The lecturer selects marking scale, deduction conventions, feedback voice, referencing standard, moderation requirements, output preferences, and materials available |
| **Provide sample feedback** | The lecturer pastes sample feedback comments, if they have them |
| **Generate the prompt** | The form generates the prompt text, with the configuration inline |

#### 7.9.2 What the Online Form Does Not Do

| Function | Why Not |
|---|---|
| **Upload assessment materials** | Materials are provided in the conversation, not through the form |
| **Generate the Lecturer Marking Guide** | The form generates the prompt; the conversation generates the guide |
| **Mark student work** | The form is for preparation, not marking |

#### 7.9.3 How the Online Form Connects to the Conversation

```
┌─────────────────────────────────────────────────────────────┐
│  ONLINE FORM                                                │
│                                                             │
│  1. Select prompt variant                                   │
│  2. Configure preferences                                   │
│  3. Declare materials                                       │
│  4. Provide sample feedback (optional)                      │
│                                                             │
│  → Generates the prompt text                                │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  CONVERSATION                                               │
│                                                             │
│  1. Lecturer pastes the generated prompt                    │
│  2. Lecturer provides LMS.md (paste or attach)              │
│  3. Lecturer provides assessment materials (paste or        │
│     attach)                                                 │
│  4. The conversation begins                                 │
└─────────────────────────────────────────────────────────────┘
```

#### 7.9.4 The "What Happens Next" Section

The online form presents a "What Happens Next" section **outside** the prompt text block. This section is for the lecturer, not the AI. It explains:

1. The AI will acknowledge the process and ask the intake questions.
2. The lecturer will provide assessment materials and answer the intake questions.
3. The AI will present Checkpoint 1 — Intake Confirmation.
4. The AI will extract and infer the marking guidance, then present Checkpoint 2 — Evidence Gate.
5. The AI will generate the Lecturer Marking Guide, then present Checkpoint 3 — Output Validation.
6. The AI will export the guide in the format(s) requested.

The "What Happens Next" section is not part of the prompt — it is not copied into the conversation. It is for the lecturer's reference.

---

# Appendix A — Criterion-Level Marking Template

### A.1 Purpose of This Appendix

This appendix provides the template that LMS.md uses to generate the criterion-level marking guidance for each criterion in the extended guide. It is the foundation of the Lecturer Marking Guide — every criterion in the extended guide is presented using this template.

The template has two variants:

| Variant | When It Is Used |
|---|---|
| **Band-Based Variant** | When the criterion is qualitative and marks are awarded according to performance levels (e.g., excellent, good, satisfactory, limited, insufficient) |
| **Checklist-Based Variant** | When the criterion is functional and marks are allocated to specific elements (e.g., correct declarations: 1 mark; correct loop structure: 2 marks) |

A single criterion may use one or both variants, depending on the nature of the criterion. For example, a criterion on "code quality" may use the band-based variant (quality is qualitative), while a criterion on "functionality" may use the checklist-based variant (each function either works or does not).

---

### A.2 The Band-Based Variant

The band-based variant is used when the criterion is qualitative and the marker is evaluating the quality of a response against performance levels.

#### The 13-Field Template

| Field | Purpose | Example |
|---|---|---|
| **Criterion** | The criterion name | Application of Theory |
| **Weighting** | The marks available for the criterion | 20 marks |
| **Purpose** | Why the criterion exists — what capability, skill, knowledge, or competency is being assessed | To evaluate the student's ability to move beyond describing a theory and demonstrate how the theory explains, supports, or challenges the business scenario being analysed |
| **Evidence Locations** | Where the marker should look | Literature review, analysis section, discussion section, conclusion |
| **Expected Evidence** | What should be present if the criterion has been met | Relevant theories identified; theories accurately explained; theories applied to the scenario; links between theory and evidence; conclusions supported by theory |
| **Full Mark Expectations** | What excellent work looks like | Multiple relevant theories applied; theory accurately explained; theory connected directly to the case; application demonstrates insight; conclusions supported by theoretical evidence |
| **Minor Deduction Triggers** | What justifies a small deduction | Theory applied correctly but discussion lacks depth; limited use of supporting evidence; some connections underdeveloped |
| **Moderate Deduction Triggers** | What justifies a moderate deduction | Theories mainly described rather than applied; weak links between theory and case; superficial discussion; limited critical engagement |
| **Major Deduction Triggers** | What justifies a large deduction | Theory largely incorrect; significant misunderstandings; generic discussion not linked to scenario; evidence unsupported |
| **Zero Mark Conditions** | When 0 is appropriate | No theory referenced; theory entirely irrelevant; no attempt at application |
| **Common Student Errors** | What students typically get wrong | Theory dumping; generic statements; unsupported conclusions; misapplication |
| **Reusable Feedback Comments** | What feedback to provide, organised by performance level | **Strong:** "Management theories were accurately applied and effectively integrated into the discussion, resulting in a well-supported and insightful analysis." **Meets:** "Relevant theories were identified and generally applied correctly to the scenario under investigation." **Minor:** "Theory application is evident; however, stronger connections between theoretical concepts and the case study would improve analytical depth." **Significant:** "The report demonstrates knowledge of theory, but theory is largely described rather than applied to the scenario." **Insufficient:** "Limited evidence of theoretical application was observed." |
| **Moderation Notes** | What moderators should verify | Verify that theories are applied rather than merely defined; verify that conclusions follow from theoretical discussion; marks are not awarded solely for definitions |

#### Guidance on Populating Each Field

| Field | How to Populate |
|---|---|
| **Criterion** | Copy the criterion name from the rubric |
| **Weighting** | Copy the weighting from the rubric |
| **Purpose** | Ask: why does this criterion exist? What capability, skill, knowledge, or competency is being assessed? If the rubric descriptor is vague, infer the purpose from the assessment brief and learning outcomes |
| **Evidence Locations** | Ask: where in the submission would the marker find evidence for this criterion? If the submission format is unclear, flag it for confirmation at Checkpoint 2 |
| **Expected Evidence** | Ask: what should be present if the criterion has been met? This should be observable, not subjective |
| **Full Mark Expectations** | Ask: what does excellent work look like? If a model answer or past example is provided, use it to calibrate. If not, infer from the rubric descriptor and the assessment brief |
| **Minor Deduction Triggers** | Ask: what would justify a small deduction? This should be observable, not subjective. A minor deduction means the criterion is largely met, with small gaps |
| **Moderate Deduction Triggers** | Ask: what would justify a moderate deduction? This should be observable, not subjective. A moderate deduction means the criterion is partially met, with noticeable shortcomings |
| **Major Deduction Triggers** | Ask: what would justify a large deduction? This should be observable, not subjective. A major deduction means the criterion is barely met, with significant shortcomings |
| **Zero Mark Conditions** | Ask: when is 0 appropriate? This should be reserved for cases where the criterion is not met at all |
| **Common Student Errors** | Ask: what do students typically get wrong for this criterion? If past examples are provided, use them to identify common errors. If not, infer from the rubric descriptor and general knowledge of the assessment type |
| **Reusable Feedback Comments** | Write comments for each performance level (strong, meets, minor, significant, insufficient). Comments should be criterion-specific, actionable, and written in the configured feedback voice |
| **Moderation Notes** | Ask: what should moderators verify for this criterion? This should focus on the most likely sources of inconsistency |

---

### A.3 The Checklist-Based Variant

The checklist-based variant is used when the criterion is functional and marks are allocated to specific elements.

#### The Checklist Template

| Field | Purpose | Example |
|---|---|---|
| **Criterion** | The criterion name | Delivery Fee Calculator — Pseudocode |
| **Weighting** | The marks available for the criterion | 8 marks |
| **Purpose** | Why the criterion exists | To evaluate the student's ability to write pseudocode that correctly implements the delivery fee calculation logic |
| **Evidence Locations** | Where the marker should look | Pseudocode answer for Question 2.1(a) |
| **Checklist Items** | The specific elements the marker should check for, with marks allocated to each | Correct declarations (1 mark); Base fee assigned (1 mark); Extra distance correctly calculated (2 marks); Correct block calculation logic (2 marks); Weight surcharge condition (1 mark); Final output correct (1 mark) |
| **Full Mark Expectations** | What a complete answer looks like | All checklist items present and correct |
| **Deduction Triggers** | What justifies a deduction | A checklist item is missing, incorrect, or incomplete. The deduction is the marks allocated to that item |
| **Zero Mark Conditions** | When 0 is appropriate | No pseudocode provided; pseudocode does not address the question |
| **Common Student Errors** | What students typically get wrong | Missing declarations; incorrect block calculation; missing remainder check; incorrect surcharge condition |
| **Reusable Feedback Comments** | What feedback to provide, organised by checklist item | **Correct declarations:** "The pseudocode declares all required variables correctly." **Missing declarations:** "The pseudocode does not declare all required variables. Ensure that distance, weight, and fee variables are declared before use." |
| **Moderation Notes** | What moderators should verify | Verify that partial marks are awarded for partial functionality; verify that the checklist items are applied consistently across scripts |

#### Guidance on Populating Each Field

| Field | How to Populate |
|---|---|
| **Criterion** | Copy the criterion name from the rubric |
| **Weighting** | Copy the weighting from the rubric |
| **Purpose** | Ask: why does this criterion exist? What is the student expected to demonstrate? |
| **Evidence Locations** | Ask: where in the submission would the marker find evidence? For practical assessments, this is usually the answer to a specific question |
| **Checklist Items** | If the rubric or memorandum provides a breakdown of marks (e.g., "Correct declarations: 1 mark"), use it. If not, infer the checklist items from the full-mark expectations. Each item should be observable and independently verifiable |
| **Full Mark Expectations** | Ask: what does a complete answer look like? This should be a summary of what the checklist items collectively require |
| **Deduction Triggers** | Ask: what would justify a deduction? For checklist-based marking, the deduction is the marks allocated to the missing or incorrect item |
| **Zero Mark Conditions** | Ask: when is 0 appropriate? This should be reserved for cases where the criterion is not met at all |
| **Common Student Errors** | Ask: what do students typically get wrong? If past examples are provided, use them. If not, infer from the assessment type |
| **Reusable Feedback Comments** | Write comments for each checklist item — both for when the item is present and correct, and for when it is missing or incorrect |
| **Moderation Notes** | Ask: what should moderators verify? For checklist-based marking, the key risk is inconsistent application of the checklist — some markers may award partial marks, others may not |

---

### A.4 Integrating the Memorandum

Where a memorandum is provided, the Lecturer Marking Guide uses it to populate the template. The memorandum may already contain:

- Performance-level descriptors (band-based)
- Checklist items (checklist-based)
- Model answers
- Mark allocations

#### How to Integrate the Memorandum

| Memorandum Provides | How to Integrate |
|---|---|
| **Performance-level descriptors** | Adopt the descriptors as the deduction triggers. Add the context, evidence locations, and feedback comments that the memorandum does not provide |
| **Checklist items** | Adopt the checklist items as the checklist. Add the full-mark expectations, deduction triggers, and feedback comments that the memorandum does not provide |
| **Model answers** | Use them to calibrate the full-mark expectations and common student errors |
| **Mark allocations** | Use them to populate the weighting and the deduction triggers |

#### What the Lecturer Marking Guide Adds

The Lecturer Marking Guide does not duplicate the memorandum. It complements it by adding:

| Addition | Purpose |
|---|---|
| **Purpose of the criterion** | The memorandum tells the marker what to award marks for; the Lecturer Marking Guide tells the marker why the criterion exists |
| **Evidence locations** | The memorandum tells the marker what to look for; the Lecturer Marking Guide tells the marker where to look |
| **Common student errors** | The memorandum tells the marker what is correct; the Lecturer Marking Guide tells the marker what students typically get wrong |
| **Reusable feedback comments** | The memorandum tells the marker what to award marks for; the Lecturer Marking Guide tells the marker what feedback to provide |
| **Moderation notes** | The memorandum tells the marker what to look for; the Lecturer Marking Guide tells the moderator what to verify |

#### What to Do If the Memorandum Is Protected

If the memorandum is protected (e.g., a password-protected Word document), the lecturer may need to use OCR to extract the text. If this is not possible, the Lecturer Marking Guide is generated from the rubric and other materials alone, using the inference process described in Part 2. The lecturer should flag the missing memorandum at Checkpoint 1, so the system knows to proceed without it.

#### What to Do If the Memorandum Is Partially Available

If the memorandum is partially available (e.g., some criteria have descriptors, others do not), the Lecturer Marking Guide uses what is available and infers what is not. The lecturer should flag the partial availability at Checkpoint 1, so the system knows which criteria to infer.

---

### A.5 Handling Criteria That Are Partially Covered by the Memorandum

Some criteria may be partially covered by the memorandum. For example, the memorandum may provide descriptors for some aspects of the criterion but not others.

#### How to Handle Partial Coverage

| Situation | How to Handle |
|---|---|
| **The memorandum covers the full criterion** | Adopt the memorandum's descriptors; add the context, evidence locations, and feedback comments |
| **The memorandum covers part of the criterion** | Adopt the memorandum's descriptors for the covered part; infer the descriptors for the uncovered part; flag the inferred part for confirmation at Checkpoint 2 |
| **The memorandum does not cover the criterion** | Infer the full criterion from the rubric and assessment brief; flag it for confirmation at Checkpoint 2 |

#### What to Flag at Checkpoint 2

The system should flag:

- Criteria where the memorandum was used
- Criteria where the memorandum was partially used
- Criteria where the memorandum was not used
- Criteria where inference was necessary
- Criteria where the inference is uncertain

This allows the lecturer to confirm or correct the system's understanding before the Lecturer Marking Guide is generated.

---

### A.6 Example — Band-Based Variant

Here is a completed example using the band-based variant, drawn from the Business Management memorandum.

#### Criterion: Application of Theory

| Field | Content |
|---|---|
| **Criterion** | Application of Theory |
| **Weighting** | 20 marks |
| **Purpose** | To evaluate the student's ability to move beyond describing a theory and demonstrate how the theory explains, supports, or challenges the business scenario being analysed |
| **Evidence Locations** | Analysis section, discussion section, conclusion |
| **Expected Evidence** | Relevant theories identified; theories accurately explained; theories applied to the scenario; links between theory and evidence; conclusions supported by theory |
| **Full Mark Expectations** | Multiple relevant theories applied; theory accurately explained; theory connected directly to the case; application demonstrates insight; conclusions supported by theoretical evidence |
| **Minor Deduction Triggers** | Theory applied correctly but discussion lacks depth; limited use of supporting evidence; some connections underdeveloped |
| **Moderate Deduction Triggers** | Theories mainly described rather than applied; weak links between theory and case; superficial discussion; limited critical engagement |
| **Major Deduction Triggers** | Theory largely incorrect; significant misunderstandings; generic discussion not linked to scenario; evidence unsupported |
| **Zero Mark Conditions** | No theory referenced; theory entirely irrelevant; no attempt at application |
| **Common Student Errors** | Theory dumping; generic statements; unsupported conclusions; misapplication |
| **Reusable Feedback Comments** | **Strong:** "Management theories were accurately applied and effectively integrated into the discussion, resulting in a well-supported and insightful analysis." **Meets:** "Relevant theories were identified and generally applied correctly to the scenario under investigation." **Minor:** "Theory application is evident; however, stronger connections between theoretical concepts and the case study would improve analytical depth." **Significant:** "The report demonstrates knowledge of theory, but theory is largely described rather than applied to the scenario." **Insufficient:** "Limited evidence of theoretical application was observed. The discussion relies primarily on description rather than analysis." |
| **Moderation Notes** | Verify that theories are applied rather than merely defined; verify that conclusions follow from theoretical discussion; marks are not awarded solely for definitions |

#### What the Memorandum Provided

The Business Management memorandum provided:

| Memorandum Element | How It Was Used |
|---|---|
| **Theoretical Content (5 marks):** 1-2 marks for incorrect theory; 3-4 marks for relevant theory with minor errors; 5 marks for relevant theory described in detail and correctly described | Adopted as the deduction triggers for the theory component |
| **Application and Analysis (5 marks):** 0-1 marks for no integration; 2-3 marks for some integration but lacking depth; 4-5 marks for integrated whole with insight | Adopted as the deduction triggers for the application component |
| **Model answer:** "Cognitive Resources Theory (CRT) proposes that a leader's effectiveness depends on..." | Used to calibrate the full-mark expectations and common student errors |

#### What the Lecturer Marking Guide Added

| Addition | What It Added |
|---|---|
| **Purpose** | Explained why the criterion exists — to evaluate application, not just description |
| **Evidence Locations** | Told the marker where to look — analysis, discussion, conclusion |
| **Common Student Errors** | Identified what students typically get wrong — theory dumping, generic statements, unsupported conclusions |
| **Reusable Feedback Comments** | Provided comments for each performance level, written in the configured feedback voice |
| **Moderation Notes** | Told the moderator what to verify — that theory is applied, not just defined |

---

### A.7 Example — Checklist-Based Variant

Here is a completed example using the checklist-based variant, drawn from the Programming Logic and Design memorandum.

#### Criterion: Delivery Fee Calculator — Pseudocode

| Field | Content |
|---|---|
| **Criterion** | Delivery Fee Calculator — Pseudocode |
| **Weighting** | 8 marks |
| **Purpose** | To evaluate the student's ability to write pseudocode that correctly implements the delivery fee calculation logic |
| **Evidence Locations** | Pseudocode answer for Question 2.1(a) |
| **Checklist Items** | Correct declarations (1 mark); Base fee assigned (1 mark); Extra distance correctly calculated (2 marks); Correct block calculation logic (2 marks); Weight surcharge condition (1 mark); Final output correct (1 mark) |
| **Full Mark Expectations** | All checklist items present and correct |
| **Deduction Triggers** | A checklist item is missing, incorrect, or incomplete. The deduction is the marks allocated to that item |
| **Zero Mark Conditions** | No pseudocode provided; pseudocode does not address the question |
| **Common Student Errors** | Missing declarations; incorrect block calculation; missing remainder check; incorrect surcharge condition |
| **Reusable Feedback Comments** | **Correct declarations:** "The pseudocode declares all required variables correctly." **Missing declarations:** "The pseudocode does not declare all required variables. Ensure that distance, weight, and fee variables are declared before use." **Correct block calculation:** "The block calculation correctly handles the extra distance beyond 20km." **Incorrect block calculation:** "The block calculation does not correctly handle the extra distance beyond 20km. Remember that any remainder beyond a full 10km block still requires an additional R10 charge." **Correct surcharge:** "The weight surcharge is correctly applied." **Missing surcharge:** "The weight surcharge is not applied. Remember that packages over 5kg require a flat R20 surcharge." **Correct output:** "The final output correctly displays the total delivery fee." **Missing output:** "The final output does not display the total delivery fee. Ensure that the calculated fee is output to the user." |
| **Moderation Notes** | Verify that partial marks are awarded for partial functionality; verify that the checklist items are applied consistently across scripts |

#### What the Memorandum Provided

The Programming Logic and Design memorandum provided:

| Memorandum Element | How It Was Used |
|---|---|
| **Criteria table:** Correct declarations (1); Base fee assigned (1); Extra distance correctly calculated (2); Correct block calculation logic (2); Weight surcharge condition (1); Final output correct (1) | Adopted as the checklist items |
| **Model answer:** Pseudocode for the delivery fee calculator | Used to calibrate the full-mark expectations and common student errors |

#### What the Lecturer Marking Guide Added

| Addition | What It Added |
|---|---|
| **Purpose** | Explained why the criterion exists — to evaluate the ability to implement the delivery fee logic |
| **Full Mark Expectations** | Summarised what a complete answer looks like — all checklist items present and correct |
| **Deduction Triggers** | Explained how deductions work — the deduction is the marks allocated to the missing or incorrect item |
| **Common Student Errors** | Identified what students typically get wrong — missing declarations, incorrect block calculation, missing remainder check, incorrect surcharge condition |
| **Reusable Feedback Comments** | Provided comments for each checklist item — both for when the item is present and correct, and for when it is missing or incorrect |
| **Moderation Notes** | Told the moderator what to verify — that partial marks are awarded consistently |

---

# Appendix B — Theory Rubric Performance Level Table

### B.1 Purpose of This Appendix

This appendix provides performance-level tables for theory-based criteria. These tables show what each level of performance looks like in practice, so that lecturers, moderators, and external examiners can calibrate their judgments and apply the rubric consistently.

The tables are designed to be used alongside:

- The **rubric** — which defines the criteria and weightings
- The **memorandum** — which provides model answers and mark allocations (where available)
- The **Lecturer Marking Guide** — which provides the full criterion-level marking guidance

They do not replace any of these documents. They **supplement** them by making the performance levels explicit and observable.

---

### B.2 How to Use These Tables

Each table in this appendix follows the same structure:

| Column | Purpose |
|---|---|
| **Performance Level** | The level of quality — Excellent, Good, Satisfactory, Limited, Insufficient |
| **Indicators** | The observable features of the submission at this level |
| **Typical Characteristics** | What the submission typically looks like at this level |
| **Feedback Example** | An example of the feedback that might be provided at this level |

The tables are used in three ways:

| Use | How |
|---|---|
| **Calibration** | Before marking, read the tables to calibrate your understanding of each performance level |
| **Marking** | During marking, compare the submission against the indicators to determine which level applies |
| **Moderation** | During moderation, use the tables to verify that similar-quality submissions have been marked similarly |

The tables use a **five-level scale**:

| Level | Description |
|---|---|
| **Excellent** | Meets or exceeds full-mark expectations |
| **Good** | Meets the criterion with minor shortcomings |
| **Satisfactory** | Meets the criterion at a basic level, with noticeable shortcomings |
| **Limited** | Partially meets the criterion, with significant shortcomings |
| **Insufficient** | Does not meet the criterion, or provides no meaningful evidence |

This scale aligns with the **Deduction Bands** (see Part 3, Section 3.5) and the **Performance Levels** used in the Feedback Bank (see Appendix D).

---

### B.3 Theory Criteria Covered

This appendix covers the following theory criteria:

| Section | Criterion | Common In |
|---|---|---|
| **B.4** | Content Accuracy | Essays, reports, tests, exams |
| **B.5** | Application of Theory | Essays, reports, case studies |
| **B.6** | Critical Analysis | Essays, reports, case studies |
| **B.7** | Research and Evidence | Essays, reports, research assignments |
| **B.8** | Argument Quality | Essays, reports, exams |
| **B.9** | Academic Writing | Essays, reports, dissertations |
| **B.10** | Referencing | Essays, reports, research assignments |

Each criterion is presented with a performance-level table and a note on how to use it with a memorandum.

---

### B.4 Content Accuracy

**What It Assesses:** The accuracy and completeness of the content in the student's response — whether the facts, concepts, and theories are correct and appropriately covered.

**Common In:** Essays, reports, tests, exams.

#### Performance-Level Table

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | Content is accurate, comprehensive, and relevant. All key concepts are covered correctly. No factual errors. | The response demonstrates a thorough understanding of the topic. Key concepts are explained accurately and in appropriate depth. Relevant details are included without unnecessary padding. | "The content is accurate, comprehensive, and well-selected. Key concepts are explained correctly and in appropriate depth." |
| **Good** | Content is mostly accurate and relevant. Key concepts are covered, with minor omissions or errors. | The response demonstrates a good understanding of the topic. Most key concepts are explained correctly, but some details are missing or slightly inaccurate. | "The content is generally accurate and relevant. Some key concepts could be covered in more depth, and a few minor inaccuracies were noted." |
| **Satisfactory** | Content is partially accurate and relevant. Some key concepts are covered, but there are noticeable omissions or errors. | The response demonstrates a basic understanding of the topic. Some key concepts are explained correctly, but others are missing, incomplete, or inaccurate. | "The content covers some key concepts but has noticeable omissions and inaccuracies. Greater accuracy and completeness are required." |
| **Limited** | Content is largely inaccurate or irrelevant. Few key concepts are covered correctly. | The response demonstrates limited understanding of the topic. Key concepts are missing, incomplete, or misunderstood. Factual errors are frequent. | "The content is largely inaccurate or incomplete. Key concepts are missing or misunderstood, and factual errors are frequent." |
| **Insufficient** | Content is missing, irrelevant, or entirely inaccurate. No meaningful coverage of key concepts. | The response does not address the topic, or addresses it in a way that demonstrates no understanding. | "No meaningful content was provided. The response does not address the topic or demonstrates no understanding of key concepts." |

#### Using This Table With a Memorandum

Where a memorandum provides model answers, use the model answer to calibrate the **Excellent** level. The model answer shows what a full-mark response looks like. The other levels are then defined in relation to the model answer.

Where a memorandum provides mark allocations (e.g., "5 marks for correct definition; 3 marks for correct example"), use the mark allocations to determine which level the submission falls into. For example, if the student provides the correct definition but no example, they may fall into the **Good** or **Satisfactory** level, depending on how much of the content is missing.

---

### B.5 Application of Theory

**What It Assesses:** The student's ability to move beyond describing a theory and demonstrate how the theory explains, supports, or challenges the scenario being analysed.

**Common In:** Essays, reports, case studies.

#### Performance-Level Table

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | Multiple relevant theories are applied accurately and insightfully. Theory is connected directly to the scenario. Conclusions are supported by theoretical evidence. | The response demonstrates a deep understanding of theory and its application. Theories are not just described but used to explain, support, or challenge specific aspects of the scenario. The application demonstrates insight and critical thinking. | "Management theories were accurately applied and effectively integrated into the discussion, resulting in a well-supported and insightful analysis." |
| **Good** | Relevant theories are applied correctly, with some depth. Theory is connected to the scenario, though some connections could be stronger. Conclusions are generally supported. | The response demonstrates a good understanding of theory and its application. Theories are applied to the scenario, but some connections are underdeveloped or lack depth. | "Relevant theories were identified and generally applied correctly to the scenario under investigation." |
| **Satisfactory** | Theories are identified and discussed, but application to the scenario is limited or superficial. Connections between theory and scenario are weak. | The response demonstrates a basic understanding of theory but struggles to apply it. Theories are described accurately but not effectively used to analyse the scenario. | "Theory application is evident; however, stronger connections between theoretical concepts and the case study would improve analytical depth." |
| **Limited** | Theories are described but not applied. The response relies on description rather than analysis. Connections between theory and scenario are absent or irrelevant. | The response demonstrates knowledge of theory but does not use it to analyse the scenario. Theory is "dumped" without application. | "The report demonstrates knowledge of theory, but theory is largely described rather than applied to the scenario." |
| **Insufficient** | No theory is referenced, or theory is entirely irrelevant or misapplied. No attempt at application. | The response does not demonstrate any understanding of relevant theory, or applies theory incorrectly. | "Limited evidence of theoretical application was observed. The discussion relies primarily on description rather than analysis." |

#### Using This Table With a Memorandum

Where a memorandum separates **Theoretical Content** from **Application and Analysis** (as in the Business Management memorandum), use the **Application and Analysis** descriptors to calibrate this table. The memorandum's descriptors for application and analysis map directly onto the performance levels in this table.

Where the memorandum provides a model answer that demonstrates application, use it to calibrate the **Excellent** level. The model answer shows what insightful application looks like.

---

### B.6 Critical Analysis

**What It Assesses:** The student's ability to evaluate, compare, and challenge ideas — rather than simply describe them. Critical analysis involves identifying assumptions, evaluating evidence, considering multiple perspectives, and drawing justified conclusions.

**Common In:** Essays, reports, case studies.

#### Performance-Level Table

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | Multiple perspectives are evaluated. Assumptions are challenged. Evidence is critically assessed. Conclusions are justified and nuanced. | The response demonstrates advanced critical thinking. It goes beyond description to evaluate, compare, and challenge. It considers alternative viewpoints and draws conclusions that are supported by evidence. | "Excellent analytical depth. Multiple perspectives are evaluated and supported through evidence-based discussion." |
| **Good** | Analysis is present throughout most sections. Some evaluation of evidence and viewpoints. Conclusions are generally supported. | The response demonstrates strong analysis, with some evaluation of evidence and viewpoints. There are minor limitations — for example, some perspectives are not fully explored, or some conclusions are not fully justified. | "Strong analysis demonstrated. Greater engagement with alternative perspectives would strengthen the discussion further." |
| **Satisfactory** | Analysis is evident but limited. The response goes beyond description in places but relies heavily on explanation rather than evaluation. | The response demonstrates basic analysis, but it is inconsistent. Some sections are analytical; others are descriptive. Evaluation of evidence is limited. | "Analysis is evident but remains somewhat descriptive. Greater critical engagement is required." |
| **Limited** | Minimal critical thinking. Frequent summarisation and description. Limited examination of relationships, causes, or implications. | The response is largely descriptive. It summarises content but does not evaluate it. There is little attempt to analyse relationships, causes, or implications. | "The discussion demonstrates understanding of content but offers limited analytical evaluation." |
| **Insufficient** | No meaningful analysis. Primarily descriptive content. No attempt to evaluate evidence or construct arguments. | The response is entirely descriptive or irrelevant. It does not attempt to analyse, evaluate, or argue. | "Critical analysis is largely absent. The submission relies primarily on descriptive reporting." |

#### Using This Table With a Memorandum

Where a memorandum provides descriptors for critical analysis, use them to calibrate this table. If the memorandum does not provide descriptors for critical analysis, use the table as a standalone guide.

Where the memorandum provides a model answer that demonstrates critical analysis, use it to calibrate the **Excellent** level. The model answer shows what critical engagement looks like in practice.

---

### B.7 Research and Evidence

**What It Assesses:** The student's ability to source, evaluate, and integrate credible evidence to support their arguments.

**Common In:** Essays, reports, research assignments.

#### Performance-Level Table

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | Credible, relevant, and recent sources are integrated throughout. Sources are critically evaluated, not just cited. Evidence is used to support arguments effectively. | The response demonstrates advanced research skills. Sources are well-chosen, credible, and relevant. They are integrated into the argument, not just listed. The student evaluates the quality of the sources and uses them to support their conclusions. | "Sources are credible, relevant, and effectively integrated to support the argument. The student demonstrates strong research skills." |
| **Good** | Sources are credible and relevant. Most are integrated effectively, though some could be used more critically. | The response demonstrates good research skills. Sources are credible and relevant, and most are integrated into the argument. Some sources could be used more critically, or some arguments could be better supported. | "Sources are generally credible and relevant. Greater critical evaluation of sources would strengthen the argument." |
| **Satisfactory** | Sources are present but may be limited in number, relevance, or credibility. Integration is inconsistent. | The response demonstrates basic research skills. Sources are present, but they may be limited in number, not entirely relevant, or not fully integrated into the argument. | "Sources are present but greater use of recent, credible academic sources would strengthen the report." |
| **Limited** | Few sources are used, or sources are weak, outdated, or irrelevant. Evidence is not integrated into the argument. | The response demonstrates limited research skills. Sources are few, weak, or irrelevant. Evidence is not used to support the argument. | "Sources are limited and not effectively integrated. Greater use of credible academic sources is required." |
| **Insufficient** | No sources are used, or sources are entirely irrelevant. No evidence is provided to support the argument. | The response does not demonstrate any research. Claims are unsupported. | "No meaningful evidence was provided to support the argument. Research is absent." |

#### Using This Table With a Memorandum

Where a memorandum provides guidance on sources (e.g., "at least 5 academic sources required"), use it to calibrate the **Satisfactory** level. The memorandum's requirements define the minimum standard.

Where the memorandum provides a model answer with strong sourcing, use it to calibrate the **Excellent** level. The model answer shows what effective sourcing looks like.

---

### B.8 Argument Quality

**What It Assesses:** The student's ability to construct a clear, coherent, and supported argument.

**Common In:** Essays, reports, exams.

#### Performance-Level Table

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | A clear argument is stated and developed throughout. Claims are supported by evidence. The conclusion follows logically from the argument. | The response demonstrates advanced argumentation skills. The argument is clear from the outset and is developed consistently. Each claim is supported by evidence. The conclusion is a logical culmination of the argument. | "The essay presents a clear, well-supported argument with critical analysis of multiple perspectives." |
| **Good** | An argument is present and generally developed. Most claims are supported. The conclusion generally follows from the argument. | The response demonstrates good argumentation skills. The argument is clear, though some parts could be more fully developed. Most claims are supported by evidence. The conclusion is generally logical. | "The essay presents an argument that is generally supported by evidence and analysis." |
| **Satisfactory** | An argument is present but underdeveloped. Some claims are supported, but others are not. The conclusion may not fully follow from the argument. | The response demonstrates basic argumentation skills. The argument is present but weak or inconsistent. Some claims are supported; others are not. The conclusion may be disconnected from the argument. | "The essay presents an argument but could be strengthened with clearer structure and more critical analysis." |
| **Limited** | The argument is weak or unclear. Claims are largely unsupported. The conclusion does not follow from the argument. | The response demonstrates limited argumentation skills. The argument is unclear or inconsistent. Claims are unsupported. The conclusion is unrelated to the argument. | "The essay is largely descriptive and lacks a clear, supported argument." |
| **Insufficient** | No clear argument. Claims are unsupported. No conclusion, or a conclusion that is unrelated to the topic. | The response does not present an argument. It may be purely descriptive or irrelevant. | "No meaningful argument or critical analysis was demonstrated." |

#### Using This Table With a Memorandum

Where a memorandum provides descriptors for argument quality, use them to calibrate this table. If the memorandum provides a model answer, use it to calibrate the **Excellent** level.

---

### B.9 Academic Writing

**What It Assesses:** The student's ability to write clearly, structure their work logically, and use appropriate academic language.

**Common In:** Essays, reports, dissertations.

#### Performance-Level Table

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | Writing is clear, structured, and professional. Academic language is used appropriately. The work is well-organised and easy to follow. | The response demonstrates advanced academic writing skills. The writing is clear and concise. The structure is logical and easy to follow. Academic language is used appropriately throughout. | "The report is well-written, clearly structured, and uses appropriate academic language throughout." |
| **Good** | Writing is generally clear and structured. Academic language is mostly appropriate. Minor issues with clarity or structure. | The response demonstrates good academic writing skills. The writing is generally clear, with minor issues. The structure is generally logical, with some minor organisational issues. | "The report is generally well-written but could benefit from clearer structure and more formal academic language." |
| **Satisfactory** | Writing is understandable but could be clearer. Structure is present but inconsistent. Academic language is sometimes inappropriate. | The response demonstrates basic academic writing skills. The writing is understandable but could be clearer. The structure is present but inconsistent. Academic language is sometimes informal or inappropriate. | "The writing is understandable but could be clearer and more formally structured." |
| **Limited** | Writing is unclear or poorly structured. Academic language is largely inappropriate. | The response demonstrates limited academic writing skills. The writing is unclear or poorly organised. Academic language is largely absent or inappropriate. | "The writing is unclear and poorly structured. Greater attention to clarity, structure, and academic language is required." |
| **Insufficient** | Writing is incoherent or absent. No meaningful structure or academic language. | The response does not demonstrate academic writing skills. The writing is incoherent or absent. | "The writing is incoherent and does not demonstrate academic writing skills." |

#### Using This Table With a Memorandum

Where a memorandum provides descriptors for academic writing, use them to calibrate this table. If the memorandum does not provide descriptors, use the table as a standalone guide.

---

### B.10 Referencing

**What It Assesses:** The student's ability to cite sources correctly and consistently, using the required referencing style.

**Common In:** Essays, reports, research assignments.

#### Performance-Level Table

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | All sources are cited correctly and consistently. In-text citations and reference list match. Referencing style is applied accurately throughout. | The response demonstrates advanced referencing skills. All sources are cited. In-text citations and the reference list match perfectly. The referencing style is applied accurately and consistently. | "Referencing is comprehensive, accurate, and consistently applied throughout." |
| **Good** | Most sources are cited correctly. Minor inconsistencies in formatting or citation. | The response demonstrates good referencing skills. Most sources are cited correctly. There are minor inconsistencies in formatting or citation, but they do not undermine the overall quality. | "Referencing has been included but improvements in completeness and formatting are required." |
| **Satisfactory** | Some sources are cited, but there are noticeable inconsistencies or omissions. Referencing style is partially applied. | The response demonstrates basic referencing skills. Some sources are cited, but there are noticeable inconsistencies or omissions. The referencing style is partially applied. | "Referencing is present but incomplete and inconsistent. Greater attention to formatting and completeness is required." |
| **Limited** | Few sources are cited. Referencing style is largely absent or incorrect. | The response demonstrates limited referencing skills. Few sources are cited. The referencing style is largely absent or incorrectly applied. | "Referencing is largely absent or incorrectly applied. All sources must be cited using the required style." |
| **Insufficient** | No sources are cited. No reference list. | The response does not demonstrate referencing skills. No sources are cited. | "No referencing was provided. All sources must be cited using the required style." |

#### Using This Table With a Memorandum

Where a memorandum provides guidance on referencing (e.g., "Harvard referencing required"), use it to calibrate this table. The memorandum's requirements define the standard.

---

# Appendix C — Practical Rubric Performance Level Table

### C.1 Purpose of This Appendix

This appendix provides performance-level tables for practical-based criteria. These tables show what each level of performance looks like in practice, so that lecturers, moderators, and external examiners can calibrate their judgments and apply the rubric consistently.

Practical assessments differ from theory assessments in an important way: **the evidence is often observable and verifiable.** A function either works or it does not. A poster either communicates its message or it does not. A database query either returns the correct result or it does not. This makes practical marking potentially more objective than theory marking — but only if the marker knows what to look for and how to evaluate what they find.

**Practical assessments cover two types:**

| Type | What It Covers | Examples |
|---|---|---|
| **Code-based practical** | The development of code, systems, or digital artefacts | Website, database, program, app, script |
| **Artefact-based practical** | The development of a non-code artefact intended to be used | Poster, slide deck, Gantt chart, form, checklist, design, model, prototype |

The tables in this appendix cover both types. Where the guidance differs between the two types, the difference is noted.

The tables are designed to be used alongside:

- The **rubric** — which defines the criteria and weightings
- The **memorandum** — which provides model answers and mark allocations (where available)
- The **Lecturer Marking Guide** — which provides the full criterion-level marking guidance

They do not replace any of these documents. They **supplement** them by making the performance levels explicit and observable.

---

### C.2 How to Use These Tables

Each table in this appendix follows the same structure:

| Column | Purpose |
|---|---|
| **Performance Level** | The level of quality — Excellent, Good, Satisfactory, Limited, Insufficient |
| **Indicators** | The observable features of the submission at this level |
| **Typical Characteristics** | What the submission typically looks like at this level |
| **Feedback Example** | An example of the feedback that might be provided at this level |

The tables are used in three ways:

| Use | How |
|---|---|
| **Calibration** | Before marking, read the tables to calibrate your understanding of each performance level |
| **Marking** | During marking, compare the submission against the indicators to determine which level applies |
| **Moderation** | During moderation, use the tables to verify that similar-quality submissions have been marked similarly |

The tables use a **five-level scale**:

| Level | Description |
|---|---|
| **Excellent** | Meets or exceeds full-mark expectations |
| **Good** | Meets the criterion with minor shortcomings |
| **Satisfactory** | Meets the criterion at a basic level, with noticeable shortcomings |
| **Limited** | Partially meets the criterion, with significant shortcomings |
| **Insufficient** | Does not meet the criterion, or provides no meaningful evidence |

This scale aligns with the **Deduction Bands** (see Part 3, Section 3.5) and the **Performance Levels** used in the Feedback Bank (see Appendix D).

### C.2.1 The Hybrid Approach — Band-Based and Checklist-Based

Practical criteria fall into two broad categories:

| Category | Nature | Marking Approach |
|---|---|---|
| **Qualitative criteria** | The quality of the work is evaluated holistically — e.g., code quality, design quality, user experience, presentation quality | **Band-based** — the marker selects the performance level that best describes the submission |
| **Functional criteria** | Specific elements either work or do not — e.g., functionality, validation, deployment, fit for purpose | **Checklist-based** — the marker checks for the presence or absence of specific elements |

Some criteria combine both approaches. For example, a criterion on "JavaScript Functionality" may have checklist items for specific functions (does the function work?) and a band-based component for code quality (is the code readable and well-organised?).

**The two types of practical assessment:**

| Type | What Is Assessed | Typical Criteria |
|---|---|---|
| **Code-based practical** | Functionality, technical implementation, code quality, testing, documentation, user experience, deployment | Functionality, Technical Implementation, Code Quality, Testing and Documentation |
| **Artefact-based practical** | Fitness for purpose, artefact quality, presentation quality, audience experience, supporting materials, development process | Artefact Quality, Fitness for Purpose, Presentation Quality, Supporting Materials |

This appendix provides:

- **Band-based tables** for qualitative criteria (Sections C.4–C.7, C.11)
- **Checklist-based guidance** for functional criteria (Section C.8)
- **Hybrid tables** for criteria that combine both (Section C.9)

---

### C.3 Practical Criteria Covered

This appendix covers the following practical criteria:

| Section | Criterion | Approach | Common In |
|---|---|---|---|
| **C.4** | Functionality (code-based) / Fitness for Purpose (artefact-based) | Band-based + Checklist | Code, websites, databases, systems, posters, slide decks, forms |
| **C.5** | Technical Implementation (code-based) / Artefact Quality (artefact-based) | Band-based | Code, websites, databases, systems, posters, slide decks, forms |
| **C.6** | Code Quality (code-based) / Presentation Quality (artefact-based) | Band-based | Code, pseudocode, scripts, posters, slide decks |
| **C.7** | Testing and Documentation (code-based) / Supporting Materials (artefact-based) | Band-based + Checklist | Code, websites, systems, posters, slide decks, forms |
| **C.8** | Checklist-Based Criteria | Checklist | Pseudocode, code, functional requirements |
| **C.9** | Hybrid Criteria | Band-based + Checklist | Criteria that combine quality and function |
| **C.10** | Artefact Quality | Band-based | Posters, slide decks, forms, checklists, designs |

---

### C.4 Functionality (Code-Based) / Fitness for Purpose (Artefact-Based)

**What It Assesses:** Whether the submitted work performs the required functions correctly and completely (code-based), or whether the artefact is fit for its intended purpose (artefact-based).

**Common In:** Code, websites, databases, systems (code-based); posters, slide decks, forms, checklists, designs (artefact-based).

#### Band-Based Table — Functionality (Code-Based)

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | All required functions work correctly and completely. Edge cases are handled. No errors. | The submission performs all required functions without error. Edge cases are handled appropriately. The functionality is reliable and complete. | "All required functionality is implemented and works correctly, including edge cases." |
| **Good** | Most required functions work correctly. Minor issues with edge cases or completeness. | The submission performs most required functions correctly. There are minor issues — for example, one function is incomplete, or an edge case is not handled. The functionality is generally reliable. | "Functionality is generally correct, with minor issues in edge cases or completeness." |
| **Satisfactory** | Some required functions work correctly. Noticeable issues with completeness or correctness. | The submission performs some required functions correctly, but others are incomplete or incorrect. The functionality is present but unreliable. | "Some functionality works, but several functions are incomplete or incorrect." |
| **Limited** | Few required functions work correctly. Significant issues with completeness or correctness. | The submission performs few required functions correctly. Most functions are incomplete, incorrect, or missing. The functionality is unreliable. | "Limited functionality is present; most required functions are incomplete or incorrect." |
| **Insufficient** | No required functions work correctly. No meaningful functionality. | The submission does not perform any required functions. | "No meaningful functionality was demonstrated." |

#### Band-Based Table — Fitness for Purpose (Artefact-Based)

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | The artefact is fit for its intended purpose. It meets the brief and the audience's needs. | The artefact is clearly fit for purpose. It meets the brief, addresses the audience's needs, and would be usable in the intended setting. | "The artefact is fit for its intended purpose and meets the brief." |
| **Good** | The artefact is mostly fit for purpose. Minor issues with the brief or the audience's needs. | The artefact is generally fit for purpose. It meets most of the brief and addresses the audience's needs, with minor issues. | "The artefact is generally fit for purpose, with minor issues in meeting the brief or addressing the audience's needs." |
| **Satisfactory** | The artefact is partially fit for purpose. Noticeable issues with the brief or the audience's needs. | The artefact is partially fit for purpose. It meets some of the brief, but significant issues remain in addressing the audience's needs. | "The artefact is partially fit for purpose but has noticeable issues in meeting the brief." |
| **Limited** | The artefact is largely unfit for purpose. Significant issues with the brief or the audience's needs. | The artefact is largely unfit for purpose. It does not meet the brief or the audience's needs in meaningful ways. | "The artefact is largely unfit for purpose and does not meet the brief." |
| **Insufficient** | The artefact is not fit for purpose. No meaningful artefact. | The artefact is not fit for purpose, or no artefact was provided. | "No meaningful artefact was provided, or the artefact is not fit for purpose." |

#### Checklist-Based Guidance

For criteria that are checklist-based, the marker checks for the presence or absence of specific elements. Each element is either present and working, or it is not.

**Code-based checklist:**

| Checklist Item | Marks | What to Check |
|---|---|---|
| Function 1 works | [mark] | The function is present, is called correctly, and returns the expected result |
| Function 2 works | [mark] | The function is present, is called correctly, and returns the expected result |
| Edge case handled | [mark] | The function handles the edge case correctly |
| No errors in console | [mark] | No errors appear in the browser console or terminal |

**Artefact-based checklist:**

| Checklist Item | Marks | What to Check |
|---|---|---|
| Artefact meets the brief | [mark] | The artefact addresses all the requirements in the brief |
| Artefact is usable | [mark] | The artefact can be used by its intended audience |
| Artefact is complete | [mark] | The artefact is not missing any required elements |
| Artefact is appropriate | [mark] | The artefact is appropriate for the audience and setting |

#### Using This Table With a Memorandum

Where a memorandum provides a checklist of functions (e.g., "Function 1: 2 marks; Function 2: 2 marks"), use the checklist to determine the marks for each function. Where the memorandum provides a model answer, use it to calibrate the **Excellent** level.

Where the memorandum provides a checklist of artefact requirements (e.g., "Clear message: 3 marks; Appropriate imagery: 3 marks"), use the checklist to determine the marks for each element.

---

### C.5 Technical Implementation

**What It Assesses:** Whether the technical approach is sound, appropriate, and correctly applied.

**Common In:** Code, websites, databases, systems.

#### Band-Based Table

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | The technical approach is sound, appropriate, and correctly applied. The implementation demonstrates understanding of the underlying principles. | The submission uses the right techniques for the problem. The implementation is correct and demonstrates a deep understanding of the technology. There are no technical errors. | "The technical implementation is sound, appropriate, and correctly applied." |
| **Good** | The technical approach is generally sound and appropriate. Minor technical errors or inefficiencies. | The submission uses appropriate techniques for the problem. The implementation is generally correct, with minor errors or inefficiencies. | "The technical implementation is generally sound, with minor errors or inefficiencies." |
| **Satisfactory** | The technical approach is partially sound. Noticeable technical errors or inappropriate techniques. | The submission uses some appropriate techniques, but others are inappropriate or incorrectly applied. There are noticeable technical errors. | "The technical implementation is partially sound but contains noticeable errors or inappropriate techniques." |
| **Limited** | The technical approach is largely unsound. Significant technical errors or inappropriate techniques. | The submission uses inappropriate techniques or applies them incorrectly. There are significant technical errors. | "The technical implementation is largely unsound, with significant errors or inappropriate techniques." |
| **Insufficient** | No meaningful technical implementation. | The submission does not demonstrate any technical implementation. | "No meaningful technical implementation was demonstrated." |

#### Using This Table With a Memorandum

Where a memorandum provides a model answer that demonstrates sound technical implementation, use it to calibrate the **Excellent** level. Where the memorandum provides descriptors for technical implementation, use them to calibrate the table.

---

### C.6 Code Quality

**What It Assesses:** Whether the code is readable, organised, commented, and maintainable.

**Common In:** Code, pseudocode, scripts.

#### Band-Based Table

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | Code is readable, well-organised, and appropriately commented. Naming conventions are consistent. The code is easy to maintain and extend. | The submission demonstrates excellent code quality. Variables and functions are named meaningfully. The code is logically organised. Comments explain the purpose of complex sections. The code is easy to read and maintain. | "The code is readable, well-organised, and appropriately commented." |
| **Good** | Code is generally readable and organised. Some comments are present. Minor issues with naming or organisation. | The submission demonstrates good code quality. The code is generally readable and organised, with minor issues — for example, some variables are not named meaningfully, or some sections lack comments. | "The code is generally readable and organised, with minor improvements needed in naming or commenting." |
| **Satisfactory** | Code is functional but could be more readable or organised. Comments are limited. | The submission demonstrates basic code quality. The code works, but it could be more readable or organised. Comments are limited or inconsistent. | "The code is functional but could be better organised and commented." |
| **Limited** | Code is difficult to read or understand. Poor organisation. Few or no comments. | The submission demonstrates limited code quality. The code is difficult to read or understand. It is poorly organised. Comments are absent or unhelpful. | "The code is difficult to read and poorly organised. Greater attention to readability and commenting is required." |
| **Insufficient** | Code is unreadable or absent. | The submission does not demonstrate code quality. The code is unreadable or absent. | "No meaningful code quality was demonstrated." |

#### Using This Table With a Memorandum

Where a memorandum provides descriptors for code quality, use them to calibrate the table. Where the memorandum provides a model answer, use it to calibrate the **Excellent** level.

Where the memorandum provides a checklist for code quality (e.g., "meaningful variable names: 1 mark; comments: 1 mark"), use the checklist to allocate marks for each element.

---

### C.7 Testing and Documentation

**What It Assesses:** Whether the student has tested their work and documented it appropriately.

**Common In:** Code, websites, systems.

#### Band-Based Table

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | Testing is thorough and documented. Documentation is comprehensive and accurate. | The submission demonstrates excellent testing and documentation. All features are tested. Test evidence is documented. The documentation is comprehensive, accurate, and easy to follow. | "Testing is thorough and well-documented. The documentation is comprehensive and accurate." |
| **Good** | Testing is present and mostly thorough. Documentation is present and mostly accurate. Minor gaps. | The submission demonstrates good testing and documentation. Most features are tested. The documentation is present and mostly accurate, with minor gaps. | "Testing and documentation are present, with minor gaps in coverage or accuracy." |
| **Satisfactory** | Testing is limited. Documentation is present but incomplete or inaccurate. | The submission demonstrates basic testing and documentation. Some features are tested. The documentation is present but incomplete or inaccurate. | "Testing is limited, and documentation is incomplete. Greater attention to testing and documentation is required." |
| **Limited** | Testing is minimal or absent. Documentation is minimal or absent. | The submission demonstrates limited testing and documentation. Few features are tested. The documentation is minimal or absent. | "Testing and documentation are minimal or absent." |
| **Insufficient** | No testing. No documentation. | The submission does not demonstrate testing or documentation. | "No testing or documentation was provided." |

#### Checklist-Based Guidance

For testing and documentation criteria that are checklist-based, the marker checks for the presence or absence of specific elements.

| Checklist Item | Marks | What to Check |
|---|---|---|
| Test evidence present | [mark] | Screenshots, logs, or test cases are provided |
| All features tested | [mark] | Every required feature has been tested |
| Edge cases tested | [mark] | Edge cases have been tested |
| Documentation present | [mark] | README, comments, or other documentation is provided |
| Documentation accurate | [mark] | Documentation matches the implementation |

#### Using This Table With a Memorandum

Where a memorandum provides a checklist for testing and documentation, use the checklist to allocate marks for each element. Where the memorandum provides descriptors, use them to calibrate the band-based table.

---

### C.8 Checklist-Based Criteria

Some practical criteria are inherently checklist-based. The marker checks for the presence or absence of specific elements, and each element either earns its marks or does not.

#### When to Use Checklist-Based Marking

| Situation | Example |
|---|---|
| **The criterion requires specific elements** | "Declare two parallel arrays" |
| **Each element can be independently verified** | "Correct declarations: 1 mark; Correct loop structure: 2 marks" |
| **The marks are allocated to elements, not to quality** | "Correct output: 1 mark" |

#### The Checklist Template

| Field | Purpose | Example |
|---|---|---|
| **Criterion** | The criterion name | Delivery Fee Calculator — Pseudocode |
| **Weighting** | The marks available for the criterion | 8 marks |
| **Checklist Items** | The specific elements the marker should check for, with marks allocated to each | Correct declarations (1 mark); Base fee assigned (1 mark); Extra distance correctly calculated (2 marks); Correct block calculation logic (2 marks); Weight surcharge condition (1 mark); Final output correct (1 mark) |
| **Full Mark Expectations** | What a complete answer looks like | All checklist items present and correct |
| **Deduction Triggers** | What justifies a deduction | A checklist item is missing, incorrect, or incomplete. The deduction is the marks allocated to that item |

#### Example — Delivery Fee Calculator

| Checklist Item | Marks | What to Check | Feedback If Present | Feedback If Missing |
|---|---|---|---|---|
| Correct declarations | 1 | All required variables are declared (distance, weight, fee) | "The pseudocode declares all required variables correctly." | "The pseudocode does not declare all required variables. Ensure that distance, weight, and fee variables are declared before use." |
| Base fee assigned | 1 | The base fee of R50 is assigned | "The base fee is correctly assigned." | "The base fee is not assigned. Remember that a base fee of R50 applies to all deliveries." |
| Extra distance correctly calculated | 2 | The extra distance beyond 20km is calculated correctly | "The extra distance is correctly calculated." | "The extra distance is not calculated correctly. Remember to subtract 20km from the total distance." |
| Correct block calculation logic | 2 | The number of 10km blocks is calculated correctly, including remainder handling | "The block calculation correctly handles the extra distance beyond 20km, including remainders." | "The block calculation does not correctly handle the extra distance. Remember that any remainder beyond a full 10km block still requires an additional R10 charge." |
| Weight surcharge condition | 1 | The surcharge is applied for packages over 5kg | "The weight surcharge is correctly applied." | "The weight surcharge is not applied. Remember that packages over 5kg require a flat R20 surcharge." |
| Final output correct | 1 | The total delivery fee is displayed correctly | "The final output correctly displays the total delivery fee." | "The final output does not display the total delivery fee. Ensure that the calculated fee is output to the user." |

#### Using This Table With a Memorandum

Where a memorandum provides a checklist (as in the Programming Logic and Design memorandum), use the checklist items and mark allocations directly. The Lecturer Marking Guide adds the "What to Check" and the feedback comments, which the memorandum does not provide.

Where the memorandum does not provide a checklist, infer the checklist items from the full-mark expectations. Each item should be observable and independently verifiable.

---

### C.9 Hybrid Criteria

Some practical criteria combine band-based and checklist-based marking. For example, a criterion on "JavaScript Functionality" may have:

- **Checklist items** for specific functions (does the function work?)
- **Band-based component** for code quality (is the code readable and well-organised?)

#### The Hybrid Template

| Field | Purpose | Example |
|---|---|---|
| **Criterion** | The criterion name | JavaScript Functionality |
| **Weighting** | The marks available for the criterion | 15 marks |
| **Checklist Items** | The specific functional elements, with marks allocated to each | Function 1 works (5 marks); Function 2 works (5 marks); Edge case handled (5 marks) |
| **Band-Based Component** | The qualitative aspect, with a separate mark allocation | Code quality (5 marks) |
| **Full Mark Expectations** | What a complete answer looks like | All checklist items present and correct; code quality is excellent |
| **Deduction Triggers** | What justifies a deduction | A checklist item is missing or incorrect; code quality falls below the expected level |

#### Example — JavaScript Functionality

| Component | Marks | What to Check | Feedback If Present | Feedback If Missing |
|---|---|---|---|---|
| **Function 1 works** | 5 | The function is present, called correctly, and returns the expected result | "Function 1 works correctly." | "Function 1 is incomplete or incorrect. Check that it returns the expected result." |
| **Function 2 works** | 5 | The function is present, called correctly, and returns the expected result | "Function 2 works correctly." | "Function 2 is incomplete or incorrect. Check that it returns the expected result." |
| **Edge case handled** | 5 | The function handles the edge case correctly | "The edge case is handled correctly." | "The edge case is not handled. Consider what happens when the input is at the boundary." |
| **Code quality** | 5 | Code is readable, organised, and commented (band-based) | **Excellent:** "The code is readable, well-organised, and appropriately commented." **Good:** "The code is generally readable and organised, with minor improvements needed." **Satisfactory:** "The code is functional but could be better organised and commented." **Limited:** "The code is difficult to read and poorly organised." **Insufficient:** "No meaningful code quality was demonstrated." |

#### Using This Table With a Memorandum

Where a memorandum separates functional marks from quality marks, use the hybrid template to reflect the separation. Where the memorandum provides a checklist for the functional component and descriptors for the quality component, adopt both.

---

### C.10 Artefact Quality

**What It Assesses:** The quality of a non-code artefact — whether it is well-designed, well-produced, and professionally presented.

**Common In:** Posters, slide decks, forms, checklists, designs, models, prototypes.

#### Band-Based Table

| Performance Level | Indicators | Typical Characteristics | Feedback Example |
|---|---|---|---|
| **Excellent** | The artefact is well-designed, well-produced, and professionally presented. It demonstrates attention to detail and a clear understanding of the audience. | The artefact demonstrates excellent quality. It is visually appealing, professionally produced, and demonstrates attention to detail. It is appropriate for the audience and setting. | "The artefact is well-designed, well-produced, and professionally presented." |
| **Good** | The artefact is generally well-designed and professionally presented. Minor issues with design, production, or presentation. | The artefact demonstrates good quality. It is generally well-designed and professionally presented, with minor issues — for example, some elements are not fully refined, or the presentation could be improved. | "The artefact is generally well-designed and professionally presented, with minor improvements needed." |
| **Satisfactory** | The artefact is functional but could be better designed or presented. Noticeable issues with design, production, or presentation. | The artefact demonstrates basic quality. It is functional, but it could be better designed or presented. There are noticeable issues with design, production, or presentation. | "The artefact is functional but could be better designed and presented." |
| **Limited** | The artefact is poorly designed or presented. Significant issues with design, production, or presentation. | The artefact demonstrates limited quality. It is poorly designed or presented, with significant issues. It does not meet the expected standard for professional presentation. | "The artefact is poorly designed and presented. Greater attention to design and presentation is required." |
| **Insufficient** | No meaningful artefact, or the artefact is incoherent. | The artefact does not demonstrate quality. It is incoherent, incomplete, or absent. | "No meaningful artefact was provided, or the artefact does not demonstrate quality." |

#### Using This Table With a Memorandum

Where a memorandum provides descriptors for artefact quality, use them to calibrate this table. Where a memorandum provides a model artefact, use it to calibrate the **Excellent** level.

Where the memorandum does not provide descriptors, use the table as a standalone guide.

---

# Appendix D — Feedback Comment Bank

> **Note on This Appendix:** This appendix is a **self-study guide**. It is designed to support lecturers who want to improve their feedback practice, without replacing the formal Learning Management System course on Constructive Feedback available at the institution. Lecturers who have completed the course may find this appendix a useful reference; lecturers who have not completed the course may find it a useful introduction. The two resources are complementary.

---

### D.1 Purpose of This Appendix

This appendix provides a bank of reusable feedback comments that lecturers can use, adapt, or personalise when marking. It also provides guidance on what feedback is, why it matters, and how to write it well.

The purpose of this appendix is twofold:

| Purpose | What It Means |
|---|---|
| **Practical** | To save lecturers time by providing ready-to-use feedback comments for common criteria and performance levels |
| **Developmental** | To help lecturers understand what effective feedback looks like, so that they can write their own feedback with confidence |

This appendix is **open-ended**. The comments provided are examples, not a fixed script. Lecturers are encouraged to adapt them, combine them, and write their own — using the guidance in this appendix as a framework.

---

### D.2 What Feedback Is — and Why It Matters

Before presenting the comment bank, it is worth reflecting on what feedback is and why it matters. This is not abstract theory — it directly shapes how feedback should be written.

#### D.2.1 What Feedback Is

Feedback is **information provided to a student about their performance**, with the purpose of helping them understand what they did well, what they did not do well, and what they should do differently next time.

Feedback is not:

- A justification for a mark (though it may explain a mark)
- A summary of the rubric (though it may reference criteria)
- A judgment of the student as a person (it is about the work, not the person)
- A one-way transmission of information (it is most effective when it invites a response)

Feedback is:

- **Criterion-specific** — it relates to the criteria being assessed
- **Actionable** — it tells the student what to do differently
- **Constructive** — it focuses on improvement, not blame
- **Timely** — it is provided while the student can still act on it
- **Understandable** — it is written in language the student can understand

#### D.2.2 Why Feedback Matters

Feedback matters for three reasons:

| Reason | What It Means |
|---|---|
| **Learning** | Feedback helps students understand what they did well and what they need to improve. Without feedback, students may repeat the same mistakes. |
| **Motivation** | Feedback that is constructive and specific can motivate students to improve. Feedback that is vague or punitive can demotivate them. |
| **Fairness** | Feedback that is criterion-specific and actionable makes marking transparent. Students can see why they received the mark they did, and what they need to do to improve. |

#### D.2.3 What Makes Feedback Effective

Research on feedback (e.g., Hattie & Timperley, 2007; Nicol & Macfarlane-Dick, 2006) identifies several characteristics of effective feedback:

| Characteristic | What It Means | Example |
|---|---|---|
| **Specific** | It refers to specific aspects of the work, not general impressions | "The introduction states the purpose but does not provide a roadmap for the report" (specific) vs. "The introduction needs work" (vague) |
| **Actionable** | It tells the student what to do differently | "Add a sentence that outlines the structure of the report" (actionable) vs. "Improve the introduction" (not actionable) |
| **Timely** | It is provided while the student can still act on it | Feedback on a draft is more useful than feedback on a final submission |
| **Balanced** | It acknowledges strengths as well as weaknesses | "The analysis is strong, but the conclusion does not follow from it" (balanced) vs. "The conclusion is weak" (unbalanced) |
| **Forward-looking** | It focuses on what to do next, not just what went wrong | "Next time, consider..." (forward-looking) vs. "You failed to..." (backward-looking) |
| **Respectful** | It addresses the work, not the person | "The argument is underdeveloped" (respectful) vs. "You didn't try hard enough" (disrespectful) |

#### D.2.4 The Feedback Voice

The feedback voice is the consistent style in which feedback is written. It is configured at **Checkpoint 1** (see Part 5, Section 5.4). The voice determines:

- **Tone** — formal, developmental, encouraging, direct, neutral
- **Delivery** — concise bullet points, detailed paragraphs, structured sections
- **Language** — academic, technical, plain English, discipline-specific
- **Person** — second person ("you"), third person ("the student"), impersonal ("the submission")
- **Directness** — direct, softened, balanced

The comments in this appendix are written in a **developmental, second-person, balanced** voice — the default voice (see Part 5, Section 5.4). Lecturers who have configured a different voice should adapt the comments accordingly.

---

### D.3 How to Use This Appendix

The comment bank is organised in three ways:

| Organisation | Section | Use |
|---|---|---|
| **By mode** | D.4 | Comments for theory, practical, and mixed assessments |
| **By performance level** | D.5 | Comments for strong, meets, minor improvement, significant improvement, and insufficient |
| **By common criterion** | D.6 | Comments for common criteria across modes |

Lecturers can use the bank in three ways:

| Use | How |
|---|---|
| **Direct use** | Select a comment that matches the criterion and performance level, and use it as written |
| **Adaptation** | Select a comment and adapt it to the specific submission — add a specific example, adjust the tone, or combine multiple comments |
| **Inspiration** | Read the comments to understand what effective feedback looks like, then write your own |

The bank is a **starting point**, not a final answer. The most effective feedback is **personalised** — it refers to the specific submission, not just the criterion.

---

### D.4 Comments by Mode

#### D.4.1 Theory Feedback Comments

Theory feedback focuses on cognitive evidence — arguments, analysis, use of sources, and academic writing.

| Criterion | Performance Level | Comment |
|---|---|---|
| **Content Accuracy** | Strong | "The content is accurate, comprehensive, and well-selected. Key concepts are explained correctly and in appropriate depth." |
| | Meets | "The content is generally accurate and relevant. Some key concepts could be covered in more depth." |
| | Minor Improvement | "The content covers some key concepts but has noticeable omissions. Greater accuracy and completeness are required." |
| | Significant Improvement | "The content is largely inaccurate or incomplete. Key concepts are missing or misunderstood." |
| | Insufficient | "No meaningful content was provided. The response does not address the topic." |
| **Application of Theory** | Strong | "Management theories were accurately applied and effectively integrated into the discussion, resulting in a well-supported and insightful analysis." |
| | Meets | "Relevant theories were identified and generally applied correctly to the scenario under investigation." |
| | Minor Improvement | "Theory application is evident; however, stronger connections between theoretical concepts and the case study would improve analytical depth." |
| | Significant Improvement | "The report demonstrates knowledge of theory, but theory is largely described rather than applied to the scenario." |
| | Insufficient | "Limited evidence of theoretical application was observed. The discussion relies primarily on description rather than analysis." |
| **Critical Analysis** | Strong | "Excellent analytical depth. Multiple perspectives are evaluated and supported through evidence-based discussion." |
| | Meets | "Strong analysis demonstrated. Greater engagement with alternative perspectives would strengthen the discussion further." |
| | Minor Improvement | "Analysis is evident but remains somewhat descriptive. Greater critical engagement is required." |
| | Significant Improvement | "The discussion demonstrates understanding of content but offers limited analytical evaluation." |
| | Insufficient | "Critical analysis is largely absent. The submission relies primarily on descriptive reporting." |
| **Research and Evidence** | Strong | "Sources are credible, relevant, and effectively integrated to support the argument. The student demonstrates strong research skills." |
| | Meets | "Sources are generally credible and relevant. Greater critical evaluation of sources would strengthen the argument." |
| | Minor Improvement | "Sources are present but greater use of recent, credible academic sources would strengthen the report." |
| | Significant Improvement | "Sources are limited and not effectively integrated. Greater use of credible academic sources is required." |
| | Insufficient | "No meaningful evidence was provided to support the argument. Research is absent." |
| **Argument Quality** | Strong | "The essay presents a clear, well-supported argument with critical analysis of multiple perspectives." |
| | Meets | "The essay presents an argument that is generally supported by evidence and analysis." |
| | Minor Improvement | "The essay presents an argument but could be strengthened with clearer structure and more critical analysis." |
| | Significant Improvement | "The essay is largely descriptive and lacks a clear, supported argument." |
| | Insufficient | "No meaningful argument or critical analysis was demonstrated." |
| **Academic Writing** | Strong | "The report is well-written, clearly structured, and uses appropriate academic language throughout." |
| | Meets | "The report is generally well-written but could benefit from clearer structure and more formal academic language." |
| | Minor Improvement | "The writing is understandable but could be clearer and more formally structured." |
| | Significant Improvement | "The writing is unclear and poorly structured. Greater attention to clarity, structure, and academic language is required." |
| | Insufficient | "The writing is incoherent and does not demonstrate academic writing skills." |
| **Referencing** | Strong | "Referencing is comprehensive, accurate, and consistently applied throughout." |
| | Meets | "Referencing has been included but improvements in completeness and formatting are required." |
| | Minor Improvement | "Referencing is present but incomplete and inconsistent. Greater attention to formatting and completeness is required." |
| | Significant Improvement | "Referencing is largely absent or incorrectly applied. All sources must be cited using the required style." |
| | Insufficient | "No referencing was provided. All sources must be cited using the required style." |

#### D.4.2 Practical Feedback Comments

Practical feedback focuses on functional evidence — working systems, code, designs, and documentation.

| Criterion | Performance Level | Comment |
|---|---|---|
| **Functionality** | Strong | "All required functionality is implemented and works correctly, including edge cases." |
| | Meets | "Functionality is generally correct, with minor issues in edge cases or completeness." |
| | Minor Improvement | "Some functionality works, but several functions are incomplete or incorrect." |
| | Significant Improvement | "Limited functionality is present; most required functions are incomplete or incorrect." |
| | Insufficient | "No meaningful functionality was demonstrated." |
| **Technical Implementation** | Strong | "The technical implementation is sound, appropriate, and correctly applied." |
| | Meets | "The technical implementation is generally sound, with minor errors or inefficiencies." |
| | Minor Improvement | "The technical implementation is partially sound but contains noticeable errors or inappropriate techniques." |
| | Significant Improvement | "The technical implementation is largely unsound, with significant errors or inappropriate techniques." |
| | Insufficient | "No meaningful technical implementation was demonstrated." |
| **Code Quality** | Strong | "The code is readable, well-organised, and appropriately commented." |
| | Meets | "The code is generally readable and organised, with minor improvements needed in naming or commenting." |
| | Minor Improvement | "The code is functional but could be better organised and commented." |
| | Significant Improvement | "The code is difficult to read and poorly organised. Greater attention to readability and commenting is required." |
| | Insufficient | "No meaningful code quality was demonstrated." |
| **Testing and Documentation** | Strong | "Testing is thorough and well-documented. The documentation is comprehensive and accurate." |
| | Meets | "Testing and documentation are present, with minor gaps in coverage or accuracy." |
| | Minor Improvement | "Testing is limited, and documentation is incomplete. Greater attention to testing and documentation is required." |
| | Significant Improvement | "Testing and documentation are minimal or absent." |
| | Insufficient | "No testing or documentation was provided." |
| **User Experience** | Strong | "The user experience is smooth, intuitive, and accessible. The design supports the user's goals." |
| | Meets | "The user experience is generally smooth, with minor issues in navigation or accessibility." |
| | Minor Improvement | "The user experience is functional but could be improved through better navigation or accessibility." |
| | Significant Improvement | "The user experience is poor. Navigation and accessibility require significant improvement." |
| | Insufficient | "No meaningful user experience was demonstrated." |
| **Deployment** | Strong | "The website has been deployed successfully. All pages, assets, and functionality work correctly online." |
| | Meets | "The website has been deployed successfully, with minor issues in functionality or deployment stability." |
| | Minor Improvement | "The website has been deployed, but some pages or assets do not work correctly online." |
| | Significant Improvement | "The website deployment is incomplete or unstable. Several pages or assets are missing or broken." |
| | Insufficient | "The website has not been deployed." |

#### D.4.3 Mixed Feedback Comments

Mixed feedback addresses both theoretical understanding and practical implementation.

| Criterion | Performance Level | Comment |
|---|---|---|
| **Integration of Theory and Practice** | Strong | "Theory and practice are effectively integrated. Practical decisions are justified by theoretical principles, and theory is illustrated by practice." |
| | Meets | "Theory and practice are generally integrated, with some connections that could be stronger." |
| | Minor Improvement | "Theory and practice are present but integration is limited. Stronger connections are needed." |
| | Significant Improvement | "Theory and practice are disconnected. The practical component is not justified by theory, or theory is not illustrated by practice." |
| | Insufficient | "No meaningful integration of theory and practice was demonstrated." |
| **Justification of Decisions** | Strong | "Design and implementation decisions are clearly justified by theory and evidence." |
| | Meets | "Most design and implementation decisions are justified, with some opportunities for stronger justification." |
| | Minor Improvement | "Some decisions are justified, but others are not. Greater justification is required." |
| | Significant Improvement | "Decisions are largely unjustified. Theory and evidence are not used to support the design." |
| | Insufficient | "No justification of decisions was provided." |

---

### D.5 Comments by Performance Level

This section provides a summary of the feedback voice for each performance level. It is useful for lecturers who want to write their own comments, or who want to adapt the comments in Section D.4.

#### D.5.1 Strong Performance

**What It Means:** The submission meets or exceeds full-mark expectations.

**What the Feedback Should Do:**

- Acknowledge what the student did well
- Be specific about what was strong
- Avoid over-praising — be accurate, not effusive

**Typical Phrases:**

- "The [criterion] is [strong aspect]."
- "The submission demonstrates [specific strength]."
- "The [component] is [strong aspect], with [specific evidence]."

**Example:**

> "The content is accurate, comprehensive, and well-selected. Key concepts are explained correctly and in appropriate depth."

#### D.5.2 Meets Expectations

**What It Means:** The submission meets the criterion with minor shortcomings.

**What the Feedback Should Do:**

- Acknowledge what the student did well
- Identify the minor shortcoming
- Suggest how to improve

**Typical Phrases:**

- "The [criterion] is generally [strong aspect], with minor [shortcoming]."
- "The submission meets the criterion, though [specific shortcoming]."
- "The [component] is present, with [specific shortcoming]."

**Example:**

> "The content is generally accurate and relevant. Some key concepts could be covered in more depth."

#### D.5.3 Minor Improvements Required

**What It Means:** The submission is functional but has noticeable gaps.

**What the Feedback Should Do:**

- Acknowledge what was attempted
- Identify the gap clearly
- Suggest how to close the gap

**Typical Phrases:**

- "The [criterion] is present but [specific gap]."
- "The submission addresses [aspect] but [specific gap]."
- "Greater [specific improvement] is required."

**Example:**

> "Theory application is evident; however, stronger connections between theoretical concepts and the case study would improve analytical depth."

#### D.5.4 Significant Improvements Required

**What It Means:** The submission has major shortcomings.

**What the Feedback Should Do:**

- Acknowledge what was attempted (if anything)
- Identify the major shortcoming
- Suggest what the student should do differently

**Typical Phrases:**

- "The [criterion] is [limited aspect]. Greater [specific improvement] is required."
- "The submission [specific shortcoming]."
- "The [component] is [limited aspect], and [specific suggestion] is needed."

**Example:**

> "The report demonstrates knowledge of theory, but theory is largely described rather than applied to the scenario."

#### D.5.5 Insufficient Evidence

**What It Means:** The submission provides no meaningful evidence of the criterion.

**What the Feedback Should Do:**

- State clearly that the criterion was not met
- Avoid being punitive
- Suggest what the student should do (even if it is too late for this submission)

**Typical Phrases:**

- "No meaningful [criterion] was demonstrated."
- "The submission does not provide evidence of [criterion]."
- "[Criterion] is largely absent."

**Example:**

> "Limited evidence of theoretical application was observed. The discussion relies primarily on description rather than analysis."

---

### D.6 Comments by Common Criterion

This section provides comments for common criteria across modes. It complements Sections D.4 and D.5 by grouping comments by criterion, regardless of mode.

#### D.6.1 Introduction and Purpose

| Performance Level | Comment |
|---|---|
| Strong | "The introduction clearly states the purpose, scope, and structure of the work." |
| Meets | "The introduction states the purpose but could more clearly outline the scope or structure." |
| Minor Improvement | "The introduction is present but does not clearly state the purpose or scope." |
| Significant Improvement | "The introduction is unclear or does not state the purpose." |
| Insufficient | "No meaningful introduction was provided." |

#### D.6.2 Conclusion

| Performance Level | Comment |
|---|---|
| Strong | "The conclusion effectively summarises the findings and draws a clear, justified conclusion." |
| Meets | "The conclusion summarises the findings but could more clearly draw a justified conclusion." |
| Minor Improvement | "The conclusion is present but does not effectively summarise the findings or draw a conclusion." |
| Significant Improvement | "The conclusion is weak or disconnected from the rest of the work." |
| Insufficient | "No meaningful conclusion was provided." |

#### D.6.3 Use of Examples

| Performance Level | Comment |
|---|---|
| Strong | "Examples are relevant, specific, and effectively used to illustrate the points." |
| Meets | "Examples are relevant and generally specific, though some could be developed further." |
| Minor Improvement | "Examples are present but could be more relevant or specific." |
| Significant Improvement | "Examples are limited, vague, or not relevant to the points being made." |
| Insufficient | "No meaningful examples were provided." |

#### D.6.4 Structure and Organisation

| Performance Level | Comment |
|---|---|
| Strong | "The work is logically structured and easy to follow. Transitions between sections are clear." |
| Meets | "The work is generally well-structured, with minor issues in organisation or transitions." |
| Minor Improvement | "The work has some structure but could be better organised. Transitions between sections are unclear." |
| Significant Improvement | "The work is poorly organised and difficult to follow." |
| Insufficient | "No meaningful structure or organisation was demonstrated." |

#### D.6.5 Problem Definition

| Performance Level | Comment |
|---|---|
| Strong | "The problem is clearly defined, relevant, and well-contextualised." |
| Meets | "The problem is defined but could be more clearly contextualised." |
| Minor Improvement | "The problem is stated but not clearly defined or contextualised." |
| Significant Improvement | "The problem is unclear, irrelevant, or not defined." |
| Insufficient | "No meaningful problem definition was provided." |

#### D.6.6 Solution Design

| Performance Level | Comment |
|---|---|
| Strong | "The solution is well-designed, appropriate for the problem, and clearly justified." |
| Meets | "The solution is generally well-designed, with minor issues in appropriateness or justification." |
| Minor Improvement | "The solution is present but could be better designed or more clearly justified." |
| Significant Improvement | "The solution is poorly designed or not appropriate for the problem." |
| Insufficient | "No meaningful solution was provided." |

#### D.6.7 Evaluation

| Performance Level | Comment |
|---|---|
| Strong | "The solution is evaluated against the problem, and limitations are acknowledged and discussed." |
| Meets | "The solution is evaluated, with minor limitations in depth or acknowledgement of limitations." |
| Minor Improvement | "The solution is evaluated but the evaluation is superficial or does not acknowledge limitations." |
| Significant Improvement | "The evaluation is minimal or absent. Limitations are not acknowledged." |
| Insufficient | "No meaningful evaluation was provided." |

#### D.6.8 Delivery (Presentations)

| Performance Level | Comment |
|---|---|
| Strong | "The delivery is clear, confident, and engaging. The presenter interacts effectively with the audience." |
| Meets | "The delivery is clear, with minor issues in engagement or audience interaction." |
| Minor Improvement | "The delivery is clear but could be more engaging. Audience interaction is limited." |
| Significant Improvement | "The delivery is unclear or disengaged. Audience interaction is absent." |
| Insufficient | "No meaningful delivery was demonstrated." |

#### D.6.9 Visual Aids (Presentations)

| Performance Level | Comment |
|---|---|
| Strong | "The visual aids are professional, clear, and effectively support the content." |
| Meets | "The visual aids are generally professional and support the content, with minor issues." |
| Minor Improvement | "The visual aids are present but could be more professional or supportive of the content." |
| Significant Improvement | "The visual aids are poor, cluttered, or not supportive of the content." |
| Insufficient | "No meaningful visual aids were provided." |

---

### D.7 How to Personalise Feedback

The comments in this appendix are **reusable** — they can be used across submissions. But the most effective feedback is **personalised** — it refers to the specific submission.

#### D.7.1 The Personalisation Process

To personalise a comment:

| Step | What to Do |
|---|---|
| **1. Select the comment** | Choose the comment that matches the criterion and performance level |
| **2. Add a specific example** | Add a sentence that refers to a specific part of the submission |
| **3. Add a specific suggestion** | Add a sentence that tells the student what to do differently, with reference to their work |
| **4. Adjust the tone** | Adjust the tone to match the student's level and the configured feedback voice |

#### D.7.2 Examples of Personalisation

**Original Comment (Meets Expectations):**

> "Theory application is evident; however, stronger connections between theoretical concepts and the case study would improve analytical depth."

**Personalised Comment:**

> "Theory application is evident; however, stronger connections between theoretical concepts and the case study would improve analytical depth. For example, you describe Maslow's Hierarchy of Needs accurately, but you do not connect it to the specific motivation challenges described in the case study. Consider explaining how Maslow's belongingness needs relate to the virtual collaboration practices discussed in the case."

**Original Comment (Minor Improvements Required):**

> "The enquiry form captures information successfully; however, greater evidence of input processing and response generation was required."

**Personalised Comment:**

> "The enquiry form captures information successfully; however, greater evidence of input processing and response generation was required. Your form collects the user's name, email, and message, but it does not process the data or display a response. Consider adding JavaScript that calculates an estimate or summarises the enquiry, and displays it to the user."

#### D.7.3 The Feedback Sandwich — Use With Caution

The "feedback sandwich" (positive-negative-positive) is a common feedback technique. It can be effective, but it can also be perceived as insincere if the positive comments are generic.

| Approach | When to Use | When to Avoid |
|---|---|---|
| **Feedback sandwich** | When the student is likely to be discouraged by negative feedback, and the positive comments are specific | When the positive comments are generic ("Good work") — this undermines the credibility of the feedback |
| **Direct feedback** | When the student is confident and can handle direct feedback | When the student is likely to be discouraged by direct feedback |
| **Balanced feedback** | Most situations — acknowledge strengths, identify gaps, suggest improvements | — |

The comments in this appendix are written in a **balanced** style — they acknowledge what was done well, identify the gap, and suggest improvement. This is the default approach.

---

### D.8 Common Feedback Mistakes

This section identifies common feedback mistakes and how to avoid them.

| Mistake | Why It Causes Problems | Better Approach |
|---|---|---|
| **Generic praise** | "Good work" does not tell the student what was good or how to improve | Be specific: "The analysis is strong because it evaluates multiple perspectives" |
| **Generic criticism** | "Needs improvement" does not tell the student what to improve | Be specific: "The conclusion does not follow from the argument" |
| **Punitive language** | "You failed to..." focuses on blame, not improvement | Use constructive language: "The submission does not..." |
| **Over-praising** | "Excellent" for work that is merely satisfactory undermines credibility | Be accurate: "The submission meets the criterion, with minor shortcomings" |
| **Judging the person** | "You didn't try hard enough" is about the person, not the work | Focus on the work: "The submission does not demonstrate..." |
| **Overloading** | Too many comments can overwhelm the student | Focus on the most important points — 2–3 strengths and 2–3 areas for improvement |
| **No forward-looking comment** | Feedback that only looks backward does not help the student improve | Add a forward-looking comment: "Next time, consider..." |
| **No specific example** | Feedback that is not grounded in the submission is vague | Add a specific example: "For example, in section 3, you..." |

---

### D.9 Writing Your Own Feedback

This section provides guidance for lecturers who want to write their own feedback, using the comments in this appendix as a framework.

#### D.9.1 The Feedback Template

Every feedback comment should do four things:

| Element | What It Does | Example |
|---|---|---|
| **Acknowledge** | Acknowledge what the student did | "You have implemented the enquiry form with appropriate fields and labels." |
| **Identify** | Identify the specific gap | "However, the form does not validate user input before submission." |
| **Explain** | Explain why the gap matters | "This means invalid data can be accepted, which could lead to errors in the enquiry process." |
| **Suggest** | Suggest what to do differently | "Consider adding JavaScript validation that checks required fields, email format, and numeric values." |

This is the **AIES** template: **A**cknowledge, **I**dentify, **E**xplain, **S**uggest. The template draws on established feedback research, including Hattie and Timperley's feedback model (Hattie and Timperley, 2007), Nicol and Macfarlane-Dick's seven principles of good feedback practice (Nicol and Macfarlane-Dick, 2006), and Boud and Molloy's work on sustainable feedback (Boud and Molloy, 2013).

#### D.9.2 The AIES Template in Practice

**Original (Meets Expectations):**

> "Validation has been implemented successfully and prevents most invalid submissions."

**Expanded using AIES:**

> "You have implemented validation on the enquiry form, which prevents most invalid submissions. **(Acknowledge)** However, the phone number field does not validate the format, so invalid phone numbers can still be accepted. **(Identify)** This means the organisation may receive enquiries with incorrect contact details, which could delay follow-up. **(Explain)** Consider adding a pattern validation to the phone number field to ensure it accepts only valid formats. **(Suggest)**"

#### D.9.3 Adapting the Feedback Voice

The comments in this appendix are written in a **developmental, second-person, balanced** voice. If you have configured a different voice (see Part 5, Section 5.4), adapt the comments accordingly:

| Voice | How to Adapt |
|---|---|
| **Formal Academic** | Use third person ("The submission..."), formal language, detailed paragraphs |
| **Direct and Concise** | Use second person ("You..."), short sentences, bullet points |
| **Supportive** | Use second person ("You..."), encouraging language, narrative |
| **Technical** | Use third person ("The submission..."), technical language, precise terms |

---

# Appendix E — Moderation Checklist

### E.1 Purpose of This Appendix

This appendix provides a checklist that moderators can use to verify that marking is consistent, defensible, and aligned to the rubric. It is designed to be used alongside the **Moderation Guide** (see Part 3, Section 3.7) and the **Quality Assurance Checks** (see Part 3, Section 3.8).

Moderation is the process of reviewing marking to ensure that it is:

| Quality | What It Means |
|---|---|
| **Consistent** | Similar-quality submissions are marked similarly |
| **Fair** | Marks are awarded according to the rubric, not according to the marker's personal preferences |
| **Defensible** | Marks can be justified to an external examiner, a student appeal, or an institutional review |
| **Transparent** | Students can see why they received the mark they did |

This appendix provides the checklist that moderators can use to verify these qualities. It is organised into seven sections:

| Section | Purpose |
|---|---|
| **E.2** | Pre-Moderation Checks — what to do before moderation begins |
| **E.3** | Consistency Checks — are similar-quality submissions marked similarly? |
| **E.4** | Deduction Checks — are deductions justified by the deduction triggers? |
| **E.5** | Feedback Checks — is feedback criterion-specific and actionable? |
| **E.6** | Borderline Checks — are borderline submissions marked consistently? |
| **E.7** | Defensibility Checks — could the marks be defended to an external examiner? |
| **E.8** | Disagreement Resolution — what to do when markers disagree |

---

### E.2 Pre-Moderation Checks

Before moderation begins, the moderator should verify that the marking is ready to be moderated.

#### E.2.1 Submission Checks

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 1 | **All submissions received** | All student submissions have been received and recorded | ☐ |
| 2 | **All submissions marked** | All submissions have been marked and marks recorded | ☐ |
| 3 | **Marks totalled correctly** | The total marks for each submission are correct | ☐ |
| 4 | **Marks recorded correctly** | The marks have been entered into the mark sheet or system correctly | ☐ |
| 5 | **Missing submissions identified** | Any missing or late submissions have been identified and handled according to policy | ☐ |

#### E.2.2 Documentation Checks

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 6 | **Rubric available** | The rubric used for marking is available and matches the approved rubric | ☐ |
| 7 | **Memorandum available** | The memorandum (if applicable) is available and matches the approved memorandum | ☐ |
| 8 | **Lecturer Marking Guide available** | The Lecturer Marking Guide (if used) is available and matches the version used for marking | ☐ |
| 9 | **Moderation sample selected** | The moderation sample has been selected according to the moderation requirements | ☐ |
| 10 | **Moderation sample representative** | The sample includes a range of marks (high, middle, low) and, where applicable, a range of markers | ☐ |

#### E.2.3 Marker Checks

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 11 | **Marker familiar with rubric** | The marker is familiar with the rubric and the Lecturer Marking Guide | ☐ |
| 12 | **Marker applied deductions consistently** | The marker has applied deductions consistently across submissions | ☐ |
| 13 | **Marker provided criterion-specific feedback** | The marker has provided feedback that is specific to the criteria | ☐ |
| 14 | **Marker recorded reasons for deductions** | The marker has recorded the reasons for deductions, where required | ☐ |

---

### E.3 Consistency Checks

Consistency checks verify that similar-quality submissions are marked similarly.

#### E.3.1 Within-Marker Consistency

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 15 | **Similar submissions, similar marks** | Submissions of similar quality have received similar marks | ☐ |
| 16 | **Similar shortcomings, similar deductions** | Submissions with similar shortcomings have received similar deductions | ☐ |
| 17 | **Similar strengths, similar feedback** | Submissions with similar strengths have received similar feedback | ☐ |
| 18 | **No drift over time** | The marker has not become more lenient or more strict over the course of marking | ☐ |
| 19 | **No halo effect** | The marker has not allowed performance on one criterion to influence marks on another criterion | ☐ |
| 20 | **No anchoring effect** | The marker has not allowed early submissions to anchor the marking of later submissions | ☐ |

#### E.3.2 Between-Marker Consistency

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 21 | **Markers agree on rubric interpretation** | All markers have interpreted the rubric in the same way | ☐ |
| 22 | **Markers agree on deduction triggers** | All markers have applied the same deduction triggers | ☐ |
| 23 | **Markers agree on borderline decisions** | All markers have made similar decisions on borderline submissions | ☐ |
| 24 | **Markers agree on feedback voice** | All markers have used a similar feedback voice | ☐ |
| 25 | **Markers agree on mark allocation** | All markers have allocated marks in the same way | ☐ |

#### E.3.3 Cross-Campus Consistency

Where the same subject is taught on multiple campuses, additional checks apply.

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 26 | **Cross-campus rubric interpretation** | Markers on different campuses have interpreted the rubric in the same way | ☐ |
| 27 | **Cross-campus deduction triggers** | Markers on different campuses have applied the same deduction triggers | ☐ |
| 28 | **Cross-campus mark allocation** | Markers on different campuses have allocated marks in the same way | ☐ |
| 29 | **Cross-campus feedback voice** | Markers on different campuses have used a similar feedback voice | ☐ |
| 30 | **Cross-campus calibration** | Markers on different campuses have calibrated their marking against a common standard | ☐ |

---

### E.4 Deduction Checks

Deduction checks verify that deductions are justified by the deduction triggers.

#### E.4.1 Deduction Justification

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 31 | **Deduction matches trigger** | Each deduction is justified by a specific deduction trigger | ☐ |
| 32 | **Deduction band matches severity** | The deduction band (minor, moderate, major, zero) matches the severity of the shortcoming | ☐ |
| 33 | **Deduction consistent with other submissions** | The deduction is consistent with deductions applied to similar submissions | ☐ |
| 34 | **Deduction documented** | The reason for the deduction is recorded (where required) | ☐ |
| 35 | **No double deduction** | The same shortcoming has not been deducted twice across different criteria | ☐ |

#### E.4.2 Deduction Consistency

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 36 | **No over-deduction** | The marker has not deducted more than the shortcoming warrants | ☐ |
| 37 | **No under-deduction** | The marker has not deducted less than the shortcoming warrants | ☐ |
| 38 | **No inconsistent deduction** | The marker has not applied different deductions for similar shortcomings | ☐ |
| 39 | **No punitive deduction** | The marker has not deducted marks for reasons unrelated to the rubric (e.g., personal dislike of the student's approach) | ☐ |
| 40 | **No deduction for presentation** | The marker has not deducted marks for presentation issues unless presentation is a criterion in the rubric | ☐ |

#### E.4.3 Checklist-Based Deduction Checks

Where the marking is checklist-based, additional checks apply.

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 41 | **Checklist items applied consistently** | Each checklist item has been applied consistently across submissions | ☐ |
| 42 | **Partial marks awarded consistently** | Partial marks have been awarded consistently for partially complete items | ☐ |
| 43 | **Marks allocated correctly** | The marks allocated to each checklist item match the memorandum | ☐ |
| 44 | **No marks awarded without evidence** | Marks have not been awarded for checklist items that are not present in the submission | ☐ |
| 45 | **No marks deducted without evidence** | Marks have not been deducted for checklist items that are present in the submission | ☐ |

---

### E.5 Feedback Checks

Feedback checks verify that feedback is criterion-specific, actionable, and constructive.

#### E.5.1 Feedback Quality

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 46 | **Criterion-specific** | Feedback refers to the specific criterion, not generic praise or criticism | ☐ |
| 47 | **Actionable** | Feedback tells the student what to do differently | ☐ |
| 48 | **Constructive** | Feedback focuses on improvement, not blame | ☐ |
| 49 | **Specific** | Feedback refers to specific aspects of the submission, not general impressions | ☐ |
| 50 | **Balanced** | Feedback acknowledges strengths as well as weaknesses | ☐ |

#### E.5.2 Feedback Consistency

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 51 | **Consistent voice** | Feedback is written in a consistent voice across submissions | ☐ |
| 52 | **Consistent terminology** | Feedback uses consistent terminology across submissions | ☐ |
| 53 | **Consistent structure** | Feedback follows a consistent structure across submissions | ☐ |
| 54 | **Consistent level of detail** | Feedback provides a consistent level of detail across submissions | ☐ |
| 55 | **Consistent feedback bank use** | Where a feedback bank is used, it is used consistently | ☐ |

#### E.5.3 Feedback Personalisation

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 56 | **Personalised** | Feedback refers to the specific submission, not just the criterion | ☐ |
| 57 | **Examples provided** | Feedback includes specific examples from the submission | ☐ |
| 58 | **Suggestions provided** | Feedback includes specific suggestions for improvement | ☐ |
| 59 | **No generic comments** | Feedback does not rely on generic comments ("Good work", "Needs improvement") | ☐ |
| 60 | **No contradictory comments** | Feedback does not contain contradictory comments | ☐ |

---

### E.6 Borderline Checks

Borderline checks verify that borderline submissions are marked consistently.

#### E.6.1 Borderline Identification

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 61 | **Borderline submissions identified** | Submissions at or near grade boundaries have been identified | ☐ |
| 62 | **Borderline submissions reviewed** | Borderline submissions have been reviewed by a second marker or moderator | ☐ |
| 63 | **Borderline decisions recorded** | The decisions on borderline submissions have been recorded, with rationale | ☐ |
| 64 | **Borderline decisions consistent** | Borderline decisions are consistent across submissions | ☐ |
| 65 | **Borderline decisions defensible** | Borderline decisions can be defended to an external examiner | ☐ |

#### E.6.2 Borderline Decision Guidance

Where a submission is borderline, the moderator should consider:

| # | Question | What to Consider | ✓ |
|---|---|---|---|
| 66 | **Does the submission meet the full-mark expectations?** | If yes, it should be marked in the higher band | ☐ |
| 67 | **Does the submission have any deduction triggers?** | If yes, the deduction should be applied, even if the submission is otherwise strong | ☐ |
| 68 | **Is the submission consistent with others at the same level?** | If not, the marking should be reviewed | ☐ |
| 69 | **Would a first-time reader of the submission agree with the mark?** | If not, the marking should be reviewed | ☐ |
| 70 | **Is the mark defensible to an external examiner?** | If not, the marking should be reviewed | ☐ |

---

### E.7 Defensibility Checks

Defensibility checks verify that the marks could be defended to an external examiner, a student appeal, or an institutional review.

#### E.7.1 Mark Defensibility

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 71 | **Marks supported by evidence** | Each mark is supported by evidence in the submission | ☐ |
| 72 | **Deductions justified** | Each deduction is justified by a deduction trigger | ☐ |
| 73 | **Feedback supports the mark** | The feedback explains the mark | ☐ |
| 74 | **Mark consistent with rubric** | The mark is consistent with the rubric descriptors | ☐ |
| 75 | **Mark consistent with other submissions** | The mark is consistent with marks awarded to similar submissions | ☐ |

#### E.7.2 Process Defensibility

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 76 | **Moderation documented** | The moderation process has been documented | ☐ |
| 77 | **Decisions recorded** | The decisions made during moderation have been recorded | ☐ |
| 78 | **Rationale provided** | The rationale for decisions has been provided | ☐ |
| 79 | **Disagreements resolved** | Any disagreements have been resolved and documented | ☐ |
| 80 | **Audit trail complete** | There is a complete audit trail from submission to final mark | ☐ |

#### E.7.3 Student Appeal Defensibility

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 81 | **Feedback explains the mark** | The feedback provided to the student explains the mark | ☐ |
| 82 | **Feedback refers to the rubric** | The feedback refers to the criteria in the rubric | ☐ |
| 83 | **Feedback is specific** | The feedback refers to specific aspects of the submission | ☐ |
| 84 | **Feedback is consistent with the mark** | The feedback is consistent with the mark awarded | ☐ |
| 85 | **Feedback is respectful** | The feedback addresses the work, not the person | ☐ |

---

### E.8 Disagreement Resolution

When markers disagree, the moderator should follow a structured resolution process.

#### E.8.1 The Disagreement Resolution Process

| Step | What to Do | Who |
|---|---|---|
| **1** | **Identify the disagreement** | The moderator identifies where the markers disagree — on the mark, the deduction, or the feedback | Moderator |
| **2** | **Review the rubric** | Both markers review the rubric and the Lecturer Marking Guide to ensure they are interpreting them in the same way | Markers |
| **3** | **Review the submission** | Both markers review the submission against the full-mark expectations and deduction triggers | Markers |
| **4** | **Discuss the disagreement** | Both markers discuss their reasoning, with reference to the rubric and the submission | Markers |
| **5** | **Reach consensus** | If possible, both markers reach consensus on the mark | Markers |
| **6** | **Escalate if necessary** | If consensus cannot be reached, the disagreement is escalated to a third marker or moderation panel | Moderator |
| **7** | **Record the decision** | The decision and its rationale are recorded for future calibration | Moderator |

#### E.8.2 Disagreement Resolution Checklist

| # | Check | What to Verify | ✓ |
|---|---|---|---|
| 86 | **Disagreement identified** | The specific point of disagreement has been identified | ☐ |
| 87 | **Rubric reviewed** | Both markers have reviewed the rubric and the Lecturer Marking Guide | ☐ |
| 88 | **Submission reviewed** | Both markers have reviewed the submission against the full-mark expectations and deduction triggers | ☐ |
| 89 | **Discussion held** | Both markers have discussed their reasoning | ☐ |
| 90 | **Consensus reached or escalated** | Consensus has been reached, or the disagreement has been escalated | ☐ |
| 91 | **Decision recorded** | The decision and its rationale have been recorded | ☐ |
| 92 | **Feedback updated** | The feedback has been updated to reflect the decision | ☐ |

#### E.8.3 Escalation Criteria

A disagreement should be escalated if:

| Criterion | Why |
|---|---|
| **The disagreement affects the grade** | A difference of a few marks may not affect the grade, but a difference that crosses a grade boundary must be resolved |
| **The disagreement affects multiple submissions** | If the markers disagree on a criterion that applies to many submissions, the disagreement should be resolved for the whole cohort |
| **The disagreement reflects a rubric ambiguity** | If the markers disagree because the rubric is ambiguous, the ambiguity should be resolved for future marking |
| **The disagreement reflects a marking error** | If one marker has made a marking error, the error should be corrected |

---

### E.9 Over-Marking and Under-Marking Indicators

This section identifies the indicators that may suggest over-marking or under-marking. Moderators should watch for these indicators during moderation.

#### E.9.1 Over-Marking Indicators

| Indicator | What It Suggests | What to Do |
|---|---|---|
| **Full marks awarded without evidence** | The marker may be awarding marks for effort rather than achievement | Review the submission against the full-mark expectations |
| **Deductions not applied where triggers are present** | The marker may be reluctant to deduct marks | Review the submission against the deduction triggers |
| **Feedback that is generic or unsupported** | The marker may not have engaged deeply with the submission | Review the feedback against the criterion |
| **Marks consistently higher than the moderation sample** | The marker may be over-marking relative to other markers | Compare the marking with other markers |
| **Marks clustered at the top of the range** | The marker may not be discriminating between levels of quality | Review the marking against the performance-level tables |

#### E.9.2 Under-Marking Indicators

| Indicator | What It Suggests | What to Do |
|---|---|---|
| **Deductions applied without justification** | The marker may be over-deducting | Review the deduction against the deduction triggers |
| **Full-mark expectations applied too strictly** | The marker may be interpreting the rubric too narrowly | Review the rubric and the Lecturer Marking Guide |
| **Feedback that is punitive rather than developmental** | The marker may be focusing on shortcomings rather than improvement | Review the feedback against the feedback voice |
| **Marks consistently lower than the moderation sample** | The marker may be under-marking relative to other markers | Compare the marking with other markers |
| **Marks clustered at the bottom of the range** | The marker may not be recognising quality | Review the marking against the performance-level tables |

---

### E.10 Moderation Report Template

After moderation is complete, the moderator should produce a moderation report. This report documents the moderation process and its outcomes.

#### E.10.1 Moderation Report Template

```
MODERATION REPORT

Subject: [Subject Name]
Subject Code: [Subject Code]
Assessment: [Assessment Title]
Assessment Type: [Mode | Format | Structure]
Total Marks: [Total Marks]
Moderation Date: [Date]
Moderator: [Name]

---

1. MODERATION SAMPLE

Number of submissions: [Number]
Number of markers: [Number]
Sample size: [Number or percentage]
Sample selection method: [Random / Stratified / All]

---

2. CONSISTENCY CHECKS

Within-marker consistency: [Pass / Concern]
Between-marker consistency: [Pass / Concern]
Cross-campus consistency (if applicable): [Pass / Concern]

Notes:
[Any notes on consistency]

---

3. DEDUCTION CHECKS

Deduction justification: [Pass / Concern]
Deduction consistency: [Pass / Concern]
Checklist-based deduction (if applicable): [Pass / Concern]

Notes:
[Any notes on deductions]

---

4. FEEDBACK CHECKS

Feedback quality: [Pass / Concern]
Feedback consistency: [Pass / Concern]
Feedback personalisation: [Pass / Concern]

Notes:
[Any notes on feedback]

---

5. BORDERLINE CHECKS

Borderline submissions identified: [Number]
Borderline submissions reviewed: [Number]
Borderline decisions consistent: [Pass / Concern]

Notes:
[Any notes on borderline decisions]

---

6. DEFENSIBILITY CHECKS

Mark defensibility: [Pass / Concern]
Process defensibility: [Pass / Concern]
Student appeal defensibility: [Pass / Concern]

Notes:
[Any notes on defensibility]

---

7. DISAGREEMENTS

Number of disagreements: [Number]
Number resolved: [Number]
Number escalated: [Number]

Notes:
[Any notes on disagreements]

---

8. OVER-MARKING / UNDER-MARKING

Over-marking indicators: [None / Some / Significant]
Under-marking indicators: [None / Some / Significant]

Notes:
[Any notes on over- or under-marking]

---

9. ACTIONS

Actions required: [List of actions]
Responsible person: [Name]
Deadline: [Date]

---

10. SIGN-OFF

Moderator signature: ______________________
Date: ______________________
```

---

**Total checks:** 92

---

# Appendix F — Glossary

### F.1 Purpose of This Appendix

This appendix defines the key terms used throughout LMS.md. It exists so that lecturers, moderators, and external examiners share a common vocabulary when discussing marking.

The glossary is organised into five sections:

| Section | Terms Covered |
|---|---|
| **F.2** | Assessment Terms — the language of assessment design |
| **F.3** | Marking Terms — the language of marking |
| **F.4** | Feedback Terms — the language of feedback |
| **F.5** | Process Terms — the language of the LMS.md generation process |
| **F.6** | Document Terms — the language of the Lecturer Marking Guide |

Each term is defined in the context of LMS.md, with a note on how it relates to the memorandum and rubric where relevant.

This glossary is not exhaustive. It covers the terms that are most likely to cause confusion. As LMS.md grows, and as lecturers encounter new terms in new memoranda, the glossary will grow with it.

---

### F.2 Assessment Terms

These terms describe the design and structure of an assessment — what is being assessed, how it is delivered, and how it relates to other assessments.

---

**Assessment**

The process of evaluating a student's knowledge, skills, or competencies against a set of criteria. An assessment may be formative (for learning) or summative (of learning). In LMS.md, "assessment" refers to the piece of work being marked — whether it is an assignment, test, exam, presentation, or portfolio.

---

**Assessment Materials**

The collective term for the documents a lecturer provides to LMS.md. Assessment materials may include:

- The assignment brief
- The rubric
- The memorandum
- Past examples
- Learning outcomes
- Assessment policies
- Moderation guidelines

Assessment materials are provided at **Intake** (see F.5).

---

**Assignment**

A format of assessment in which the student submits work for marking, usually outside of class time. An assignment may be theory-based (e.g., an essay), practical (e.g., a website), or mixed (e.g., a capstone project with a written report and a practical artefact).

In the three-dimension framework (Mode, Format, Structure — see Part 4), "Assignment" is a **format**.

---

**Brief (Assignment Brief)**

The document that tells the student what they are required to do. The brief typically includes the task, the requirements, the submission format, and the marking criteria. It may also include learning outcomes, referencing requirements, and assessment policies.

In LMS.md, the brief is an **assessment material** (see F.2). It is used at **Extraction** (see F.5) to identify the assessment type, submission requirements, and learning outcomes.

---

**Checklist-Based Marking**

A marking approach in which marks are allocated to specific, observable elements of a response. Each element either is present or is not, and the marks for that element are either awarded or not.

Example: "Correct declarations: 1 mark; Base fee assigned: 1 mark; Extra distance correctly calculated: 2 marks."

Checklist-based marking is common in practical assessments, especially programming and pseudocode, where each functional element can be independently verified.

Contrast with **Band-Based Marking** (see F.3).

---

**Continuous Assessment (PoE)**

A structure of assessment in which the student submits multiple parts over time, with each part building on the previous part. The parts are marked independently, but the assessment as a whole evaluates the student's ability to develop a project over time.

In the three-dimension framework (Mode, Format, Structure — see Part 4), "Continuous (PoE)" is a **structure**.

---

**Criterion**

A specific aspect of the assessment that is being evaluated. Each criterion has a weighting (the marks available) and a descriptor (what is being assessed).

Example: "Application of Theory (20 marks) — The student's ability to apply relevant theory to the case study."

In LMS.md, criteria are the units of marking. Each criterion is presented in the extended guide using the **Criterion-Level Marking Template** (see Appendix A).

---

**Exam**

A format of assessment in which the student completes work under time constraints, usually invigilated. An exam may be theory-based (e.g., an essay exam), practical (e.g., a coding exam), or mixed.

In the three-dimension framework (Mode, Format, Structure — see Part 4), "Exam" is a **format**.

---

**Format**

One of the three dimensions of assessment (see Part 4). The format describes how the assessment is delivered and submitted. The five formats are:

- Assignment
- Test
- Exam
- Presentation
- Portfolio

---

**Group Work**

A structure of assessment in which students work collaboratively. Group work may be assessed on the group's collective output, each student's individual contribution, or both.

In the three-dimension framework (Mode, Format, Structure — see Part 4), "Group" is a **structure**.

---

**Learning Outcomes**

The knowledge, skills, or competencies that the assessment is designed to evaluate. Learning outcomes are typically stated in the subject guide or the assessment brief.

In LMS.md, learning outcomes are used at **Extraction** (see F.5) to understand the purpose of the assessment, and at **Inference** (see F.5) to inform the full-mark expectations.

---

**Memorandum**

A document that tells the marker what is correct and what marks to award for what content. A memorandum may include:

- Model answers
- Mark allocations
- Performance-level descriptors (band-based)
- Checklist items (checklist-based)
- References to learning units or page numbers

In LMS.md, the memorandum is an **optional assessment material** (see F.2). Where it is provided, it is used at **Extraction** and **Inference** (see F.5) to inform the Lecturer Marking Guide. Where it is not provided, the Lecturer Marking Guide is generated from the rubric and other materials alone.

The Lecturer Marking Guide does not replace the memorandum. It **complements** it (see Appendix A, Section A.4).

---

**Mode**

One of the three dimensions of assessment (see Part 4). The mode describes what is being assessed. The three modes are:

- Theory
- Practical
- Mixed

---

**Portfolio (PoE)**

A format of assessment in which the student submits a collection of work, often developed over time. A portfolio may include assignments, artefacts, reflections, and evidence of progression.

In the three-dimension framework (Mode, Format, Structure — see Part 4), "Portfolio" is a **format**. It is often combined with "Continuous (PoE)" as a **structure**.

---

**Presentation**

A format of assessment in which the student delivers content orally, usually with visual aids. A presentation may be individual or group, and may be assessed on delivery, content, visual aids, and engagement.

In the three-dimension framework (Mode, Format, Structure — see Part 4), "Presentation" is a **format**.

---

**Rubric**

A document that defines the criteria being assessed and the marks available for each criterion. A rubric may be analytic (each criterion is marked separately) or holistic (the submission is marked as a whole).

In LMS.md, the rubric is a **required assessment material** (see F.2). It is used at **Extraction** (see F.5) to identify the criteria and weightings.

---

**Standalone**

A structure of assessment in which the assessment is independent of other assessments. The student's submission is marked on its own merits, without reference to previous or future submissions.

In the three-dimension framework (Mode, Format, Structure — see Part 4), "Standalone" is a **structure**.

---

**Structure**

One of the three dimensions of assessment (see Part 4). The structure describes how the assessment relates to other assessments and to other students. The four structures are:

- Standalone
- Continuous (PoE)
- Group
- Individual

---

**Test**

A format of assessment in which the student completes work under time constraints, usually shorter than an exam. A test may be theory-based (e.g., a multiple-choice test), practical (e.g., a coding test), or mixed.

In the three-dimension framework (Mode, Format, Structure — see Part 4), "Test" is a **format**.

---

**Weighting**

The marks available for a criterion. The weighting determines how much the criterion contributes to the total mark.

Example: "Application of Theory (20 marks)" — the criterion is worth 20 marks out of the total.

In LMS.md, the weighting is copied from the rubric and recorded in the **Criterion-Level Marking Template** (see Appendix A).

---

### F.3 Marking Terms

These terms describe the process of awarding marks — how marks are allocated, how deductions are applied, and how borderline decisions are made.

---

**Band-Based Marking**

A marking approach in which marks are awarded according to performance levels (bands). Each band describes a level of quality, and the marker selects the band that best describes the submission.

Example: "5 marks: relevant theory included, described in detail, and correctly described without errors. 3-4 marks: relevant theory selected, correctly described, but contains some minor errors or omissions. 1-2 marks: theory not well-selected, largely incorrect."

Band-based marking is common in theory assessments, especially essays and reports, where the quality of a response is evaluated holistically.

Contrast with **Checklist-Based Marking** (see F.2).

---

**Borderline**

A submission whose mark falls at or near a grade boundary. Borderline submissions require particular care, because small differences in marking can change the grade.

In LMS.md, borderline decisions are addressed in the **Moderation Guide** (see Part 3, Section 3.7) and the **Moderation Checklist** (see Appendix E).

---

**Criterion Weighting**

The marks available for a criterion. The weighting determines how much the criterion contributes to the total mark.

Example: "Application of Theory (20 marks)" — the criterion is worth 20 marks out of the total.

In LMS.md, the weighting is copied from the rubric and recorded in the **Criterion-Level Marking Template** (see Appendix A).

---

**Deduction**

The marks subtracted from a criterion because the submission does not fully meet the criterion. Deductions are applied according to the **Deduction Framework** (see Part 3, Section 3.5) and the **Deduction Conventions** (see Part 5, Section 5.3).

---

**Deduction Band**

One of the levels in the deduction framework:

- **Full Marks** — criterion fully met
- **Minor Deduction** — criterion largely met, with small gaps
- **Moderate Deduction** — criterion partially met, with noticeable shortcomings
- **Major Deduction** — criterion barely met, with significant shortcomings
- **Zero** — criterion not met

---

**Deduction Convention**

The institutional convention for how deductions are expressed. Deduction conventions may be:

- **Fixed ranges** — e.g., minor –5% to –20%, moderate –20% to –50%, major –50% to –90%
- **Descriptive bands** — e.g., "minor deduction — criterion largely met with small gaps"
- **Checklist-based** — e.g., "the deduction is the marks allocated to the missing item"

Deduction conventions are configured at **Checkpoint 1** and **Checkpoint 2** (see Part 2).

---

**Deduction Trigger**

A specific, observable feature of a submission that justifies a deduction. Deduction triggers are defined for each criterion in the **Criterion-Level Marking Template** (see Appendix A).

Example: "Moderate Deduction: Theories mainly described rather than applied; weak links between theory and case."

Deduction triggers are the basis for consistent marking. Without them, deductions are subjective.

---

**Full-Mark Expectation**

A description of what excellent work looks like for a criterion. Full-mark expectations are defined for each criterion in the **Criterion-Level Marking Template** (see Appendix A).

Example: "Multiple relevant theories applied; theory accurately explained; theory connected directly to the case; application demonstrates insight."

Full-mark expectations are used to calibrate marking — the marker compares the submission against the expectation to determine which deduction band applies.

---

**Marking Scale**

The range and format of marks used in the assessment. Marking scales may be:

- **0–100** (percentage)
- **0–10** (raw marks)
- **A–F** (grade)
- **Pass/Fail** (binary)

The marking scale is configured at **Checkpoint 1** (see Part 2).

---

**Moderation**

The process of reviewing marking to ensure that it is consistent, fair, and defensible. Moderation may be performed by a second marker, a moderator, or an external examiner.

In LMS.md, moderation is supported by the **Moderation Guide** (see Part 3, Section 3.7) and the **Moderation Checklist** (see Appendix E).

---

**Second Marker**

A lecturer who reviews the marking of another lecturer to verify that it is consistent and defensible. The second marker may review a sample of submissions or all submissions.

In LMS.md, second marking is one of the **Moderation Requirements** (see Part 5, Section 5.6).

---

**Zero-Mark Condition**

A specific condition under which a criterion is awarded 0 marks. Zero-mark conditions are defined for each criterion in the **Criterion-Level Marking Template** (see Appendix A).

Example: "No theory referenced; theory entirely irrelevant; no attempt at application."

Zero-mark conditions are reserved for cases where the criterion is not met at all — not for cases where it is partially met.

---

### F.4 Feedback Terms

These terms describe the feedback provided to students — its tone, structure, and content.

---

**Criterion-Specific Feedback**

Feedback that is specific to a criterion, rather than generic. Criterion-specific feedback tells the student what they did well, what they did not do well, and what they should do differently — all in relation to the specific criterion.

Example: "The enquiry form captures information successfully; however, greater evidence of input processing and response generation was required."

Contrast with **Generic Feedback** (see F.4).

---

**Feedback Bank**

A collection of reusable feedback comments, organised by criterion and performance level. The feedback bank is part of the **Lecturer Marking Guide** (see Part 3, Section 3.6 and Appendix D).

The feedback bank saves marking time and ensures consistency across submissions.

---

**Feedback Voice**

The consistent style in which feedback is written — its tone, delivery, language, person, and directness. The feedback voice is configured at **Checkpoint 1** (see Part 5, Section 5.4).

The feedback voice may be:

- **Formal Academic** — formal tone, detailed paragraphs, academic language
- **Developmental** — encouraging tone, structured sections, plain English
- **Direct and Concise** — direct tone, concise bullet points, plain English
- **Supportive** — encouraging tone, narrative, student-friendly
- **Technical** — neutral tone, detailed paragraphs, technical language
- **Balanced** — balanced tone, structured sections, plain English

The lecturer may also provide sample comments to infer a custom feedback voice.

---

**Generic Feedback**

Feedback that is not specific to a criterion — for example, "Good work" or "Needs improvement." Generic feedback is not useful to students because it does not tell them what they did well or what they should do differently.

LMS.md aims to eliminate generic feedback by providing **criterion-specific feedback** (see F.4) for every criterion.

---

**Performance Level**

A level of quality in a submission, used to select the appropriate feedback comment. The five performance levels are:

- **Strong Performance** — meets or exceeds full-mark expectations
- **Meets Expectations** — meets the criterion with minor shortcomings
- **Minor Improvements Required** — functional but with noticeable gaps
- **Significant Improvements Required** — major shortcomings
- **Insufficient Evidence** — no meaningful evidence of the criterion

Performance levels are used in the **Feedback Bank** (see Appendix D) and the **Performance Level Tables** (see Appendices B and C).

---

**Personalisation (of Feedback)**

The process of adapting a feedback comment to the specific submission. Personalisation may involve:

- Adding a specific example from the submission
- Adding a specific suggestion for improvement
- Adjusting the tone to match the student's level
- Combining multiple comments

The feedback bank provides **reusable** comments. Personalisation makes them **specific** to the student.

---

### F.5 Process Terms

These terms describe the LMS.md generation process — the stages from intake to output.

---

**Checkpoint**

A point in the generation process at which the lecturer confirms or corrects the system's understanding before proceeding. There are three checkpoints:

- **Checkpoint 1 — Intake Confirmation** — confirms what materials have been received and what is missing
- **Checkpoint 2 — Evidence Gate** — confirms the evidence map, full-mark expectations, deduction triggers, and institutional configuration
- **Checkpoint 3 — Output Validation** — confirms the Lecturer Marking Guide is accurate, complete, and usable

Checkpoints are described in Part 2 (Sections 2.3, 2.6, and 2.8).

---

**Evidence Gate**

The second checkpoint (Checkpoint 2) in the generation process. The Evidence Gate is where the lecturer confirms the evidence map, full-mark expectations, deduction triggers, and institutional configuration before the Lecturer Marking Guide is generated.

The Evidence Gate is described in Part 2, Section 2.6.

---

**Extraction**

The stage in the generation process at which the system identifies the criteria, weightings, learning outcomes, submission requirements, and assessment type from the assessment materials. Extraction is described in Part 2, Section 2.4.

---

**Generation**

The stage in the generation process at which the system produces the Lecturer Marking Guide. Generation is described in Part 2, Section 2.7.

---

**Inference**

The stage in the generation process at which the system derives the evidence map, full-mark expectations, deduction triggers, and feedback comments — and flags any elements that cannot be inferred confidently. Inference is described in Part 2, Section 2.5.

---

**Intake**

The stage in the generation process at which the lecturer provides assessment materials and preferences. Intake is described in Part 2, Section 2.2.

---

**Output**

The stage in the generation process at which the Lecturer Marking Guide is exported in the requested format(s). Output is described in Part 2, Section 2.9.

---

**Validation**

The third checkpoint (Checkpoint 3) in the generation process. Validation is where the lecturer confirms the Lecturer Marking Guide is accurate, complete, and usable before it is exported. Validation is described in Part 2, Section 2.8.

---

### F.6 Document Terms

These terms describe the documents produced by LMS.md — the Lecturer Marking Guide and its components.

---

**Core Table**

The compact, 1-page printable version of the Lecturer Marking Guide. The core table has seven columns:

- **#** — criterion number
- **Criterion** — criterion name
- **Where to Look** — evidence locations
- **Full Marks** — what earns full marks
- **Deduct Marks When** — deduction triggers
- **Typical Feedback Comment** — reusable feedback
- **Marks** — weighting

The core table is designed to be printed and kept on the desk while marking. It is described in Part 3, Section 3.2.

---

**Extended Guide**

The full, screen-based version of the Lecturer Marking Guide. The extended guide contains:

- Assessment overview
- Evidence map
- Criterion-level marking guidance (using the Criterion-Level Marking Template — see Appendix A)
- Deduction framework
- Feedback bank
- Moderation guide
- Quality assurance checks
- Memorandum guidance

The extended guide is described in Part 3, Section 3.4.

---

**Lecturer Marking Guide**

The primary output artefact of LMS.md. The Lecturer Marking Guide is a structured, criterion-by-criterion document that helps a lecturer understand the rubric more deeply, know where to look for evidence, recognise what justifies a deduction, and provide consistent, criterion-specific feedback.

The Lecturer Marking Guide is produced in two formats: the **Core Table** (see F.6) and the **Extended Guide** (see F.6).

---

**Supplemental Page**

The second page of the printed output. The supplemental page provides context, framing, and additional guidance that does not fit in the core table. It may include:

- Assessment overview
- Marking guidance
- Feedback framing
- Memorandum guidance
- Moderation notes
- Quality assurance checks
- Assessment-specific notes

The supplemental page is described in Part 3, Section 3.3.

---

### F.7 Terms from Memoranda

These terms are commonly used in memoranda and may appear in the Lecturer Marking Guide. They are defined here so that lecturers, moderators, and external examiners share a common understanding.

---

**Application and Analysis**

A common criterion in theory assessments. It refers to the student's ability to apply theoretical concepts to a scenario and analyse the results.

In band-based marking, the application and analysis mark is often awarded separately from the theoretical content mark:

- **Theoretical Content** — how accurately the theory is described
- **Application and Analysis** — how well the theory is applied to the scenario

Example from the Business Management memorandum:

> "Application and analysis: 5 marks. 0-1 marks: the theory and the facts from the scenario are discussed separately and there is no attempt to relate the theory to the facts from the scenario. 2-3 marks: there is some attempt to integrate the theory and the facts from the scenario. 4-5 marks: the theory and facts from the scenario are discussed as an integrated whole."

---

**Model Answer**

A complete, correct answer to an assessment question. Model answers may be provided in the memorandum to show the marker what a full-mark response looks like.

In LMS.md, model answers are used to calibrate the **Full-Mark Expectations** and **Common Student Errors** (see Appendix A).

---

**Mark Allocation**

The breakdown of marks across criteria or sub-questions. Mark allocations may be provided in the rubric, the memorandum, or both.

Example from the Programming Logic and Design memorandum:

> "Correct declarations: 1 mark; Base fee assigned: 1 mark; Extra distance correctly calculated: 2 marks."

In LMS.md, mark allocations are used to populate the **Weighting** and **Deduction Triggers** in the Criterion-Level Marking Template (see Appendix A).

---

**Theoretical Content**

A common criterion in theory assessments. It refers to the accuracy and completeness of the theory described in the student's response.

In band-based marking, the theoretical content mark is often awarded separately from the application and analysis mark:

- **Theoretical Content** — how accurately the theory is described
- **Application and Analysis** — how well the theory is applied to the scenario

Example from the Business Management memorandum:

> "Theoretical Content: 5 marks. 1-2 marks: the theory has not been well-selected, for example, irrelevant theory may have been included. 3-4 marks: relevant theory selected, theory is correctly described, but contains some minor errors or omissions. 5 marks: relevant theory included, is described in detail and is correctly described without errors."

---

**Total terms defined:** 53

---

# The Back Matter

## Version History and References

### Version History

| Version | Date | Changes |
|---|---|---|
| **1.0** | [30 November 2026] | Initial draft — Parts 1–7 and Appendices A–F |
| **2.0** | [9 December 2026] | Revised Part 1 (Section 1.5), revised Part 7 (Section 7.2), added Section 1.7, added self-study framing to Appendix D |
| **3.0** | [11 December 2026] | Compiled document — all 7 Parts and 6 Appendices in a single document; consistency pass completed (Step 1 and Step 2) |
| **4.0** | [11 December 2026] | Final revision — Part 7 reordered, references added, Back Matter compiled |

### References

| # | Reference | 
|---|---|
| 1 | **ARS.md** — Sookha, J. (2026) *ARS.md: Assessment Review Specification Framework*. Available at: https://github.com/jesselsookha/ARS (Accessed: 9 December 2026). |
| 2 | **Boud & Molloy (2013)** — Boud, D. and Molloy, E. (2013) *Feedback in Higher and Professional Education: Understanding it and doing it well*. London: Routledge. |
| 3 | **Hattie & Timperley (2007)** — Hattie, J. and Timperley, H. (2007) 'The Power of Feedback', *Review of Educational Research*, 77(1), pp. 81–112. |
| 4 | **Nicol & Macfarlane-Dick (2006)** — Nicol, D.J. and Macfarlane-Dick, D. (2006) 'Formative assessment and self-regulated learning: a model and seven principles of good feedback practice', *Studies in Higher Education*, 31(2), pp. 199–218. |
| 5 | **Lightbox 2** — Dhakar, L. (n.d.) *Lightbox2*. Available at: https://lokeshdhakar.com/projects/lightbox2/ (Accessed: [date]). |
| 6 | **Leaflet.js** — Agafonkin, V. (n.d.) *Leaflet: a JavaScript library for interactive maps*. Available at: https://leafletjs.com/ (Accessed: 30 November 2026). |
| 7 | **OpenStreetMap** — OpenStreetMap contributors (n.d.) *OpenStreetMap*. Available at: https://www.openstreetmap.org/ (Accessed: 30 November 2026). |
| 8 | **Google Maps API** — Google (n.d.) *Google Maps Platform*. Available at: https://developers.google.com/maps (Accessed: 30 November 2026). |
