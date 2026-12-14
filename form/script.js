/* =============================================================================
   LMS.md Prompt Generator — Logic (Revised)
   ============================================================================= */

(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // Elements
  // ---------------------------------------------------------------------------
  const form = document.getElementById('prompt-form');
  const generateBtn = document.getElementById('generate-btn');
  const resetBtn = document.getElementById('reset-btn');
  const output = document.getElementById('output');
  const outputText = document.getElementById('output-text');
  const copyBtn = document.getElementById('copy-btn');
  const downloadBtn = document.getElementById('download-btn');
  const newBtn = document.getElementById('new-btn');
  const tooltip = document.getElementById('tooltip');
  const themeToggle = document.getElementById('theme-toggle');
  const progressFill = document.getElementById('progress-fill');
  const progressCount = document.getElementById('progress-count');
  const progressTotal = document.getElementById('progress-total');
  const formError = document.getElementById('form-error');

  // ---------------------------------------------------------------------------
  // Theme toggle
  // ---------------------------------------------------------------------------
  const savedTheme = localStorage.getItem('lms-theme') || 'light';
  document.body.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = document.body.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', next);
    updateThemeIcon(next);
    localStorage.setItem('lms-theme', next);
  });

  function updateThemeIcon(theme) {
    themeToggle.querySelector('.theme-toggle__icon').textContent = theme === 'dark' ? '☼' : '☾';
  }

  // ---------------------------------------------------------------------------
  // Required fields (11) — referencing-standard is optional for exams
  // ---------------------------------------------------------------------------
  const requiredFields = [
    'variant',
    'assessment-type',
    'assessment-format',
    'assessment-structure',
    'marking-scale',
    'deduction-conventions',
    'feedback-voice',
    'referencing-standard',
    'moderation-requirements',
    'output',
    'materials'
  ];

  const optionalFields = [
    'sample-feedback',
    'additional'
  ];

  const fieldMap = {
    'variant': 'field-variant',
    'assessment-type': 'field-assessment-type',
    'assessment-format': 'field-assessment-format',
    'assessment-structure': 'field-assessment-structure',
    'marking-scale': 'field-marking-scale',
    'deduction-conventions': 'field-deduction-conventions',
    'feedback-voice': 'field-feedback-voice',
    'referencing-standard': 'field-referencing-standard',
    'moderation-requirements': 'field-moderation-requirements',
    'output': 'field-output-preferences',
    'materials': 'field-materials',
    'sample-feedback': 'field-sample-feedback',
    'additional': 'field-additional'
  };

  progressTotal.textContent = requiredFields.length;

  function isFieldComplete(fieldName) {
    // Special case: referencing-standard is optional for exams
    if (fieldName === 'referencing-standard') {
      const format = form.elements['assessment-format']?.value;
      if (format === 'exam') return true;
    }

    const el = form.elements[fieldName];
    if (!el) return false;

    // Radio group
    if (el instanceof RadioNodeList || (el.length && el[0]?.type === 'radio')) {
      return Array.from(el).some(r => r.checked);
    }

    // Checkbox group
    if (el.length && el[0]?.type === 'checkbox') {
      return Array.from(el).some(c => c.checked);
    }

    // Single select / input
    return el.value && el.value.trim() !== '';
  }

  function isOptionalFieldComplete(fieldName) {
    const el = form.elements[fieldName];
    if (!el) return false;
    return el.value && el.value.trim() !== '';
  }

  function updateProgress() {
    let requiredCount = 0;

    requiredFields.forEach(fieldName => {
      const complete = isFieldComplete(fieldName);
      if (complete) requiredCount++;

      const item = document.querySelector(`.checklist__item[data-target="${fieldMap[fieldName]}"]`);
      if (item) {
        item.classList.toggle('checklist__item--complete', complete);
        const status = item.querySelector('.checklist__status');
        if (status) status.textContent = complete ? '✓' : '○';
      }
    });

    optionalFields.forEach(fieldName => {
      const complete = isOptionalFieldComplete(fieldName);
      const item = document.querySelector(`.checklist__item[data-target="${fieldMap[fieldName]}"]`);
      if (item) {
        item.classList.toggle('checklist__item--complete', complete);
        const status = item.querySelector('.checklist__status');
        if (status) status.textContent = complete ? '✓' : '○';
      }
    });

    progressCount.textContent = requiredCount;
    const percent = (requiredCount / requiredFields.length) * 100;
    progressFill.style.width = percent + '%';

    generateBtn.disabled = requiredCount !== requiredFields.length;
    formError.hidden = requiredCount === requiredFields.length;
  }

  // ---------------------------------------------------------------------------
  // Variant-specific guidance
  // ---------------------------------------------------------------------------
  function getVariantGuidance(variant) {
    const guidance = {
      general: '',
      theory: 'This is a theory-based assessment. Focus on cognitive evidence: arguments, analysis, use of sources, and academic writing. The Lecturer Marking Guide should help the marker evaluate the quality of written responses against the rubric, with particular attention to critical analysis, application of theory, and referencing.',
      practical: 'This is a practical assessment. Focus on the practical artefact — whether it works, whether it is fit for purpose, and whether it meets the requirements. The artefact may be code, a system, a design, a poster, a slide deck, a form, a checklist, or any other artefact intended to be used in a practical setting. The Lecturer Marking Guide should help the marker evaluate the artefact consistently against the rubric.',
      poe: 'This is a Portfolio of Evidence (PoE) assessment. The current part builds on the previous part(s). The Lecturer Marking Guide must account for progression, response to previous feedback, and consistency with the storyline. Focus on both the current submission and its relationship to the previous part(s).',
      exam: 'This is a time-constrained exam. Focus on accuracy, completeness, structure, and time management. The Lecturer Marking Guide should help the marker evaluate exam scripts consistently, with particular attention to the quality of answers under time constraints.',
      group: 'This is a group assessment. Focus on both the group\'s collective output and each student\'s individual contribution. The Lecturer Marking Guide should help the marker evaluate collaboration, individual accountability, and the quality of the group output.'
    };
    return guidance[variant] || '';
  }

  function getVariantOpening(variant) {
    const openings = {
      general: 'Your task is to help me generate a Lecturer Marking Guide for an assessment.',
      theory: 'Your task is to help me generate a Lecturer Marking Guide for a theory-based assessment.',
      practical: 'Your task is to help me generate a Lecturer Marking Guide for a practical assessment.',
      poe: 'Your task is to help me generate a Lecturer Marking Guide for a Portfolio of Evidence (PoE) assessment.',
      exam: 'Your task is to help me generate a Lecturer Marking Guide for a time-constrained exam.',
      group: 'Your task is to help me generate a Lecturer Marking Guide for a group assessment.'
    };
    return openings[variant] || openings.general;
  }

  // ---------------------------------------------------------------------------
  // Generate prompt
  // ---------------------------------------------------------------------------
  function generatePrompt() {
    const data = new FormData(form);

    const variant = data.get('variant') || 'general';
    const assessmentType = data.get('assessment-type') || '';
    const assessmentFormat = data.get('assessment-format') || '';
    const assessmentStructure = data.get('assessment-structure') || '';
    const markingScale = data.get('marking-scale') || '';
    const deductionConventions = data.get('deduction-conventions') || '';
    const feedbackVoice = data.get('feedback-voice') || 'developmental';
    const referencingStandard = data.get('referencing-standard') || '';
    const moderationRequirements = data.get('moderation-requirements') || '';
    const outputPreferences = data.getAll('output');
    const materials = data.getAll('materials');
    const sampleFeedback = (data.get('sample-feedback') || '').trim();
    const additional = (data.get('additional') || '').trim();

    const lines = [];

    // Opening
    lines.push('You are an experienced higher education lecturer, moderator, and assessment specialist.');
    lines.push('');
    lines.push(getVariantOpening(variant));
    lines.push('This guide will help me understand the rubric more deeply, know where to look for evidence, recognise what justifies a deduction, and provide consistent, criterion-specific feedback to students.');
    lines.push('');

    // Variant-specific guidance
    const variantGuidance = getVariantGuidance(variant);
    if (variantGuidance) {
      lines.push(variantGuidance);
      lines.push('');
    }

    lines.push('This is NOT a marking tool. You are not marking student work. You are helping me prepare to mark consistently.');
    lines.push('');
    lines.push('The framework for this process is LMS.md (Lecturer Marking Specification Framework, Version 4.0). I am providing LMS.md alongside this prompt. Please follow the process defined in LMS.md, including:');
    lines.push('');
    lines.push('- Part 2 — The Generation Process (Intake, Extraction, Inference, Checkpoints, Generation, Validation, Output)');
    lines.push('- Part 3 — The Marking Specification Structure (Core Table, Supplemental Page, Extended Guide)');
    lines.push('- Part 4 — Assessment Type Guidance (Mode, Format, Structure)');
    lines.push('- Part 5 — Institutional Configuration (Marking Scale, Deduction Conventions, Feedback Voice, Referencing, Moderation, Output Preferences)');
    lines.push('');
    lines.push('If you do not have access to LMS.md, please ask me to provide it before proceeding.');
    lines.push('');

    // Common process
    lines.push('Here is how the process works:');
    lines.push('');
    lines.push('1. INTAKE — I will provide assessment materials. These may include an assignment brief, a rubric, a memorandum, past examples, learning outcomes, assessment policies, or moderation guidelines. I may have all of these, some of these, or none of these. I will tell you what I have.');
    lines.push('');
    lines.push('2. CHECKPOINT 1 — INTAKE CONFIRMATION — You will confirm what you have received, what is missing, and what you intend to infer. I will confirm or correct before we proceed.');
    lines.push('');
    lines.push('3. EXTRACTION AND INFERENCE — You will identify the criteria, weightings, assessment type, and other structural elements. You will infer the evidence map, full-mark expectations, deduction triggers, and feedback comments. Where you cannot infer confidently, you will flag it.');
    lines.push('');
    lines.push('4. CHECKPOINT 2 — EVIDENCE GATE — You will present the evidence map, full-mark expectations, deduction triggers, and institutional configuration for my confirmation. I will confirm or correct before you generate the guide.');
    lines.push('');
    lines.push('5. GENERATION — You will produce the Lecturer Marking Guide, including the core table (1-page printable) and the extended guide (full screen version).');
    lines.push('');
    lines.push('6. CHECKPOINT 3 — OUTPUT VALIDATION — You will present the guide for my review. I will confirm or request corrections.');
    lines.push('');
    lines.push('7. OUTPUT — You will export the guide in the format(s) I request (Markdown, Word, Excel, or all).');
    lines.push('');

    // Configuration — integrated inline
    lines.push('The following configuration applies to this assessment:');
    lines.push('');
    lines.push(`- Assessment type: ${capitalize(assessmentType)}`);
    lines.push(`- Assessment format: ${capitalize(assessmentFormat)}`);
    lines.push(`- Assessment structure: ${capitalize(assessmentStructure)}`);
    lines.push(`- Marking scale: ${markingScale}`);
    lines.push(`- Deduction conventions: ${capitalize(deductionConventions)}`);
    lines.push(`- Feedback voice: ${capitalize(feedbackVoice)}`);
    lines.push(`- Referencing standard: ${capitalize(referencingStandard)}`);
    lines.push(`- Moderation requirements: ${capitalize(moderationRequirements)}`);
    lines.push(`- Output preferences: ${outputPreferences.map(capitalize).join(', ') || 'None specified'}`);
    lines.push(`- Materials available: ${materials.map(capitalize).join(', ') || 'None specified'}`);
    if (sampleFeedback) lines.push(`- Sample feedback: ${sampleFeedback}`);
    if (additional) lines.push(`- Additional preferences: ${additional}`);
    lines.push('');

    // Intake questions — adjusted to account for configuration
    lines.push('Before we begin, please acknowledge that you understand this process and that you will follow LMS.md. Then ask me:');
    lines.push('');
    lines.push('1. What assessment materials do I have? (List what I have, or say "none" if I have nothing.)');
    lines.push('2. Are the configuration values I have provided correct? (If not, I will correct them.)');
    lines.push('3. Do I have any sample feedback comments I would like you to match? (Paste them, or say "no.")');
    lines.push('');
    lines.push('Once I have answered these questions, proceed to Checkpoint 1 — Intake Confirmation.');

    outputText.value = lines.join('\n');
    output.hidden = false;
    output.scrollIntoView({ behavior: 'smooth' });
  }

  function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, ' ');
  }

  // ---------------------------------------------------------------------------
  // Event listeners
  // ---------------------------------------------------------------------------
  form.addEventListener('input', updateProgress);
  form.addEventListener('change', updateProgress);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    generatePrompt();
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    output.hidden = true;
    updateProgress();
    localStorage.removeItem('lms-form-state');
    form.scrollIntoView({ behavior: 'smooth' });
  });

  newBtn.addEventListener('click', () => {
    form.reset();
    output.hidden = true;
    updateProgress();
    localStorage.removeItem('lms-form-state');
    form.scrollIntoView({ behavior: 'smooth' });
  });

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(outputText.value);
      showTooltip('Copied!');
    } catch {
      outputText.select();
      document.execCommand('copy');
      showTooltip('Copied!');
    }
  });

  downloadBtn.addEventListener('click', () => {
    const blob = new Blob([outputText.value], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lms-prompt.txt';
    a.click();
    URL.revokeObjectURL(url);
    showTooltip('Downloaded!');
  });

  function showTooltip(message) {
    tooltip.textContent = message;
    tooltip.classList.add('tooltip--visible');
    setTimeout(() => {
      tooltip.classList.remove('tooltip--visible');
    }, 2000);
  }

  // ---------------------------------------------------------------------------
  // Persistence
  // ---------------------------------------------------------------------------
  function saveFormState() {
    const data = new FormData(form);
    const state = {};
    for (const [key, value] of data.entries()) {
      if (state[key]) {
        if (!Array.isArray(state[key])) state[key] = [state[key]];
        state[key].push(value);
      } else {
        state[key] = value;
      }
    }
    localStorage.setItem('lms-form-state', JSON.stringify(state));
  }

  function loadFormState() {
    const raw = localStorage.getItem('lms-form-state');
    if (!raw) return;
    try {
      const state = JSON.parse(raw);

      Object.keys(state).forEach(key => {
        if (key === 'materials' || key === 'output') {
          const values = Array.isArray(state[key]) ? state[key] : [state[key]];
          form.querySelectorAll(`input[name="${key}"]`).forEach(cb => {
            cb.checked = values.includes(cb.value);
          });
        } else if (key === 'assessment-type') {
          form.querySelectorAll('input[name="assessment-type"]').forEach(r => {
            r.checked = r.value === state[key];
          });
        } else {
          const el = form.elements[key];
          if (el) el.value = state[key];
        }
      });

      updateProgress();
    } catch (e) {
      // Ignore invalid state
    }
  }

  form.addEventListener('change', saveFormState);
  form.addEventListener('input', saveFormState);

  // ---------------------------------------------------------------------------
  // Initialise
  // ---------------------------------------------------------------------------
  loadFormState();
  updateProgress();

})();