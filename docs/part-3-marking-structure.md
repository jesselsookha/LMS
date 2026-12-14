# Part 3 — The Marking Specification Structure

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
