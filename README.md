# LMS.md — Lecturer Marking Specification Framework

**A framework for producing consistent, evidence-based marking guides from assessment rubrics.**

---

## The Problem

Rubrics tell lecturers *what* to assess, but not *how* to assess it consistently.

Two lecturers reading the same rubric may award different marks for the same submission. One marker applies a deduction; another does not. One provides detailed feedback; another provides a single sentence. Without a shared understanding of what to look for, where to look for it, and what justifies a deduction, marking becomes inconsistent — and difficult to defend.

This problem becomes sharper when:
- The assessment is **open-ended** (programming with variations, research essays, case studies)
- The rubric leaves **room for interpretation**
- Multiple markers are involved, or the same subject is taught **across campuses**
- The memorandum does **not** provide detailed marking guidance

## The Solution: LMS.md

**LMS.md** is a **generator specification**. When applied to assessment materials, it produces a **Lecturer Marking Guide** — a structured, criterion-by-criterion document that helps a lecturer:

- Understand the rubric more deeply
- Know where to look for evidence
- Recognise what justifies a deduction
- Provide consistent, criterion-specific feedback

LMS.md is **not** a marking tool. It does not mark student work, assign grades, or replace the lecturer's judgment. It is a framework that makes marking **more consistent, more transparent, and more defensible**.

---

## How It Fits Into Your Marking Workflow

```
┌─────────────────────┐
│  You prepare your   │
│  assessment         │
│  materials          │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Generate a prompt  │   ← Use the online form or Part 7
│  (customised to     │
│  your assessment)   │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Start an AI chat   │
│  Upload LMS.md      │
│  + your prompt      │
│  + your materials   │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  AI confirms its    │
│  understanding      │
│  (3 checkpoints)    │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Lecturer Marking   │
│  Guide is generated │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  You review, refine │
│  and use the guide  │
│  to mark            │
└─────────────────────┘
```

**The Lecturer Marking Guide is a one-time investment.** Once generated, it can be used across the entire cohort, shared with co-markers, and carried forward to the next semester with minimal edits.

---

## Who Is This For?

- **Lecturers** who want to mark more consistently, especially for open-ended assessments
- **Course coordinators** who want to align marking across multiple markers or campuses
- **Moderators** who need a documented record of what was looked for and why deductions were applied
- **Assessment designers** who want to check that their rubric can actually be marked consistently

---

## What's in This Repository

| File / Folder | Purpose |
|---|---|
| `docs/` | The LMS.md documentation source — Parts 1–7 and Appendices A–F |
| `docs/downloads/` | Downloadable files — the compiled LMS.md (V4) and prompt variants |
| `form/` | The online prompt generator (HTML/CSS/JS) |
| `mkdocs.yml` | MkDocs configuration |
| `README.md` | This file |
| `LICENSE` | Creative Commons Attribution-NoDerivatives 4.0 |

---

## Two Ways to Get Started

### Option 1 — Read the Documentation

Visit **[jesselsookha.github.io/LMS](https://jesselsookha.github.io/LMS/)** to read the full framework.

The documentation is organised into seven Parts and six Appendices:

| Part | Purpose |
|---|---|
| **Part 1 — Foundations** | What LMS.md is, who it is for, and when it is needed |
| **Part 2 — The Generation Process** | The seven-stage process for producing a Lecturer Marking Guide |
| **Part 3 — The Marking Specification Structure** | The structure of the guide — core table, supplemental page, extended guide |
| **Part 4 — Assessment Type Guidance** | Guidance for theory, practical, and mixed assessments |
| **Part 5 — Institutional Configuration** | Marking scales, deduction conventions, feedback voice, referencing, moderation |
| **Part 6 — Worked Examples** | Six worked examples demonstrating the framework in practice |
| **Part 7 — The Universal Prompt** | The prompt for initiating a conversation with an AI assistant |

### Option 2 — Generate a Prompt

Visit **[jesselsookha.github.io/LMS/form/](https://jesselsookha.github.io/LMS/form/)** to generate a customised prompt for your assessment.

The form asks you to:
1. Select your assessment type (theory, practical, mixed)
2. Configure your preferences (marking scale, feedback voice, moderation, etc.)
3. Declare what materials you have available
4. Generate a prompt that you can copy into your conversation with an AI assistant

---

## Download LMS.md

The compiled framework (V4) is available for download:

**[Download LMS.md (V4)](https://jesselsookha.github.io/LMS/downloads/LMS-v4.md)**

Individual prompt variants are also available in the `docs/downloads/` folder.

---

## Privacy

**No data is transmitted to any server.** The prompt generator runs entirely in your browser. Form selections are saved to your local browser storage only. When you generate a prompt, the text is produced in-browser and copied or downloaded directly to your machine.

---

## A Note on Responsibility

The AI supports the assessment process, but **responsibility for teaching, assessment decisions, moderation, and final marks remains with the lecturer**. LMS.md simply ensures that the lecturer and the AI are working from the same understanding.

---

## Related Projects

**ARS.md** — Assessment Review Specification for AI-assisted marking.

ARS.md is a separate project that tells an AI how to act as a second marker or moderator. LMS.md and ARS.md are complementary: a detailed Lecturer Marking Guide produced via LMS.md can make the ARS.md conversation smoother, because much of the marking guidance is already documented.

- **Repository:** [github.com/jesselsookha/ARS](https://github.com/jesselsookha/ARS)
- **Project site:** [jesselsookha.github.io/ARS](https://jesselsookha.github.io/ARS/)

---

## About the Author

Developed by **Jessel Sookha**, Lecturer at Emeris.

This framework was built to solve a problem we kept running into in the lecturer's room: how to mark open-ended assessments consistently, defensibly, and fairly — without spending hours re-deriving the same guidance for every cohort.

**Email:** jsookha@emeris.ac.za

**LinkedIn:** [linkedin.com/in/jesselsookha](https://www.linkedin.com/in/jesselsookha)

---

## License

This work is licensed under a [Creative Commons Attribution-NoDerivatives 4.0 International License](https://creativecommons.org/licenses/by-nd/4.0/).

You are free to use, share, and reference this framework, provided you give appropriate credit. You may not publish modified versions of this work without permission.

---

*Developed for institutional use. If you adapt this framework for your own institution, please attribute the original.*
