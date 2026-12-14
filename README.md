# LMS.md — Lecturer Marking Specification Framework

A framework and prompt generator for lecturers who want to produce consistent, evidence-based marking guides from their assessment rubrics.

## What This Project Is

LMS.md is a **generator specification** — it helps lecturers produce a **Lecturer Marking Guide** from their assessment materials. It is not a marking tool, a memorandum, or a replacement for the rubric. It is a framework that makes marking more consistent, more transparent, and more defensible.

The framework is documented in full at **[jesselsookha.github.io/LMS](https://jesselsookha.github.io/LMS/)**.

## What This Repository Contains

| Directory / File | Purpose |
|---|---|
| `docs/` | The LMS.md documentation source (Markdown) — split into Parts and Appendices |
| `docs/downloads/` | Downloadable files — the compiled LMS.md (V4) and prompt variants |
| `form/` | The online prompt generator (HTML/CSS/JS) |
| `mkdocs.yml` | MkDocs configuration |
| `README.md` | This file |

## Quick Start

### Read the Documentation

Open **[jesselsookha.github.io/LMS](https://jesselsookha.github.io/LMS/)** to read the full framework.

### Generate a Prompt

Open **[jesselsookha.github.io/LMS/form/](https://jesselsookha.github.io/LMS/form/)** to generate a customised prompt for your assessment.

### Download LMS.md

Download the compiled framework from **[jesselsookha.github.io/LMS/downloads/LMS-v4.md](https://jesselsookha.github.io/LMS/downloads/LMS-v4.md)**.

## Local Development

```bash
# Install dependencies
pip install mkdocs-material mkdocs-extrafiles

# Serve locally
mkdocs serve
# Open http://127.0.0.1:8000

# Build
mkdocs build
```

## Deployment 

```bash
mkdocs gh-deploy --force
```

The site is published to `https://jesselsookha.github.io/LMS/` and the form to `https://jesselsookha.github.io/LMS/form/`.

## Related Projects

[ARS.md](https://jesselsookha.github.io/ARS/index.html) — Assessment Review Specification for AI-assisted marking