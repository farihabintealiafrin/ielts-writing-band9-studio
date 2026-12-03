# IELTS Writing Band 9 Studio

A self-contained, interactive study app and guide for **IELTS Academic Writing Task 1 & Task 2**, built for candidates aiming at **Band 8.5–9.0**.

## Open it now (no install, no build)

1. Download or clone this repository.
2. Double-click **`index.html`**. It opens in any modern browser (Chrome, Edge, Firefox, Safari) and works offline.

That's it: plain HTML, CSS and JavaScript, with no dependencies and no build step.

Prefer reading? Open **[`IELTS_Band9_Study_Guide.md`](IELTS_Band9_Study_Guide.md)**. It has the same content as a single document.

## What's inside

| Section | What you get |
|---|---|
| **Band 9 Scoring Blueprint** | Band 7 vs 8 vs 9 for TA/TR, CC, LR and GRA, and the practical moves that lift your score |
| **General Rules** | Timing (20/40 min), word targets (165–190 / 270–300), why overviews are mandatory, avoiding memorised openers, natural variety, the final self-edit |
| **Task 1 (9 types)** | Line, dynamic bar, static bar, pie, table, mixed, man-made process, natural cycle, maps. Each has an in-app SVG visual, a step-by-step analysis, a grouping strategy, outlier guidance, a Band 9 model with clickable sentence notes, collocations and starters |
| **Task 2 (5 types)** | Opinion, discussion, advantages/disadvantages, causes/problems & solutions, two-part. Each has a prompt, a paragraph blueprint, a Band 9 model essay with TR/CC/LR/GRA commentary, phrasing and pitfalls |
| **Vocabulary & Grammar Bank** | Searchable: trends, approximation, comparison, process/map language, six IELTS themes, hedging, inversion, conditionals, relative and participle clauses, concessions |
| **Practice & Self-Grading** | Pick any prompt, run a 20/40/60-minute timer, write in a distraction-free editor with a live word count that flags under or over length, then use the self-check rubric, the automatic draft analyser and a side-by-side model comparison |
| **Common Errors** | 12 errors that cap writers at Band 6–7, each with a before/after rewrite, plus a list of banned phrases with alternatives |
| **Exam-Day Quick Reference** | A one-screen, printable cheat sheet (use **Print / save as PDF**) |

### Practice workspace tips
- **Auto-save:** your draft, rubric ticks and timer are stored in your browser's `localStorage`. If you refresh or close the tab mid-attempt, the timer keeps counting down from where it was.
- **Focus mode** hides everything except the prompt, timer and editor. Press **Esc** to exit.
- Spell-check is off, as in the computer-delivered exam.
- Drafts stay on your device in the browser you used. Use **Download .txt** to keep a copy.

## Deploy to GitHub Pages
Go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, pick the branch and `/ (root)`, then save. The site is served as-is.

## Editing content
All content lives in `js/data-guide.js`, `js/data-task1.js` and `js/data-task2.js`. After editing, regenerate the Markdown guide with:

```bash
node scripts/build-guide.js
```

The script also checks that every model answer is within its target word range.

---
*Task 1 data is illustrative and was written for practice. Band descriptor wording is paraphrased for study. IELTS is a registered trademark of its owners; this project has no affiliation with them.*
