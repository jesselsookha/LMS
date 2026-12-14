# Part 5 — Institutional Configuration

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
