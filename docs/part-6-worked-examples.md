# Part 6 — Worked Examples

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
