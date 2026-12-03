#!/usr/bin/env node
/*
 * Generates IELTS_Band9_Study_Guide.md from the same data files the web app uses,
 * so the app and the Markdown guide never drift apart.
 *   Usage: node scripts/build-guide.js
 */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');

var root = path.join(__dirname, '..');
var ctx = { window: {} };
vm.createContext(ctx);
['js/data-guide.js', 'js/data-task1.js', 'js/data-task2.js'].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
});
var G = ctx.window.GUIDE, T1 = ctx.window.TASK1, T2 = ctx.window.TASK2;

var T1_LINE = 'Summarise the information by selecting and reporting the main features, and make comparisons where relevant.';
function wc(t) { return t.trim().split(/\s+/).filter(function (w) { return /[A-Za-z0-9]/.test(w); }).length; }
function cell(s) { return String(s).replace(/\|/g, '\\|').replace(/\n/g, ' '); }
function table(head, rows) {
  return '| ' + head.map(cell).join(' | ') + ' |\n|' + head.map(function () { return '---'; }).join('|') + '|\n' +
    rows.map(function (r) { return '| ' + r.map(cell).join(' | ') + ' |'; }).join('\n') + '\n';
}
function quote(text) { return text.split('\n').map(function (l) { return '> ' + l; }).join('\n'); }
function slug(s) { return s.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-'); }

function visualMd(v) {
  switch (v.type) {
    case 'line':
      return '**' + v.title + '** (' + v.yLabel + ')\n\n' + table([''].concat(v.xLabels), v.series.map(function (s) { return [s.name].concat(s.values); }));
    case 'bar':
      return '**' + v.title + '** (' + v.yLabel + ')\n\n' + table([''].concat(v.categories), v.series.map(function (s) { return [s.name].concat(s.values); }));
    case 'pie':
      var labels = v.pies[0].slices.map(function (s) { return s.label; });
      return '**' + v.title + '**\n\n' + table(['Category'].concat(v.pies.map(function (p) { return p.title + ' (%)'; })), labels.map(function (l) {
        return [l].concat(v.pies.map(function (p) { return p.slices.filter(function (s) { return s.label === l; })[0].value; }));
      }));
    case 'table':
      return '**' + v.title + '**\n\n' + table(v.columns, v.rows);
    case 'mixed':
      return v.parts.map(visualMd).join('\n');
    case 'process':
      return '**' + v.title + '**\n\n' + v.stages.map(function (s, i) { return (i + 1) + '. **' + s.title + '** — ' + s.detail; }).join('\n') +
        (v.byproduct ? '\n\nBy-product (from stage ' + (v.byproduct.from + 1) + '): ' + v.byproduct.text : '') + '\n';
    case 'cycle':
      return '**' + v.title + '** (cyclical — stage 5 leads back to stage 1)\n\n' + v.stages.map(function (s, i) { return (i + 1) + '. **' + s.title + '** — ' + s.detail; }).join('\n') +
        (v.center ? '\n\nCentre of diagram: ' + v.center : '') + '\n';
    default: return '';
  }
}

var md = [];
function out(s) { md.push(s == null ? '' : s); }

out('# IELTS Academic Writing — Band 9 Study Guide (Task 1 & Task 2)');
out();
out('> A complete, self-contained guide for candidates aiming at Band 8.5–9.0. Every rule, model answer and checklist is explained so you can study independently. This file is generated from the same content as the interactive web app (`index.html`) — open the app for the drawn visuals, clickable sentence annotations and the timed practice workspace.');
out();
out('*All data in the Task 1 prompts is illustrative, created for practice. Band descriptor wording is paraphrased for study purposes.*');
out();
out('## Contents');
out();
out('1. [Band 9 Scoring Blueprint & General Rules](#1-band-9-scoring-blueprint--general-rules)');
out('2. [Task 1 — Every Visual & Diagram Type](#2-task-1--every-visual--diagram-type)');
T1.forEach(function (t, i) { out('   - 2.' + (i + 1) + ' [' + t.title + '](#' + slug('2.' + (i + 1) + ' ' + t.title) + ')'); });
out('3. [Task 2 — Every Essay Type](#3-task-2--every-essay-type)');
T2.forEach(function (t, i) { out('   - 3.' + (i + 1) + ' [' + t.title + '](#' + slug('3.' + (i + 1) + ' ' + t.title) + ')'); });
out('4. [Collocations, Vocabulary & Grammar Bank](#4-collocations-vocabulary--grammar-bank)');
out('5. [Practice & Self-Grading Rubric](#5-practice--self-grading-rubric)');
out('6. [Common Errors & Overused Phrases](#6-common-errors--overused-phrases)');
out('7. [Exam-Day Quick Reference](#7-exam-day-quick-reference)');
out();
out('---');
out();

/* 1 */
out('## 1. Band 9 Scoring Blueprint & General Rules');
out();
out('### How Writing is scored');
out();
G.scoringFacts.forEach(function (f) { out('- ' + f); });
out();
out('### At a glance: Band 7 vs 8 vs 9');
out();
out(table(['Band', 'Task 1 (TA)', 'Task 2 (TR)', 'Language (CC · LR · GRA)'], G.bandSummary.map(function (b) { return [b.band, b.t1, b.t2, b.lang]; })));
G.criteria.forEach(function (c) {
  out('### ' + c.key + ' — ' + c.name);
  out();
  out(table(['Band', 'What it looks like'], [7, 8, 9].map(function (b) { return ['**' + b + '**', c.bands[b]]; })));
  out('**How to move from 7 → 9:**');
  out();
  c.moveUp.forEach(function (m) { out('- ' + m); });
  out();
});
out('### General rules');
out();
out('**The 60-minute plan (minutes):** Task 1 — plan 3 · write 14 · check 3 | Task 2 — plan 6 · write 30 · check 4.');
out();
G.rules.forEach(function (r) {
  out('#### ' + r.title);
  out();
  r.points.forEach(function (p) { out('- ' + p); });
  out();
});
out('---');
out();

/* 2 */
out('## 2. Task 1 — Every Visual & Diagram Type');
out();
out('Every Task 1 answer follows the same four-paragraph structure: **Introduction** (paraphrase) → **Overview** ("Overall…", no numbers) → **Body 1** → **Body 2**. What changes between visual types is how you *group* the information and which language you need.');
out();
T1.forEach(function (t, i) {
  var text = t.paragraphs.map(function (p) { return p.sentences.map(function (s) { return s.s; }).join(' '); }).join('\n\n');
  out('### 2.' + (i + 1) + ' ' + t.title);
  out();
  out('*Focus: ' + t.focus + '*');
  out();
  out('**The prompt** (20 minutes · at least 150 words · Band 9 target 165–190):');
  out();
  out(quote(t.prompt + '\n\n' + T1_LINE));
  out();
  out('**The visual (data):**');
  out();
  out(t.visualText ? t.visualText + '\n' : visualMd(t.visual));
  out('#### Step-by-step analysis');
  out();
  t.strategy.forEach(function (s, k) { out((k + 1) + '. ' + s); });
  out();
  out('**Grouping strategy:** ' + t.grouping);
  out();
  if (t.outliers) { out('**Outliers, exceptions & irregular values:** ' + t.outliers); out(); }
  out('#### Band 9 model answer (' + wc(text) + ' words)');
  out();
  out(quote(text.replace(/\n\n/g, '\n\n')));
  out();
  out('#### Sentence-by-sentence notes');
  out();
  t.paragraphs.forEach(function (p) {
    out('**' + p.label + '**');
    out();
    p.sentences.forEach(function (s) { out('- *"' + s.s + '"*  \n  → ' + s.n); });
    out();
  });
  out('#### Collocations');
  out();
  out(table(['Collocation', 'Example'], t.collocations.map(function (c) { return ['**' + c.p + '**', c.ex]; })));
  out('#### Sentence starters');
  out();
  t.starters.forEach(function (s) { out('- ' + s); });
  out();
});
out('---');
out();

/* 3 */
out('## 3. Task 2 — Every Essay Type');
out();
out('Every Task 2 answer follows the same four-paragraph structure: **Introduction** (paraphrase + position) → **Body 1** → **Body 2** → **Conclusion** (same position, no new ideas). Each body paragraph: topic sentence → explanation → specific example → link back to the question.');
out();
T2.forEach(function (t, i) {
  var text = t.paragraphs.map(function (p) { return p.text; }).join('\n\n');
  out('### 3.' + (i + 1) + ' ' + t.title);
  out();
  out('**The prompt** (40 minutes · at least 250 words · Band 9 target 270–300):');
  out();
  out(quote(t.prompt));
  out();
  out('**How to recognise it:** ' + t.howToRecognise);
  out();
  out('**What the examiner wants:**');
  out();
  t.whatExaminerWants.forEach(function (w) { out('- ' + w); });
  out();
  out('#### Planning blueprint');
  out();
  t.blueprint.forEach(function (b) {
    out('**' + b.para + '**');
    out();
    b.plan.forEach(function (p) { out('- ' + p); });
    out();
  });
  out('#### Band 9 model essay (' + wc(text) + ' words)');
  out();
  out(quote(text));
  out();
  out('#### Analytical commentary');
  out();
  t.paragraphs.forEach(function (p) {
    out('**' + p.label + '**');
    out();
    p.notes.forEach(function (n) { out('- **' + n.c + ':** ' + n.t); });
    out();
  });
  out('**Why this is Band 9:**');
  out();
  ['TR', 'CC', 'LR', 'GRA'].forEach(function (k) { out('- **' + k + ':** ' + t.rationale[k]); });
  out();
  out('#### Essay-type phrasing');
  out();
  out(table(['Phrase', 'Use it to…'], t.phrases.map(function (p) { return ['**' + p.p + '**', p.use]; })));
  out('**Pitfalls that cap this essay type:**');
  out();
  t.pitfalls.forEach(function (p) { out('- ' + p); });
  out();
});
out('---');
out();

/* 4 */
out('## 4. Collocations, Vocabulary & Grammar Bank');
out();
G.vocab.forEach(function (s) {
  out('### ' + s.title);
  out();
  out(s.intro);
  out();
  s.groups.forEach(function (g) {
    out('**' + g.title + '**');
    out();
    out(table(['Phrase / pattern', 'Example', 'Note'], g.items.map(function (it) { return ['**' + it.p + '**', it.ex, it.note || '']; })));
  });
});
out('---');
out();

/* 5 */
out('## 5. Practice & Self-Grading Rubric');
out();
out('Use the **Practice & Self-Grading** workspace in the web app: choose any prompt from this guide, set a 20- or 40-minute timer, write in the distraction-free editor (live word count flags when you are under or over the target), then run the rubric below, the automatic draft analyser and the side-by-side model comparison. Drafts and timer state are saved in your browser automatically.');
out();
out('If you practise on paper, use the same rubric: tick an item only when it is true of your draft.');
out();
['t1', 't2'].forEach(function (k) {
  out('### ' + (k === 't1' ? 'Task 1' : 'Task 2') + ' self-check rubric');
  out();
  G.rubric[k].forEach(function (g) {
    out('**' + g.title + '**');
    out();
    g.items.forEach(function (it) { out('- [ ] ' + it); });
    out();
  });
});
out('---');
out();

/* 6 */
out('## 6. Common Errors & Overused Phrases');
out();
out('These are the habits that cap otherwise strong writers at Band 6–7.');
out();
G.errors.forEach(function (e, i) {
  out('### 6.' + (i + 1) + ' ' + e.title);
  out();
  out('**Why it costs marks:** ' + e.why);
  out();
  out(table(['✗ Band 6–7 version', '✓ Band 9 fix'], [[e.before, e.after]]));
  out('**Rule:** ' + e.fix);
  out();
});
out('### Banned phrases — and what to write instead');
out();
out(table(['Avoid', 'Why', 'Natural alternative'], G.banned.map(function (b) { return ['~~' + b.phrase + '~~', b.why, b.alt]; })));
out('---');
out();

/* 7 */
var q = G.quickref;
out('## 7. Exam-Day Quick Reference');
out();
out('*Skim in under 5 minutes on exam morning. No new material.*');
out();
out(table(['', 'Target'], q.targets.map(function (t) { return ['**' + t.label + '**', t.value]; })));
out('**Task 1 — 4 paragraphs**');
out();
q.t1Structure.forEach(function (s, i) { out((i + 1) + '. ' + s); });
out();
out('**Task 1 by visual type**');
out();
q.t1ByType.forEach(function (s) { out('- ' + s); });
out();
out('**Task 2 — 4 paragraphs**');
out();
q.t2Structure.slice(0, 4).forEach(function (s, i) { out((i + 1) + '. ' + s); });
out();
out(q.t2Structure[4]);
out();
out('**Last 2–3 minutes: self-edit checklist**');
out();
q.selfEdit.forEach(function (s) { out('- [ ] ' + s); });
out();
out('**Top 15 collocations**');
out();
q.topCollocations.forEach(function (s, i) { out((i + 1) + '. ' + s); });
out();
out('**Remember:** Task 1 — overview with zero numbers, group don\'t list, compare every figure, no conclusion. Task 2 — answer every part, same position in intro and conclusion, two developed body paragraphs, no memorised openers. Both — precision over "big words", cohesion through referencing, error-free sentences beat complex broken ones.');
out();

fs.writeFileSync(path.join(root, 'IELTS_Band9_Study_Guide.md'), md.join('\n'));
console.log('Wrote IELTS_Band9_Study_Guide.md (' + md.join('\n').split(/\s+/).length + ' words)');

// Sanity check model lengths
var bad = [];
T1.forEach(function (t) { var n = wc(t.paragraphs.map(function (p) { return p.sentences.map(function (s) { return s.s; }).join(' '); }).join(' ')); if (n < 165 || n > 190) bad.push('T1 ' + t.id + ': ' + n); });
T2.forEach(function (t) { var n = wc(t.paragraphs.map(function (p) { return p.text; }).join(' ')); if (n < 270 || n > 300) bad.push('T2 ' + t.id + ': ' + n); });
if (bad.length) { console.error('Model answers outside target ranges:\n  ' + bad.join('\n  ')); process.exitCode = 1; }
else console.log('All model answers are within target word ranges.');
