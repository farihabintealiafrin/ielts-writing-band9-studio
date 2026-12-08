/* IELTS Writing Band 9 Studio — single-page app (no build step). */
(function () {
  'use strict';

  var T1 = window.TASK1, T2 = window.TASK2, G = window.GUIDE, Charts = window.IELTSCharts;
  var view = document.getElementById('view');
  var STORE_KEY = 'ielts9.studio.v1';
  var TARGETS = { t1: { min: 150, lo: 165, hi: 190, minutes: 20 }, t2: { min: 250, lo: 270, hi: 300, minutes: 40 } };
  var T1_LINE = 'Summarise the information by selecting and reporting the main features, and make comparisons where relevant.';

  /* ------------------------------------------------------------ helpers */
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function countWords(text) {
    var m = String(text || '').trim().split(/\s+/).filter(function (w) { return /[A-Za-z0-9]/.test(w); });
    return m.length;
  }
  function modelText(task, item) {
    if (task === 't1') return item.paragraphs.map(function (p) { return p.sentences.map(function (s) { return s.s; }).join(' '); }).join('\n\n');
    return item.paragraphs.map(function (p) { return p.text; }).join('\n\n');
  }
  function findItem(task, id) {
    var list = task === 't1' ? T1 : T2;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function extend(a, b) {
    var o = {}, k;
    for (k in a) o[k] = a[k];
    if (b) for (k in b) o[k] = b[k];
    return o;
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ------------------------------------------------------------ storage */
  function loadStore() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  var store = loadStore();
  store.drafts = store.drafts || {};
  store.rubric = store.rubric || {};
  store.timer = store.timer || null;
  store.exTab = store.exTab || {};
  store.progress = store.progress || {};
  store.quizStats = store.quizStats || { correct: 0, seen: 0 };
  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); return true; } catch (e) { return false; }
  }

  /* ------------------------------------------------------------ theme & countdown */
  var THEMES = ['light', 'dark', 'sepia', 'contrast'];
  function applyTheme() {
    var t = THEMES.indexOf(store.theme) !== -1 ? store.theme : 'light';
    document.documentElement.setAttribute('data-theme', t);
    var sel = document.getElementById('themeSelect');
    if (sel) sel.value = t;
  }
  applyTheme();
  var themeSelect = document.getElementById('themeSelect');
  if (themeSelect) {
    themeSelect.addEventListener('change', function () {
      store.theme = themeSelect.value; saveStore(); applyTheme();
    });
  }

  function examDate() { return store.examDate || '2026-12-06'; }
  function daysLeft() {
    var p = examDate().split('-'), exam = new Date(+p[0], +p[1] - 1, +p[2]);
    var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((exam - today) / 86400000);
  }
  function countdownText() {
    var d = daysLeft();
    if (d > 1) return d + ' days to exam';
    if (d === 1) return 'Exam tomorrow';
    if (d === 0) return 'Exam day — good luck!';
    return 'Exam completed';
  }
  function renderCountdown() { document.getElementById('countdown').textContent = countdownText(); }

  /* ------------------------------------------------------------ navigation */
  var NAV = [
    { group: 'Start', items: [['#/home', 'Home & 3-day plan'], ['#/blueprint', 'Band 9 Scoring Blueprint'], ['#/rules', 'General Rules']] },
    { group: 'Task 1 — Academic visuals', items: T1.map(function (t) { return ['#/t1/' + t.id, t.nav]; }) },
    { group: 'Task 2 — Essay types', items: T2.map(function (t) { return ['#/t2/' + t.id, t.nav]; }) },
    { group: 'Toolkit', items: [['#/vocab', 'Collocations, Vocab & Grammar'], ['#/vocab-quiz', 'Vocabulary Flashcard Quiz'], ['#/errors', 'Common Errors & Banned Phrases'], ['#/quickref', 'Exam-Day Quick Reference']] },
    { group: 'Practice', items: [['#/practice', 'Practice & Self-Grading']] }
  ];
  function renderNav() {
    var html = '';
    NAV.forEach(function (g) {
      html += '<div class="nav-group"><div class="nav-group-title">' + esc(g.group) + '</div>';
      g.items.forEach(function (it, i) {
        var num = (g.group.indexOf('Task') === 0) ? '<span class="nav-num">' + (i + 1) + '</span>' : '';
        var progKey = it[0].replace('#/', '');
        var check = store.progress[progKey] ? '<span class="nav-check" title="Marked as reviewed">✓</span>' : '';
        html += '<a class="nav-link" href="' + it[0] + '">' + num + '<span>' + esc(it[1]) + '</span>' + check + '</a>';
      });
      html += '</div>';
    });
    document.getElementById('sidebar').innerHTML = html;
  }
  function markActive(hash) {
    $all('.nav-link').forEach(function (a) {
      var h = a.getAttribute('href');
      var on = hash === h || (h === '#/practice' && hash.indexOf('#/practice') === 0);
      a.classList.toggle('active', on);
    });
  }
  var navToggle = document.getElementById('navToggle');
  navToggle.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  /* ------------------------------------------------------------ shared blocks */
  function examPromptT1(item) {
    return '<div class="exam-prompt"><div class="ep-meta">WRITING TASK 1 · You should spend about 20 minutes on this task.</div>' +
      '<div class="ep-box">' + esc(item.prompt) + '\n\n' + esc(T1_LINE) + '</div>' +
      '<div class="ep-meta">Write at least 150 words. (Band 9 target: 165–190 words.)</div></div>';
  }
  function examPromptT2(item) {
    return '<div class="exam-prompt"><div class="ep-meta">WRITING TASK 2 · You should spend about 40 minutes on this task. Write about the following topic:</div>' +
      '<div class="ep-box">' + esc(item.prompt) + '</div>' +
      '<div class="ep-meta">Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words. (Band 9 target: 270–300 words.)</div></div>';
  }
  function visualFigure(item) {
    return '<figure class="visual">' + Charts.render(item.visual) + '<figcaption>Visual prompt generated in-app (illustrative data for practice).</figcaption></figure>';
  }
  function wcTag(n, task) {
    var t = TARGETS[task], cls = (n >= t.lo && n <= t.hi) ? 'good' : 'warn';
    return '<span class="tag ' + cls + ' wc-badge">' + n + ' words · target ' + t.lo + '–' + t.hi + '</span>';
  }
  function collocList(list, keyP, keyEx) {
    return '<ul class="colloc-list">' + list.map(function (c) {
      return '<li><strong>' + esc(c[keyP]) + '</strong><span class="ex">' + esc(c[keyEx]) + '</span></li>';
    }).join('') + '</ul>';
  }

  /* ------------------------------------------------------------ pages */
  function pageHome() {
    var tiles = [
      ['#/blueprint', 'Band 9 Scoring Blueprint', 'What separates Band 7, 8 and 9 on each criterion — and how to move up.'],
      ['#/rules', 'General Rules', 'Timing, word counts, overviews, natural variety, the final self-edit.'],
      ['#/t1/line', 'Task 1 — 9 visual types', 'Line, bar (dynamic/static), pie, table, mixed, two processes, maps.'],
      ['#/t2/opinion', 'Task 2 — 5 essay types', 'Opinion, discussion, adv/disadv, causes/solutions, two-part.'],
      ['#/vocab', 'Collocations & Grammar Bank', 'Searchable by function and IELTS theme, with models.'],
      ['#/errors', 'Common Errors', 'Before/after rewrites + banned phrases with alternatives.'],
      ['#/quickref', 'Exam-Day Quick Reference', 'One-screen, printable cheat sheet for exam morning.'],
      ['#/practice', 'Practice & Self-Grading', 'Timed editor, live word count, rubric, analyser, model comparison.']
    ];
    var d = daysLeft();
    var allTypes = T1.map(function (t) { return 't1/' + t.id; }).concat(T2.map(function (t) { return 't2/' + t.id; }));
    var reviewed = allTypes.filter(function (k) { return store.progress[k]; }).length;
    var pct = Math.round((reviewed / allTypes.length) * 100);
    return '<section class="hero"><p class="kicker" style="color:#dfe6ff">IELTS Academic Writing · Task 1 & Task 2</p>' +
      '<h1>Band 9 Studio</h1><p>Every rule, model answer and checklist you need to aim for Band 8.5–9.0 — self-contained, no tutor required. Your drafts and timers save automatically in this browser.</p>' +
      '<div class="btn-row" style="margin-top:1rem"><a class="btn primary" href="#/practice">Start a timed practice</a><a class="btn" href="#/quickref">Exam-morning cheat sheet</a></div></section>' +
      '<div class="card" style="margin-bottom:1rem"><div class="btn-row" style="justify-content:space-between;align-items:baseline"><h2 style="margin:0">Your progress</h2><span class="small muted">' + reviewed + ' / ' + allTypes.length + ' types reviewed</span></div>' +
      '<div class="progress-bar-track" style="margin-top:.6rem"><div class="progress-bar-fill" style="width:' + pct + '%"></div></div>' +
      '<p class="small muted" style="margin:.5rem 0 0">Open any Task 1 or Task 2 type and click "Mark as reviewed" once you\'ve worked through it.</p></div>' +
      '<div class="grid grid-2">' +
      '<div class="card"><h2>' + esc(countdownText()) + '</h2>' +
      '<p class="muted small">Exam date: <input type="date" id="examDateInput" value="' + esc(examDate()) + '" class="select" style="width:auto;display:inline-block"></p>' +
      '<p class="small">' + (d >= 0 && d <= 3 ? 'With only a few days left, prioritise <strong>structure, overviews and accuracy</strong> over learning new vocabulary. Follow the plan on the right.' : 'Work through each Task 1 and Task 2 type, then do at least one timed practice per day.') + '</p></div>' +
      '<div class="card"><h2>Final-days plan</h2>' +
      '<div class="plan-day"><strong>3 days before:</strong> Read the <a href="#/blueprint">Blueprint</a> and <a href="#/rules">Rules</a>. Study 3 Task 1 types (line, dynamic bar, table). Timed Task 2: Opinion.</div>' +
      '<div class="plan-day"><strong>2 days before:</strong> Study pie, mixed, both processes and maps. Timed Task 1 (any). Read <a href="#/errors">Common Errors</a>.</div>' +
      '<div class="plan-day"><strong>1 day before:</strong> Timed full test (Task 1 + Task 2, 60 min). Compare with models. Review weak criteria. Sleep early.</div>' +
      '<div class="plan-day"><strong>Exam morning:</strong> 5 minutes with the <a href="#/quickref">Quick Reference</a> only. No new material.</div></div></div>' +
      '<h2>Sections</h2><div class="grid grid-4">' + tiles.map(function (t) {
        return '<a class="tile" href="' + t[0] + '"><h3>' + esc(t[1]) + '</h3><p>' + esc(t[2]) + '</p></a>';
      }).join('') + '</div>' +
      '<div class="card"><h2>How to use each model answer</h2><ol class="steps">' +
      '<li>Read the prompt and study the visual/question yourself for 2 minutes. Decide your overview or position <em>before</em> reading the strategy.</li>' +
      '<li>Compare your plan with the strategy and grouping notes. Where did your grouping differ, and why?</li>' +
      '<li>Read the model answer in <strong>Clean</strong> mode, then switch to <strong>Annotated</strong> mode to see why each sentence scores highly.</li>' +
      '<li>Click <strong>Practise this prompt</strong> and write your own version under timed conditions, then self-grade with the rubric and compare side by side.</li></ol></div>';
  }

  function pageBlueprint() {
    var html = '<p class="kicker">Section 1</p><h1>Band 9 Scoring Blueprint</h1>' +
      '<p class="lead">Examiners score each task on four equally weighted criteria using public band descriptors. Below, each descriptor is explained in plain English, followed by the practical moves that lift you from Band 7 to Band 9.</p>' +
      '<div class="card"><h2>How Writing is scored</h2><ul class="clean">' + G.scoringFacts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card"><h2>At a glance: Band 7 vs 8 vs 9</h2><div class="table-wrap"><table class="data band-table"><thead><tr><th>Band</th><th>Task 1 (TA)</th><th>Task 2 (TR)</th><th>Language (CC · LR · GRA)</th></tr></thead><tbody>' +
      G.bandSummary.map(function (b) {
        return '<tr class="' + (b.band === '9' ? 'band-9' : '') + '"><td class="band">' + b.band + '</td><td>' + esc(b.t1) + '</td><td>' + esc(b.t2) + '</td><td>' + esc(b.lang) + '</td></tr>';
      }).join('') + '</tbody></table></div></div>';
    G.criteria.forEach(function (c) {
      html += '<div class="card"><h2><span class="crit ' + c.key + '">' + c.key + '</span> ' + esc(c.name) + '</h2>' +
        '<div class="table-wrap"><table class="data band-table"><tbody>' +
        [7, 8, 9].map(function (b) { return '<tr class="' + (b === 9 ? 'band-9' : '') + '"><td class="band">' + b + '</td><td>' + esc(c.bands[b]) + '</td></tr>'; }).join('') +
        '</tbody></table></div><h3>How to move from 7 → 9</h3><ul class="clean">' + c.moveUp.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>';
    });
    html += '<p class="small muted">Descriptor wording above is paraphrased for study purposes. The official public band descriptors are published by the IELTS partners.</p>';
    return html;
  }

  function pageRules() {
    var html = '<p class="kicker">Section 1 (continued)</p><h1>General Rules for Band 9</h1>' +
      '<p class="lead">Six habits that every Band 9 script shares — regardless of the question.</p>' +
      '<div class="card"><h2>The 60-minute plan</h2>' +
      '<div style="display:flex;height:34px;border-radius:8px;overflow:hidden;font-size:.78rem;font-weight:700;color:#fff">' +
      '<div style="flex:3;background:#7a9bd6;display:grid;place-items:center">T1 plan 3</div><div style="flex:14;background:#2f5fb3;display:grid;place-items:center">Task 1 write 14</div><div style="flex:3;background:#1f8a4c;display:grid;place-items:center">check 3</div>' +
      '<div style="flex:6;background:#e4a76b;display:grid;place-items:center">T2 plan 6</div><div style="flex:30;background:#d9792b;display:grid;place-items:center">Task 2 write 30</div><div style="flex:4;background:#1f8a4c;display:grid;place-items:center">check 4</div></div>' +
      '<p class="small muted">Minutes. If you prefer Task 2 first, simply swap the two blocks.</p></div>';
    G.rules.forEach(function (r) {
      html += '<div class="card"><h2>' + esc(r.title) + '</h2><ul class="clean">' + r.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>';
    });
    return html;
  }

  function reviewToggleHtml(task, item) {
    var key = task + '/' + item.id, on = !!store.progress[key];
    return '<button class="btn small" id="reviewBtn" data-key="' + key + '" aria-pressed="' + on + '">' + (on ? '✓ Marked as reviewed' : 'Mark as reviewed') + '</button>';
  }
  function bindReviewToggle() {
    var b = $('#reviewBtn'); if (!b) return;
    b.addEventListener('click', function () {
      var key = b.getAttribute('data-key');
      store.progress[key] = !store.progress[key]; saveStore();
      b.setAttribute('aria-pressed', !!store.progress[key]);
      b.textContent = store.progress[key] ? '✓ Marked as reviewed' : 'Mark as reviewed';
      renderNav(); markActive(location.hash);
    });
  }
  function exampleTabsHtml(item) {
    if (!item.example2) return '';
    var cur = store.exTab[item.id] === 'b' ? 'b' : 'a';
    return '<div class="btn-row example-tabs" role="tablist" aria-label="Choose example">' +
      '<button class="btn small" data-ex="a" aria-pressed="' + (cur !== 'b') + '">Example A</button>' +
      '<button class="btn small" data-ex="b" aria-pressed="' + (cur === 'b') + '">Example B (extra practice example)</button></div>';
  }
  function bindExampleTabs(item) {
    $all('[data-ex]').forEach(function (b) {
      b.addEventListener('click', function () {
        store.exTab[item.id] = b.getAttribute('data-ex'); saveStore(); route();
      });
    });
  }
  var LAST_T1_PARAGRAPHS = null;
  function pageT1(item) {
    var idx = T1.indexOf(item);
    var ex = (store.exTab[item.id] === 'b' && item.example2) ? item.example2 : null;
    var prompt = ex ? ex.prompt : item.prompt, visual = ex ? ex.visual : item.visual;
    var outliers = ex && ('outliers' in ex) ? ex.outliers : item.outliers;
    var paragraphs = ex ? ex.paragraphs : item.paragraphs;
    var collocations = (ex && ex.collocations) ? ex.collocations : item.collocations;
    var starters = (ex && ex.starters) ? ex.starters : item.starters;
    LAST_T1_PARAGRAPHS = paragraphs;
    var n = countWords(modelText('t1', { paragraphs: paragraphs }));
    var html = '<p class="kicker">Task 1 · Type ' + (idx + 1) + ' of ' + T1.length + '</p><h1>' + esc(item.title) + '</h1>' +
      '<div class="btn-row" style="justify-content:space-between;align-items:center;margin:.3rem 0 .8rem"><p class="lead" style="margin:0">Focus: ' + esc(item.focus) + '</p>' + reviewToggleHtml('t1', item) + '</div>' +
      exampleTabsHtml(item) + examPromptT1({ prompt: prompt }) + visualFigure({ visual: visual });
    html += '<div class="card"><h2>1 · Step-by-step analysis</h2><ol class="steps">' + item.strategy.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<div class="callout"><h3>Grouping strategy</h3><p>' + esc(item.grouping) + '</p></div>' +
      (outliers ? '<div class="callout warn"><h3>Outliers, exceptions & irregular values</h3><p>' + esc(outliers) + '</p></div>' : '') + '</div>';
    html += '<div class="card"><div class="model-toolbar"><h2 style="margin:0">2 · Band 9 model answer</h2><div class="btn-row">' + wcTag(n, 't1') +
      '<button class="btn small" data-mode="clean" aria-pressed="true">Clean</button><button class="btn small" data-mode="annotated" aria-pressed="false">Annotated</button></div></div>' +
      '<div id="modelClean" class="model-answer">' + paragraphs.map(function (p, pi) {
        return '<p data-p="' + pi + '">' + p.sentences.map(function (s, si) { return '<span class="sent" data-p="' + pi + '" data-s="' + si + '" tabindex="0">' + esc(s.s) + '</span>'; }).join(' ') + '</p><div class="sentence-note" id="note-' + pi + '"></div>';
      }).join('') + '<p class="small muted" style="font-family:var(--font)">Tip: click any sentence to see why it scores highly.</p></div>' +
      '<div id="modelAnnotated" hidden>' + paragraphs.map(function (p) {
        return '<div class="annotated-block"><div class="ab-label">' + esc(p.label) + '</div>' + p.sentences.map(function (s) {
          return '<div class="annotated-row"><div class="ar-s">' + esc(s.s) + '</div><div class="ar-n">' + esc(s.n) + '</div></div>';
        }).join('') + '</div>';
      }).join('') + '</div></div>';
    html += '<div class="grid grid-2"><div class="card"><h2>3 · Task-specific collocations</h2>' + collocList(collocations, 'p', 'ex') + '</div>' +
      '<div class="card"><h2>Sentence starters</h2><ul class="colloc-list">' + starters.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div></div>';
    html += pager('t1', idx, ex ? '__b' : '');
    return html;
  }

  function pageT2(item) {
    var idx = T2.indexOf(item);
    var ex = (store.exTab[item.id] === 'b' && item.example2) ? item.example2 : null;
    var prompt = ex ? ex.prompt : item.prompt;
    var blueprint = ex ? ex.blueprint : item.blueprint;
    var paragraphs = ex ? ex.paragraphs : item.paragraphs;
    var rationale = ex ? ex.rationale : item.rationale;
    var n = countWords(modelText('t2', { paragraphs: paragraphs }));
    var html = '<p class="kicker">Task 2 · Type ' + (idx + 1) + ' of ' + T2.length + '</p>' +
      '<div class="btn-row" style="justify-content:space-between;align-items:center"><h1 style="margin:0">' + esc(item.title) + '</h1>' + reviewToggleHtml('t2', item) + '</div>' +
      exampleTabsHtml(item) + examPromptT2({ prompt: prompt });
    html += '<div class="grid grid-2"><div class="card"><h2>How to recognise it</h2><p>' + esc(item.howToRecognise) + '</p></div>' +
      '<div class="card"><h2>What the examiner wants</h2><ul class="clean">' + item.whatExaminerWants.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul></div></div>';
    html += '<div class="card"><h2>1 · Paragraph-by-paragraph blueprint</h2><div class="grid grid-2">' + blueprint.map(function (b) {
      return '<div class="callout"><h4>' + esc(b.para) + '</h4><ul class="clean small">' + b.plan.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</div></div>';
    html += '<div class="card"><div class="model-toolbar"><h2 style="margin:0">2 · Band 9 model essay</h2><div class="btn-row">' + wcTag(n, 't2') +
      '<button class="btn small" data-mode="clean" aria-pressed="true">Clean</button><button class="btn small" data-mode="annotated" aria-pressed="false">Annotated</button></div></div>' +
      '<div id="modelClean" class="model-answer">' + paragraphs.map(function (p) { return '<p>' + esc(p.text) + '</p>'; }).join('') + '</div>' +
      '<div id="modelAnnotated" hidden>' + paragraphs.map(function (p) {
        return '<div class="annotated-block"><div class="ab-label">' + esc(p.label) + '</div><div class="annotated-row" style="grid-template-columns:1fr"><div class="ar-s">' + esc(p.text) + '</div></div><ul class="para-notes">' +
          p.notes.map(function (nn) { return '<li><span class="crit ' + nn.c + '">' + nn.c + '</span><span>' + esc(nn.t) + '</span></li>'; }).join('') + '</ul></div>';
      }).join('') + '</div></div>';
    html += '<div class="card"><h2>3 · Why this is Band 9 — criterion by criterion</h2><ul class="para-notes">' +
      ['TR', 'CC', 'LR', 'GRA'].map(function (k) { return '<li><span class="crit ' + k + '">' + k + '</span><span>' + esc(rationale[k]) + '</span></li>'; }).join('') + '</ul></div>';
    html += '<div class="grid grid-2"><div class="card"><h2>4 · Essay-type phrasing</h2><ul class="colloc-list">' + item.phrases.map(function (p) {
      return '<li><strong>' + esc(p.p) + '</strong><span class="ex">' + esc(p.use) + '</span></li>';
    }).join('') + '</ul></div><div class="card"><h2>Pitfalls that cap this essay type</h2><ul class="clean">' + item.pitfalls.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div></div>';
    html += pager('t2', idx, ex ? '__b' : '');
    return html;
  }

  function pager(task, idx, variantSuffix) {
    var list = task === 't1' ? T1 : T2, prev = list[idx - 1], next = list[idx + 1], id = list[idx].id;
    return '<div class="btn-row" style="justify-content:space-between;margin-top:1.5rem">' +
      (prev ? '<a class="btn" href="#/' + task + '/' + prev.id + '">← ' + esc(prev.nav) + '</a>' : '<span></span>') +
      '<a class="btn primary" href="#/practice/' + task + '/' + id + (variantSuffix || '') + '">Practise this prompt (timed) →</a>' +
      (next ? '<a class="btn" href="#/' + task + '/' + next.id + '">' + esc(next.nav) + ' →</a>' : '<span></span>') + '</div>';
  }

  function bindModelToggle(paragraphs) {
    $all('[data-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        var annotated = b.getAttribute('data-mode') === 'annotated';
        $('#modelClean').hidden = annotated; $('#modelAnnotated').hidden = !annotated;
        $all('[data-mode]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
    if (!paragraphs || !paragraphs[0].sentences) return;
    function show(span) {
      var pi = +span.getAttribute('data-p'), si = +span.getAttribute('data-s');
      var wasActive = span.classList.contains('active');
      $all('.sent.active').forEach(function (s) { s.classList.remove('active'); });
      $all('.sentence-note').forEach(function (n) { n.innerHTML = ''; });
      if (wasActive) return;
      span.classList.add('active');
      $('#note-' + pi).innerHTML = '<div class="callout"><strong>' + esc(paragraphs[pi].label) + ':</strong> ' + esc(paragraphs[pi].sentences[si].n) + '</div>';
    }
    $all('.sent').forEach(function (s) {
      s.addEventListener('click', function () { show(s); });
      s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(s); } });
    });
  }

  function pageVocab() {
    var html = '<p class="kicker">Section 4</p><h1>Collocations, Vocabulary & Grammar Bank</h1>' +
      '<p class="lead">Organised by function. Learn phrases as complete chunks, then use the search box to find language while you practise.</p>' +
      '<input class="search" id="vocabSearch" type="search" placeholder="Search phrases and examples (e.g. ‘peak’, ‘inversion’, ‘emissions’)…" aria-label="Search vocabulary">' +
      '<div class="chip-row">' + G.vocab.map(function (s) { return '<a class="chip" href="#" data-jump="v-' + s.id + '">' + esc(s.title) + '</a>'; }).join('') + '</div>';
    G.vocab.forEach(function (s) {
      html += '<section class="card vocab-section" id="v-' + s.id + '"><h2>' + esc(s.title) + '</h2><p class="muted">' + esc(s.intro) + '</p><div class="grid grid-2">';
      s.groups.forEach(function (g) {
        html += '<div class="vocab-group"><h3>' + esc(g.title) + '</h3><ul class="colloc-list">' + g.items.map(function (it) {
          return '<li class="vocab-item"><strong>' + esc(it.p) + '</strong>' + (it.note ? ' <span class="tag">' + esc(it.note) + '</span>' : '') + '<span class="ex">' + esc(it.ex) + '</span></li>';
        }).join('') + '</ul></div>';
      });
      html += '</div></section>';
    });
    html += '<p id="vocabEmpty" class="muted" hidden>No matches. Try a shorter search.</p>';
    return html;
  }
  function bindVocab() {
    var input = $('#vocabSearch');
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase(), any = false;
      $all('.vocab-section').forEach(function (sec) {
        var secAny = false, secTitle = $('h2', sec).textContent.toLowerCase().indexOf(q) !== -1;
        $all('.vocab-group', sec).forEach(function (g) {
          var gAny = false, gTitle = secTitle || $('h3', g).textContent.toLowerCase().indexOf(q) !== -1;
          $all('.vocab-item', g).forEach(function (li) {
            var hit = !q || gTitle || li.textContent.toLowerCase().indexOf(q) !== -1;
            li.hidden = !hit; if (hit) gAny = true;
          });
          g.hidden = !gAny; if (gAny) secAny = true;
        });
        sec.hidden = !secAny; if (secAny) any = true;
      });
      $('#vocabEmpty').hidden = any;
    });
    bindJumps();
  }
  function bindJumps() {
    $all('[data-jump]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var el = document.getElementById(a.getAttribute('data-jump'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ------------------------------------------------------------ vocabulary flashcard quiz */
  function buildQuizDeck() {
    var deck = [];
    G.vocab.forEach(function (sec) {
      sec.groups.forEach(function (g) {
        g.items.forEach(function (it) { deck.push({ p: it.p, ex: it.ex, note: it.note, section: sec.title }); });
      });
    });
    for (var i = deck.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp; }
    return deck;
  }
  var QUIZ = null;
  function pageVocabQuiz() {
    if (!QUIZ) QUIZ = { deck: buildQuizDeck(), i: 0, flipped: false };
    if (!QUIZ.deck.length) return '<p class="kicker">Toolkit</p><h1>Vocabulary Flashcard Quiz</h1><p class="muted">No vocabulary items found.</p>';
    if (QUIZ.i >= QUIZ.deck.length) QUIZ.i = 0;
    var card = QUIZ.deck[QUIZ.i], stats = store.quizStats;
    return '<p class="kicker">Toolkit</p><h1>Vocabulary Flashcard Quiz</h1>' +
      '<p class="muted">Self-test the collocations bank — think of the example or meaning before you flip the card. "Review again" puts a card back into the deck for another pass; "Got it" moves on.</p>' +
      '<p class="small muted">Card ' + (QUIZ.i + 1) + ' of ' + QUIZ.deck.length + ' · Session score: ' + stats.correct + ' / ' + stats.seen + '</p>' +
      '<div class="flashcard"><div class="fc-tag">' + esc(card.section) + '</div><div class="fc-front">' + esc(card.p) + '</div>' +
      (QUIZ.flipped ? '<div class="fc-back">' + esc(card.ex) + (card.note ? ' <span class="tag">' + esc(card.note) + '</span>' : '') + '</div>' : '') + '</div>' +
      '<div class="btn-row" style="justify-content:center;margin-top:1rem">' +
      (!QUIZ.flipped ? '<button class="btn primary" id="flipBtn">Flip card</button>' : '<button class="btn" id="againBtn">Review again</button><button class="btn primary" id="gotItBtn">Got it →</button>') +
      '<button class="btn small" id="shuffleBtn" title="Reshuffle the whole deck">Reshuffle deck</button></div>';
  }
  function bindVocabQuiz() {
    var flip = $('#flipBtn'); if (flip) flip.addEventListener('click', function () { QUIZ.flipped = true; route(); });
    var again = $('#againBtn');
    if (again) again.addEventListener('click', function () {
      var card = QUIZ.deck.splice(QUIZ.i, 1)[0]; QUIZ.deck.push(card);
      QUIZ.flipped = false; store.quizStats.seen++; saveStore();
      if (QUIZ.i >= QUIZ.deck.length) QUIZ.i = 0;
      route();
    });
    var got = $('#gotItBtn');
    if (got) got.addEventListener('click', function () {
      store.quizStats.seen++; store.quizStats.correct++; saveStore();
      QUIZ.i++; QUIZ.flipped = false;
      if (QUIZ.i >= QUIZ.deck.length) QUIZ.i = 0;
      route();
    });
    var shuffle = $('#shuffleBtn');
    if (shuffle) shuffle.addEventListener('click', function () { QUIZ.deck = buildQuizDeck(); QUIZ.i = 0; QUIZ.flipped = false; route(); });
  }

  function pageErrors() {
    var html = '<p class="kicker">Section 6</p><h1>Common Errors & Overused Phrases</h1>' +
      '<p class="lead">These are the habits that cap otherwise strong writers at Band 6–7. Each one comes with the reason it costs marks, a Band 6–7 example, and a Band 9 rewrite.</p>' +
      '<div class="chip-row"><a class="chip" href="#" data-jump="banned">Jump to banned phrases ↓</a></div>';
    G.errors.forEach(function (er, i) {
      html += '<div class="card error-card"><h2>' + (i + 1) + '. ' + esc(er.title) + '</h2><p class="muted">' + esc(er.why) + '</p>' +
        '<div class="ba"><div class="ba-box before"><span class="ba-label">✗ Band 6–7 version</span>' + esc(er.before) + '</div>' +
        '<div class="ba-box after"><span class="ba-label">✓ Band 9 fix</span>' + esc(er.after) + '</div></div>' +
        '<p class="small"><strong>Rule:</strong> ' + esc(er.fix) + '</p></div>';
    });
    html += '<div class="card" id="banned"><h2>Banned phrases — and what to write instead</h2><div class="table-wrap"><table class="data"><thead><tr><th>Avoid</th><th>Why</th><th>Natural alternative</th></tr></thead><tbody>' +
      G.banned.map(function (b) { return '<tr><td><span class="strike">' + esc(b.phrase) + '</span></td><td class="small">' + esc(b.why) + '</td><td>' + esc(b.alt) + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';
    return html;
  }

  function pageQuickRef() {
    var q = G.quickref;
    function list(arr, ordered) { var t = ordered ? 'ol' : 'ul'; return '<' + t + '>' + arr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</' + t + '>'; }
    return '<div class="qr"><div class="btn-row no-print" style="justify-content:space-between"><div><p class="kicker">Section 7</p><h1 style="margin:.1em 0">Exam-Day Quick Reference</h1><p class="muted small" style="margin:0">Skim in under 5 minutes. No new material on exam morning.</p></div>' +
      '<button class="btn primary" onclick="window.print()">Print / save as PDF</button></div>' +
      '<div class="qr-targets" style="margin:1rem 0">' + q.targets.map(function (t) { return '<div class="qr-target"><b>' + esc(t.label) + '</b>' + esc(t.value) + '</div>'; }).join('') + '</div>' +
      '<div class="grid grid-2">' +
      '<div class="card"><h2>Task 1 — 4 paragraphs</h2>' + list(q.t1Structure, true) + '<h2 style="margin-top:.7rem">By visual type</h2>' + list(q.t1ByType) + '</div>' +
      '<div class="card"><h2>Task 2 — 4 paragraphs</h2>' + list(q.t2Structure.slice(0, 4), true) + '<p class="small" style="margin:.5rem 0 0">' + esc(q.t2Structure[4]) + '</p></div>' +
      '<div class="card"><h2>Last 2–3 minutes: self-edit</h2>' + list(q.selfEdit) + '</div>' +
      '<div class="card"><h2>Top 15 collocations</h2><div class="qr-cols">' + list(q.topCollocations) + '</div></div>' +
      '</div><div class="card" style="margin-top:1rem"><h2>Remember</h2><ul><li><strong>Task 1:</strong> overview with zero numbers · group, don\'t list · compare every figure · no conclusion.</li><li><strong>Task 2:</strong> answer every part · same position in intro and conclusion · two developed body paragraphs · no memorised openers.</li><li><strong>Both:</strong> precision over "big words" · cohesion through referencing · error-free sentences beat complex broken ones.</li></ul></div></div>';
  }

  /* ------------------------------------------------------------ practice */
  var RUBRIC = G.rubric;

  function variantItem(base, variant) {
    if (!variant) return base;
    if (variant === 'b' && base.example2) return extend(base, base.example2);
    var fm = /^f(\d+)$/.exec(variant);
    if (fm && base.fresh && base.fresh[+fm[1]]) {
      var f = base.fresh[+fm[1]];
      return extend(base, { prompt: f.prompt, visual: f.visual || base.visual });
    }
    return base;
  }
  function variantLabel(task, base, variant) {
    var root = (task === 't1' ? 'Task 1 · ' : 'Task 2 · ') + base.nav;
    if (variant === 'b') return root + ' (Example B)';
    var fm = /^f(\d+)$/.exec(variant || '');
    if (fm) return root + ' — Fresh prompt ' + (+fm[1] + 1) + ' (unseen)';
    return root;
  }
  function allPrompts() {
    var out = [];
    function pushList(task, list) {
      list.forEach(function (t) {
        var baseKey = task + '/' + t.id;
        out.push({ key: baseKey, baseKey: baseKey, task: task, item: t, label: variantLabel(task, t, null) });
        if (t.example2) out.push({ key: baseKey + '__b', baseKey: baseKey, task: task, item: variantItem(t, 'b'), label: variantLabel(task, t, 'b') });
        (t.fresh || []).forEach(function (f, i) {
          var v = 'f' + i;
          out.push({ key: baseKey + '__' + v, baseKey: baseKey, task: task, item: variantItem(t, v), label: variantLabel(task, t, v) });
        });
      });
    }
    pushList('t1', T1); pushList('t2', T2);
    return out;
  }
  function promptByKey(key) {
    if (!key) return null;
    var slash = key.indexOf('/'); if (slash < 0) return null;
    var task = key.slice(0, slash), rest = key.slice(slash + 1);
    var mm = /^(.+?)(?:__(b|f\d+))?$/.exec(rest); if (!mm) return null;
    var base = findItem(task, mm[1]); if (!base) return null;
    var variant = mm[2], baseKey = task + '/' + mm[1];
    return { key: key, baseKey: baseKey, task: task, item: variantItem(base, variant), label: variantLabel(task, base, variant) };
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function timerRemaining() {
    var t = store.timer;
    if (!t) return null;
    if (t.running) return Math.max(0, (t.endAt - Date.now()) / 1000);
    return t.remaining;
  }
  function ensureTimer(pr) {
    if (!store.timer) {
      var d = TARGETS[pr.task].minutes * 60;
      store.timer = { key: pr.key, duration: d, remaining: d, running: false, endAt: null, finished: false };
      saveStore();
    } else if (!store.timer.running && store.timer.key !== pr.key && (store.timer.remaining >= store.timer.duration || store.timer.finished)) {
      var d2 = TARGETS[pr.task].minutes * 60;
      store.timer = { key: pr.key, duration: d2, remaining: d2, running: false, endAt: null, finished: false };
      saveStore();
    }
  }
  function timerStart() {
    var t = store.timer; if (!t || t.running) return;
    if (t.remaining <= 0) { t.remaining = t.duration; t.finished = false; }
    t.endAt = Date.now() + t.remaining * 1000; t.running = true; saveStore(); updateTimerUI();
  }
  function timerPause() {
    var t = store.timer; if (!t || !t.running) return;
    t.remaining = Math.max(0, (t.endAt - Date.now()) / 1000); t.running = false; t.endAt = null; saveStore(); updateTimerUI();
  }
  function timerReset(minutes, key) {
    var d = (minutes || (store.timer ? store.timer.duration / 60 : 20)) * 60;
    store.timer = { key: key || (store.timer && store.timer.key), duration: d, remaining: d, running: false, endAt: null, finished: false };
    saveStore(); updateTimerUI();
  }
  function updateTimerUI() {
    var disp = $('#timerDisplay'); if (!disp || !store.timer) return;
    var t = store.timer, rem = timerRemaining();
    if (t.running && rem <= 0) { t.running = false; t.remaining = 0; t.endAt = null; t.finished = true; saveStore(); }
    disp.textContent = fmtTime(rem);
    disp.className = 'timer-display' + (t.finished ? ' done' : t.running ? (rem < 180 ? ' running low' : ' running') : '');
    var startBtn = $('#timerStart'); if (startBtn) startBtn.textContent = t.running ? 'Pause' : (t.remaining < t.duration && t.remaining > 0 ? 'Resume' : 'Start');
    $all('[data-min]').forEach(function (b) { b.setAttribute('aria-pressed', (t.duration === (+b.getAttribute('data-min')) * 60) ? 'true' : 'false'); });
    var banner = $('#timeBanner');
    if (banner) {
      banner.hidden = !t.finished;
      var forLabel = $('#timerFor'); var pr = promptByKey(t.key);
      if (forLabel) forLabel.textContent = pr ? 'Timer for: ' + pr.label : '';
    }
  }
  setInterval(function () { if (store.timer && store.timer.running) updateTimerUI(); }, 500);

  function pagePractice(key) {
    var prompts = allPrompts();
    var pr = promptByKey(key) || promptByKey(store.current) || prompts[0];
    store.current = pr.key; saveStore();
    ensureTimer(pr);
    var tgt = TARGETS[pr.task];
    var opts = '<optgroup label="Task 1">' + prompts.filter(function (p) { return p.task === 't1'; }).map(function (p) { return '<option value="' + p.key + '"' + (p.key === pr.key ? ' selected' : '') + '>' + esc(p.label) + (store.drafts[p.key] && store.drafts[p.key].text ? ' • draft' : '') + '</option>'; }).join('') + '</optgroup>' +
      '<optgroup label="Task 2">' + prompts.filter(function (p) { return p.task === 't2'; }).map(function (p) { return '<option value="' + p.key + '"' + (p.key === pr.key ? ' selected' : '') + '>' + esc(p.label) + (store.drafts[p.key] && store.drafts[p.key].text ? ' • draft' : '') + '</option>'; }).join('') + '</optgroup>';
    var draft = (store.drafts[pr.key] && store.drafts[pr.key].text) || '';
    var html = '<div class="hide-in-focus"><p class="kicker">Section 5</p><h1>Practice & Self-Grading Workspace</h1>' +
      '<p class="muted">Pick a prompt, start the timer and write. Your draft and the timer are saved in this browser continuously, so a refresh or accidental tab close will not lose your attempt.</p></div>' +
      '<div class="card"><div class="practice-top"><div><label class="small muted" for="promptSelect">Prompt</label><select id="promptSelect" class="select">' + opts + '</select></div>' +
      '<div class="timer-box"><div class="btn-row"><button class="btn small" data-min="20">20 min</button><button class="btn small" data-min="40">40 min</button><button class="btn small" data-min="60">60 min</button></div>' +
      '<div id="timerDisplay" class="timer-display" aria-live="off">00:00</div><button id="timerStart" class="btn primary">Start</button><button id="timerReset" class="btn">Reset</button>' +
      '<button id="focusBtn" class="btn" title="Hide everything except the prompt, timer and editor (Esc to exit)">Focus mode</button></div></div>' +
      '<p class="small muted" id="timerFor" style="margin:.4rem 0 0"></p>' +
      '<div id="timeBanner" class="banner bad" hidden>⏰ Time is up. In the real exam you would stop now — finish your sentence, then run the self-check below.</div></div>' +
      '<details class="card prompt-details" open><summary>' + esc(pr.label) + ' — show / hide prompt</summary>' + (pr.task === 't1' ? examPromptT1(pr.item) + visualFigure(pr.item) : examPromptT2(pr.item)) + '</details>' +
      '<div class="editor-wrap"><textarea id="editor" class="editor" spellcheck="false" placeholder="Start writing here… (spell-check is off, as in the computer-delivered exam)">' + esc(draft) + '</textarea></div>' +
      '<div class="wc-bar" aria-hidden="true"><div class="zone" style="left:' + (tgt.lo / (tgt.hi * 1.25) * 100) + '%;width:' + ((tgt.hi - tgt.lo) / (tgt.hi * 1.25) * 100) + '%"></div><div class="fill" id="wcFill"></div></div>' +
      '<div class="editor-status"><span id="wcBadge" class="wc"></span><span class="muted small" id="saveStatus"></span>' +
      '<span class="btn-row"><button class="btn small" id="downloadBtn">Download .txt</button><button class="btn small danger" id="clearBtn">Clear draft</button></span></div>' +
      '<div class="hide-in-focus"><div class="tabs" role="tablist"><button class="btn" data-ptab="rubric" aria-pressed="true">Self-check rubric</button><button class="btn" data-ptab="analyser" aria-pressed="false">Draft analyser</button><button class="btn" data-ptab="compare" aria-pressed="false">Compare with Band 9 model</button></div>' +
      '<div id="ptab-rubric" class="card"></div><div id="ptab-analyser" class="card" hidden></div><div id="ptab-compare" hidden></div></div>';
    view.innerHTML = html;
    bindPractice(pr);
  }

  function wcState(n, task) {
    var t = TARGETS[task];
    if (n < t.min) return { cls: 'under', msg: n + ' words — under the ' + t.min + '-word minimum (penalised). Target ' + t.lo + '–' + t.hi + '.' };
    if (n < t.lo) return { cls: 'low', msg: n + ' words — above the minimum but below the ' + t.lo + '–' + t.hi + ' target.' };
    if (n <= t.hi) return { cls: 'ok', msg: n + ' words — in the Band 9 target range (' + t.lo + '–' + t.hi + ').' };
    return { cls: 'over', msg: n + ' words — over the ' + t.lo + '–' + t.hi + ' target. Cut detail, not key features.' };
  }

  function bindPractice(pr) {
    var editor = $('#editor'), saveTimer = null;
    updateTimerUI();
    $('#promptSelect').addEventListener('change', function (e) {
      var next = promptByKey(e.target.value);
      if (store.timer && store.timer.running && store.timer.key !== next.key) {
        if (confirm('A timer is running for "' + (promptByKey(store.timer.key) || {}).label + '". Reset it for the new prompt?')) timerReset(TARGETS[next.task].minutes, next.key);
      } else if (store.timer && !store.timer.running && store.timer.key !== next.key) {
        timerReset(TARGETS[next.task].minutes, next.key);
      }
      location.hash = '#/practice/' + next.key;
    });
    $all('[data-min]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (store.timer.running && !confirm('Reset the running timer to ' + b.getAttribute('data-min') + ' minutes?')) return;
        timerReset(+b.getAttribute('data-min'), pr.key);
      });
    });
    $('#timerStart').addEventListener('click', function () {
      if (store.timer.key !== pr.key) store.timer.key = pr.key;
      if (store.timer.running) timerPause(); else timerStart();
      if (store.timer.running) editor.focus();
    });
    $('#timerReset').addEventListener('click', function () {
      if (store.timer.running && !confirm('Reset the timer?')) return;
      timerReset(TARGETS[pr.task].minutes, pr.key);
    });
    $('#focusBtn').addEventListener('click', function () { document.body.classList.add('focus'); editor.focus(); showFocusExit(); });

    function updateCount() {
      var n = countWords(editor.value), st = wcState(n, pr.task), t = TARGETS[pr.task];
      var badge = $('#wcBadge'); badge.className = 'wc ' + st.cls; badge.textContent = st.msg;
      $('#wcFill').style.width = Math.min(100, n / (t.hi * 1.25) * 100) + '%';
      $('#wcFill').style.background = st.cls === 'ok' ? 'var(--good)' : st.cls === 'under' ? 'var(--bad)' : 'var(--warn)';
    }
    function save() {
      store.drafts[pr.key] = { text: editor.value, updated: Date.now() };
      var ok = saveStore();
      var d = new Date();
      $('#saveStatus').textContent = ok ? 'Saved ✓ ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : 'Could not save (storage unavailable)';
    }
    editor.addEventListener('input', function () {
      updateCount();
      $('#saveStatus').textContent = 'Saving…';
      clearTimeout(saveTimer); saveTimer = setTimeout(save, 300);
      if (!$('#ptab-analyser').hidden) renderAnalyser(pr, editor.value);
    });
    editor.addEventListener('blur', save);
    updateCount();
    if (store.drafts[pr.key] && store.drafts[pr.key].updated) $('#saveStatus').textContent = 'Draft restored (last saved ' + new Date(store.drafts[pr.key].updated).toLocaleString() + ')';

    $('#clearBtn').addEventListener('click', function () {
      if (!editor.value || confirm('Delete this draft permanently?')) { editor.value = ''; save(); updateCount(); }
    });
    $('#downloadBtn').addEventListener('click', function () {
      var blob = new Blob([pr.label + '\n\n' + editor.value + '\n\n(' + countWords(editor.value) + ' words)'], { type: 'text/plain' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ielts-' + pr.key.replace('/', '-') + '-draft.txt'; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });

    $all('[data-ptab]').forEach(function (b) {
      b.addEventListener('click', function () {
        var tab = b.getAttribute('data-ptab');
        $all('[data-ptab]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        ['rubric', 'analyser', 'compare'].forEach(function (t) { $('#ptab-' + t).hidden = t !== tab; });
        if (tab === 'analyser') renderAnalyser(pr, editor.value);
        if (tab === 'compare') renderCompare(pr, editor.value);
      });
    });
    renderRubric(pr);
  }

  function showFocusExit() {
    if ($('#focusExit')) return;
    var b = document.createElement('button');
    b.id = 'focusExit'; b.className = 'btn'; b.textContent = 'Exit focus (Esc)';
    b.style.cssText = 'position:fixed;top:10px;right:10px;z-index:50';
    b.addEventListener('click', exitFocus);
    document.body.appendChild(b);
  }
  function exitFocus() {
    document.body.classList.remove('focus');
    var b = $('#focusExit'); if (b) b.remove();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('focus')) exitFocus(); });

  function renderRubric(pr) {
    var saved = store.rubric[pr.key] || {}, groups = RUBRIC[pr.task], total = 0;
    groups.forEach(function (g) { total += g.items.length; });
    var html = '<div class="model-toolbar"><h2 style="margin:0">Band 9 self-check rubric</h2><span class="tag primary" id="rubricScore"></span></div>' +
      '<p class="small muted">Tick each item only if it is true of your draft. Run the <em>Draft analyser</em> tab for automatic checks. Unticked items show you exactly what to fix.</p>';
    groups.forEach(function (g, gi) {
      html += '<div class="check-group"><h4>' + esc(g.title) + '</h4>' + g.items.map(function (it, ii) {
        var id = gi + '-' + ii;
        return '<label class="check-item"><input type="checkbox" data-check="' + id + '"' + (saved[id] ? ' checked' : '') + '><span>' + esc(it) + '</span></label>';
      }).join('') + '</div>';
    });
    html += '<div class="btn-row" style="margin-top:.8rem"><button class="btn small" id="rubricReset">Untick all</button></div>';
    var box = $('#ptab-rubric'); box.innerHTML = html;
    function score() {
      var n = $all('[data-check]:checked', box).length;
      $('#rubricScore').textContent = n + ' / ' + total + ' checks met';
    }
    $all('[data-check]', box).forEach(function (c) {
      c.addEventListener('change', function () {
        store.rubric[pr.key] = store.rubric[pr.key] || {};
        store.rubric[pr.key][c.getAttribute('data-check')] = c.checked; saveStore(); score();
      });
    });
    $('#rubricReset').addEventListener('click', function () { store.rubric[pr.key] = {}; saveStore(); renderRubric(pr); });
    score();
  }

  var STOP = 'the a an and or but of to in on at by for from with as is are was were be been being this that these those it its their there which who whom whose than then so such into over between while whereas also not no more most less least can could would should will may might has have had do does did very much many some each other both all any one two three four five six i we they he she you our my his her them us per'.split(' ');
  var LINKERS = ['moreover', 'furthermore', 'in addition', 'additionally', 'firstly', 'secondly', 'thirdly', 'besides', 'also', 'on the other hand', 'however'];
  var BANNED_RX = [
    [/in today'?s (modern )?world|in this day and age/i, '"In today\'s (modern) world" / "In this day and age"'],
    [/double[- ]edged sword/i, '"double-edged sword"'],
    [/every coin has two sides/i, '"every coin has two sides"'],
    [/hot (topic|issue|debate)/i, '"hot topic/debate"'],
    [/this essay will/i, '"This essay will…"'],
    [/last but not least/i, '"Last but not least"'],
    [/in a nutshell/i, '"In a nutshell"'],
    [/above[- ]mentioned/i, '"above-mentioned"'],
    [/\b(a lot of|lots of)\b/i, '"a lot of / lots of" (informal)'],
    [/with the advent of/i, '"With the advent of…"'],
    [/pros and cons/i, '"pros and cons" (informal)'],
    [/since time immemorial|dawn of civili[sz]ation/i, '"since time immemorial"'],
    [/\b(kids|stuff|guys)\b/i, 'informal words (kids/stuff/guys)'],
    [/the given (graph|chart|table|diagram|map)/i, '"the given graph"'],
    [/it can be (clearly )?seen that/i, '"It can be (clearly) seen that…"'],
    [/(plays?|playing) an? (vital|pivotal|crucial) role/i, '"plays a vital/pivotal role"']
  ];

  function splitParas(text) { return text.split(/\n\s*\n|\n/).map(function (p) { return p.trim(); }).filter(Boolean); }
  function splitSentences(text) { return (text.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) || []).map(function (s) { return s.trim(); }).filter(Boolean); }

  function analyse(pr, text) {
    var out = [], n = countWords(text), t = TARGETS[pr.task];
    if (!text.trim()) return [{ lv: 'warn', m: 'Write something first — the analyser checks structure, overview, length, repetition and clichés as you type.' }];
    var st = wcState(n, pr.task);
    out.push({ lv: st.cls === 'ok' ? 'good' : st.cls === 'under' ? 'bad' : 'warn', m: st.msg });
    var paras = splitParas(text);
    if (paras.length === 4) out.push({ lv: 'good', m: '4 paragraphs detected — the standard Band 9 structure.' });
    else out.push({ lv: paras.length < 3 ? 'bad' : 'warn', m: paras.length + ' paragraph(s) detected. Aim for 4 (' + (pr.task === 't1' ? 'introduction, overview, body 1, body 2' : 'introduction, body 1, body 2, conclusion') + '). Separate paragraphs with a blank line.' });

    if (pr.task === 't1') {
      var ovIdx = -1;
      paras.forEach(function (p, i) { if (ovIdx === -1 && /^(overall|in general|in summary|generally speaking|it is clear (overall )?that|in brief)\b/i.test(p)) ovIdx = i; });
      if (ovIdx === -1) {
        var inside = paras.some(function (p) { return /\boverall\b/i.test(p); });
        out.push({ lv: 'bad', m: inside ? 'The word "overall" appears, but no paragraph starts with an overview. Put the overview in its own paragraph straight after the introduction.' : 'No overview found. Add a paragraph beginning "Overall," that summarises the 2–3 main features. Without it, Task Achievement is usually limited to Band 5–6.' });
      } else {
        var ov = paras[ovIdx], nums = (ov.match(/\d[\d,.]*%?/g) || null);
        out.push({ lv: ovIdx === 1 ? 'good' : 'warn', m: 'Overview found in paragraph ' + (ovIdx + 1) + (ovIdx === 1 ? ' (ideal position).' : '. Best position: paragraph 2, straight after the introduction.') });
        out.push(nums ? { lv: 'bad', m: 'Your overview contains numbers (' + nums.slice(0, 4).join(', ') + '). Remove them — describe the main features in words only.' } : { lv: 'good', m: 'Overview contains no numbers. ✓' });
      }
      if (/\b(in conclusion|to conclude|to sum up)\b/i.test(text)) out.push({ lv: 'warn', m: 'A Task 1 "conclusion" was detected. Task 1 needs an overview, not a conclusion — use those words for comparisons instead.' });
      if (/\b(i think|i believe|in my opinion|in my view)\b/i.test(text)) out.push({ lv: 'bad', m: 'Personal opinion detected. Task 1 is a factual report: describe the data only.' });
      var digits = (text.match(/\d+(\.\d+)?/g) || []).length;
      if (digits > 22) out.push({ lv: 'warn', m: digits + ' numbers used. This often means listing rather than selecting. Most Band 9 answers use about 8–16 figures.' });
      else if (digits < 5 && pr.item.visual.type !== 'svg' && pr.item.visual.type !== 'process' && pr.item.visual.type !== 'cycle') out.push({ lv: 'warn', m: 'Only ' + digits + ' figure(s) used. Support key features with accurate data in the body paragraphs.' });
      var cmp = (text.match(/\b(whereas|while|compared with|compared to|by contrast|in contrast|than|twice|times|respectively|versus|similarly|the highest|the lowest|outnumbered|exceeded|overtook|overtaking)\b/gi) || []).length;
      out.push(cmp >= 4 ? { lv: 'good', m: cmp + ' comparison markers found — you are comparing, not just listing.' } : { lv: 'warn', m: 'Only ' + cmp + ' comparison marker(s). Task 1 asks you to "make comparisons": try whereas, compared with, twice as…, by contrast.' });
    } else {
      var intro = paras[0] || '', concl = paras[paras.length - 1] || '';
      var posRx = /\b(i (strongly |largely |partly |entirely |completely )?(believe|agree|disagree|think|would argue|consider|am convinced)|in my (view|opinion)|from my perspective|outweigh|positive|negative|the (main|primary) (cause|reason)|can (best )?be (solved|addressed|tackled|eased))\b/i;
      out.push(posRx.test(intro) ? { lv: 'good', m: 'The introduction appears to state a position/answer.' } : { lv: 'warn', m: 'No clear position/answer detected in the introduction. State it in your second sentence (e.g. "I largely disagree, because…").' });
      if (paras.length > 1) {
        out.push(/^(in conclusion|to conclude|to sum up|overall|in summary)\b/i.test(concl) ? { lv: 'good', m: 'Conclusion is clearly signposted.' } : { lv: 'warn', m: 'Final paragraph does not look like a conclusion. Begin it with "In conclusion," and restate your position.' });
        if (!posRx.test(concl)) out.push({ lv: 'warn', m: 'No clear position detected in the conclusion. Restate the same position as in your introduction.' });
      }
      if (pr.item.id === 'discussion' && !/\b(i (believe|think|agree|would argue|am convinced)|in my (view|opinion))\b/i.test(text)) out.push({ lv: 'bad', m: 'Discussion essay without a personal opinion. "Give your own opinion" is a required part of the task.' });
      if (pr.item.id === 'adv-disadv' && !/outweigh|on balance/i.test(text)) out.push({ lv: 'warn', m: 'The question asks whether advantages OUTWEIGH disadvantages. Use "outweigh" or "on balance" to give an explicit judgement.' });
      paras.slice(1, -1).forEach(function (p, i) {
        var w = countWords(p);
        if (w < 60) out.push({ lv: 'warn', m: 'Body paragraph ' + (i + 1) + ' has only ' + w + ' words. Band 9 body paragraphs are usually 80–120 words: claim → explanation → example → link.' });
      });
    }

    // copied prompt chunks
    var pw = pr.item.prompt.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
    var tl = ' ' + text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ') + ' ', copied = [];
    for (var i = 0; i + 5 <= pw.length; i++) {
      var chunk = pw.slice(i, i + 5).join(' ');
      if (tl.indexOf(' ' + chunk + ' ') !== -1 && copied.indexOf(chunk) === -1) copied.push(chunk);
    }
    out.push(copied.length ? { lv: 'warn', m: 'Copied wording from the prompt: "' + copied.slice(0, 3).join('", "') + '". Paraphrase — copied language earns no lexical credit.' } : { lv: 'good', m: 'No long phrases copied from the prompt.' });

    // banned phrases
    var found = BANNED_RX.filter(function (b) { return b[0].test(text); }).map(function (b) { return b[1]; });
    out.push(found.length ? { lv: 'bad', m: 'Clichés / template phrases: ' + found.join('; ') + '. See Common Errors → Banned phrases for alternatives.' } : { lv: 'good', m: 'No banned clichés detected.' });

    // linker overuse
    var sents = splitSentences(text), starts = 0, startList = {};
    sents.forEach(function (s) {
      var low = s.toLowerCase();
      LINKERS.forEach(function (l) { if (low.indexOf(l + ',') === 0 || low.indexOf(l + ' ') === 0) { starts++; startList[l] = (startList[l] || 0) + 1; } });
    });
    var ratio = sents.length ? starts / sents.length : 0;
    if (starts >= 4 && ratio > 0.35) out.push({ lv: 'warn', m: starts + ' of ' + sents.length + ' sentences start with an additive linker (' + Object.keys(startList).join(', ') + '). This reads as mechanical — combine ideas or use referencing (this, such, these).' });
    else out.push({ lv: 'good', m: 'Linking words are not over-used at sentence starts.' });

    // sentence length variety
    if (sents.length >= 4) {
      var lens = sents.map(countWords), avg = lens.reduce(function (a, b) { return a + b; }, 0) / lens.length;
      var sd = Math.sqrt(lens.reduce(function (a, b) { return a + (b - avg) * (b - avg); }, 0) / lens.length);
      var longest = Math.max.apply(null, lens);
      if (longest > 50) out.push({ lv: 'warn', m: 'One sentence has ' + longest + ' words. Very long sentences increase grammar and punctuation risk; consider splitting it.' });
      out.push(sd >= 5 ? { lv: 'good', m: 'Good sentence-length variety (average ' + avg.toFixed(0) + ' words).' } : { lv: 'warn', m: 'Sentence lengths are very uniform (average ' + avg.toFixed(0) + ' words). Mix one short, emphatic sentence with longer complex ones.' });
    }

    // repetition
    var freq = {};
    (text.toLowerCase().match(/[a-z']+/g) || []).forEach(function (w) { if (w.length > 3 && STOP.indexOf(w) === -1) freq[w] = (freq[w] || 0) + 1; });
    var limit = pr.task === 't1' ? 4 : 5;
    var keyWords = (pr.item.prompt.toLowerCase().match(/[a-z']+/g) || []);
    var rep = Object.keys(freq).filter(function (w) { return freq[w] > limit && keyWords.indexOf(w) === -1; }).sort(function (a, b) { return freq[b] - freq[a]; });
    out.push(rep.length ? { lv: 'warn', m: 'Repeated words: ' + rep.slice(0, 6).map(function (w) { return '"' + w + '" ×' + freq[w]; }).join(', ') + '. Vary with synonyms or referencing (see the Vocabulary Bank).' } : { lv: 'good', m: 'No heavily repeated content words.' });

    // common slips
    var slips = [];
    if (/\brised\b/i.test(text)) slips.push('"rised" → "rose"/"raised"');
    if (/\bthe number of [a-z]+ (were|have)\b/i.test(text)) slips.push('"the number of … were" → "was"');
    if (/\bamount of (people|students|cars|visitors|tourists|workers|employees|households)\b/i.test(text)) slips.push('"amount of" + countable noun → "number of"');
    if (/\bpeoples\b/i.test(text)) slips.push('"peoples" → "people"');
    if (/\bpercents\b/i.test(text)) slips.push('"percents" → "per cent"/"percentage points"');
    if (/\bincreased? of \d/i.test(text)) slips.push('"increase(d) of 10%" → "increased by 10%"');
    if (/\bin the other hand\b/i.test(text)) slips.push('"in the other hand" → "on the other hand"');
    if (slips.length) out.push({ lv: 'bad', m: 'Possible grammar slips: ' + slips.join('; ') + '.' });

    return out;
  }

  function renderAnalyser(pr, text) {
    var res = analyse(pr, text), icons = { good: '✓', warn: '!', bad: '✗' };
    var box = $('#ptab-analyser');
    box.innerHTML = '<h2 style="margin-top:0">Draft analyser</h2><p class="small muted">Automatic checks of structure and surface features. They cannot judge the quality of your ideas or every grammar point — use them together with the rubric and the model comparison.</p>' +
      res.map(function (r) { return '<div class="auto-item"><span class="auto-icon ' + r.lv + '">' + icons[r.lv] + '</span><span>' + esc(r.m) + '</span></div>'; }).join('');
  }

  function phraseVariants(p) {
    return p.split(/\s*\/\s*/).map(function (v) {
      return v.replace(/\(.*?\)/g, ' ').replace(/[…]|\.\.\./g, ' ').replace(/\b[XY]\b/g, ' ').replace(/[^A-Za-z\s'-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    }).filter(function (v) { return v.split(' ').length >= 2 || v.length > 6; });
  }

  function renderCompare(pr, text) {
    var model = modelText(pr.task, pr.item);
    var phrases = pr.task === 't1' ? pr.item.collocations.map(function (c) { return c.p; }) : pr.item.phrases.map(function (c) { return c.p; });
    var low = text.toLowerCase(), used = 0;
    var list = phrases.map(function (p) {
      var hit = phraseVariants(p).some(function (v) {
        var core = v.split(' ').slice(0, 3).join(' ');
        return core && low.indexOf(core) !== -1;
      });
      if (hit) used++;
      return '<li><span class="' + (hit ? 'yes' : 'no') + '">' + (hit ? '✓' : '○') + '</span> ' + esc(p) + '</li>';
    }).join('');
    var n = countWords(text), mn = countWords(model);
    $('#ptab-compare').innerHTML = '<div class="compare"><div class="pane"><h4>Your draft <span class="tag">' + n + ' words</span></h4>' + (text.trim() ? esc(text) : '<span class="muted">Your draft is empty.</span>') + '</div>' +
      '<div class="pane"><h4>Band 9 model <span class="tag good">' + mn + ' words</span></h4>' + esc(model) + '</div></div>' +
      '<div class="card"><div class="model-toolbar"><h3 style="margin:0">Key phrases for this prompt</h3><span class="tag primary">' + used + ' / ' + phrases.length + ' used</span></div><ul class="phrase-check">' + list + '</ul>' +
      '<p class="small muted">Comparison questions to ask yourself: Did I group the information the same way? Is my overview/position as clear? Where did the model compare or explain where I only described? Which sentence of mine would an examiner find hardest to read?</p>' +
      '<a class="btn small" href="#/' + (pr.baseKey || pr.key) + '">Open the full annotated model →</a></div>';
  }

  window.addEventListener('beforeunload', function () {
    var ed = $('#editor');
    if (ed && store.current) store.drafts[store.current] = { text: ed.value, updated: Date.now() };
    saveStore();
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      var ed = $('#editor');
      if (ed && store.current) store.drafts[store.current] = { text: ed.value, updated: Date.now() };
      saveStore();
    } else updateTimerUI();
  });

  /* ------------------------------------------------------------ router */
  function route() {
    var hash = location.hash || '#/home', parts = hash.replace(/^#\/?/, '').split('/');
    document.body.classList.remove('nav-open');
    if (parts[0] !== 'practice') exitFocus();
    var html = null, item;
    switch (parts[0]) {
      case 'blueprint': html = pageBlueprint(); break;
      case 'rules': html = pageRules(); break;
      case 't1': item = findItem('t1', parts[1]); if (item) html = pageT1(item); break;
      case 't2': item = findItem('t2', parts[1]); if (item) html = pageT2(item); break;
      case 'vocab': html = pageVocab(); break;
      case 'vocab-quiz': html = pageVocabQuiz(); break;
      case 'errors': html = pageErrors(); break;
      case 'quickref': html = pageQuickRef(); break;
      case 'practice':
        markActive(hash); pagePractice(parts[1] ? parts[1] + '/' + parts[2] : null);
        window.scrollTo(0, 0); return;
      default: html = pageHome();
    }
    if (html === null) html = pageHome();
    view.innerHTML = html;
    markActive(hash);
    window.scrollTo(0, 0);
    var title = (view.querySelector('h1') || {}).textContent;
    document.title = (title ? title + ' · ' : '') + 'IELTS Writing Band 9 Studio';
    if (parts[0] === 't1' && item) { bindModelToggle(LAST_T1_PARAGRAPHS); bindReviewToggle(); bindExampleTabs(item); }
    if (parts[0] === 't2' && item) { bindModelToggle(null); bindReviewToggle(); bindExampleTabs(item); }
    if (parts[0] === 'vocab') bindVocab();
    if (parts[0] === 'vocab-quiz') bindVocabQuiz();
    if (parts[0] === 'errors') bindJumps();
    var dateInput = $('#examDateInput');
    if (dateInput) dateInput.addEventListener('change', function () { if (dateInput.value) { store.examDate = dateInput.value; saveStore(); renderCountdown(); route(); } });
  }

  renderNav();
  renderCountdown();
  window.addEventListener('hashchange', route);
  route();
})();
