# Part 2 — The Generation Process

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
