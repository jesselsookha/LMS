# LMS.md — Lecturer Marking Specification Framework

A documentation site and prompt generator for lecturers who want to produce consistent, defensible marking guides from their assessment rubrics.

## What This Repository Contains

| Directory | Purpose |
|---|---|
| `docs/` | The LMS.md documentation source (Markdown) |
| `form/` | The online prompt generator (HTML/CSS/JS) |
| `mkdocs.yml` | MkDocs configuration |

## Local Development

```bash
# Install dependencies
pip install mkdocs-material

# Serve locally
mkdocs serve
# Open http://127.0.0.1:8000

# Build
mkdocs build
```

## Deployment

```bash
mkdocs gh-deploy
```

The site is published to `https://jesselsookha.github.io/LMS/` and the form to `https://jesselsookha.github.io/LMS/form/`.

## Related Projects

- [ARS.md](https://github.com/jesselsookha/ARS) — Assessment Review Specification for AI-assisted marking
