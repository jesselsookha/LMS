# Part 7 — The Universal Prompt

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
