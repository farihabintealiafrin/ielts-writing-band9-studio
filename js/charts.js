/* Inline SVG renderers for Task 1 visual prompts. No dependencies. */
(function () {
  'use strict';

  var PALETTE = ['#2f5fb3', '#d9792b', '#2a9d8f', '#8e5bb5', '#c4a01f', '#6b7280'];
  var DASHES = ['', '6 4', '2 3', '10 3 2 3'];
  var MARKERS = ['circle', 'square', 'triangle', 'diamond'];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function wrap(text, maxChars) {
    var words = String(text).split(/\s+/), lines = [], cur = '';
    words.forEach(function (w) {
      if ((cur + ' ' + w).trim().length > maxChars && cur) { lines.push(cur); cur = w; }
      else { cur = (cur + ' ' + w).trim(); }
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function textBlock(x, y, text, maxChars, opts) {
    opts = opts || {};
    var lines = wrap(text, maxChars), lh = opts.lh || 14;
    var anchor = opts.anchor || 'middle';
    var out = '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" class="' + (opts.cls || 'svg-small') + '">';
    lines.forEach(function (l, i) { out += '<tspan x="' + x + '" dy="' + (i === 0 ? 0 : lh) + '">' + esc(l) + '</tspan>'; });
    return out + '</text>';
  }

  function marker(shape, x, y, color) {
    switch (shape) {
      case 'square': return '<rect x="' + (x - 4) + '" y="' + (y - 4) + '" width="8" height="8" fill="' + color + '"/>';
      case 'triangle': return '<polygon points="' + x + ',' + (y - 5) + ' ' + (x - 5) + ',' + (y + 4) + ' ' + (x + 5) + ',' + (y + 4) + '" fill="' + color + '"/>';
      case 'diamond': return '<polygon points="' + x + ',' + (y - 5) + ' ' + (x + 5) + ',' + y + ' ' + x + ',' + (y + 5) + ' ' + (x - 5) + ',' + y + '" fill="' + color + '"/>';
      default: return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + color + '"/>';
    }
  }

  function svgOpen(w, h, label) {
    return '<svg class="visual-svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label || 'chart') + '" xmlns="http://www.w3.org/2000/svg">';
  }

  function legend(series, x, y, w, kind) {
    var out = '', per = Math.floor(w / Math.min(series.length, 4)), row = 0, col = 0;
    series.forEach(function (s, i) {
      var lx = x + col * per, ly = y + row * 20, c = s.color || PALETTE[i % PALETTE.length];
      if (kind === 'line') {
        out += '<line x1="' + lx + '" y1="' + ly + '" x2="' + (lx + 24) + '" y2="' + ly + '" stroke="' + c + '" stroke-width="2.5" stroke-dasharray="' + DASHES[i % 4] + '"/>' + marker(MARKERS[i % 4], lx + 12, ly, c);
      } else {
        out += '<rect x="' + lx + '" y="' + (ly - 6) + '" width="14" height="12" fill="' + c + '" rx="2"/>';
      }
      out += '<text x="' + (lx + 30) + '" y="' + (ly + 4) + '" class="svg-small">' + esc(s.name) + '</text>';
      col++; if (col === 4) { col = 0; row++; }
    });
    return out;
  }

  function axes(m, W, H, yMax, yStep, yLabel, fmt) {
    var out = '', ph = H - m.t - m.b;
    for (var v = 0; v <= yMax + 1e-9; v += yStep) {
      var y = m.t + ph - (v / yMax) * ph;
      out += '<line x1="' + m.l + '" y1="' + y + '" x2="' + (W - m.r) + '" y2="' + y + '" class="svg-grid"/>';
      out += '<text x="' + (m.l - 8) + '" y="' + (y + 4) + '" text-anchor="end" class="svg-small">' + (fmt ? fmt(v) : v) + '</text>';
    }
    out += '<line x1="' + m.l + '" y1="' + m.t + '" x2="' + m.l + '" y2="' + (H - m.b) + '" class="svg-axis"/>';
    out += '<line x1="' + m.l + '" y1="' + (H - m.b) + '" x2="' + (W - m.r) + '" y2="' + (H - m.b) + '" class="svg-axis"/>';
    if (yLabel) out += '<text transform="translate(16,' + (m.t + ph / 2) + ') rotate(-90)" text-anchor="middle" class="svg-small">' + esc(yLabel) + '</text>';
    return out;
  }

  function line(v) {
    var W = 640, H = 400, m = { l: 64, r: 24, t: 48, b: 86 };
    var pw = W - m.l - m.r, ph = H - m.t - m.b, n = v.xLabels.length;
    var out = svgOpen(W, H, v.title) + '<text x="' + (W / 2) + '" y="24" text-anchor="middle" class="svg-title">' + esc(v.title) + '</text>';
    out += axes(m, W, H, v.yMax, v.yStep, v.yLabel, v.yFormat);
    function px(i) { return m.l + (n === 1 ? pw / 2 : (i / (n - 1)) * (pw - 30) + 15); }
    function py(val) { return m.t + ph - (val / v.yMax) * ph; }
    v.xLabels.forEach(function (lab, i) {
      out += '<text x="' + px(i) + '" y="' + (H - m.b + 18) + '" text-anchor="middle" class="svg-small">' + esc(lab) + '</text>';
    });
    if (v.xAxisTitle) out += '<text x="' + (m.l + pw / 2) + '" y="' + (H - m.b + 36) + '" text-anchor="middle" class="svg-small">' + esc(v.xAxisTitle) + '</text>';
    v.series.forEach(function (s, si) {
      var c = s.color || PALETTE[si % PALETTE.length];
      var pts = s.values.map(function (val, i) { return px(i) + ',' + py(val); }).join(' ');
      out += '<polyline points="' + pts + '" fill="none" stroke="' + c + '" stroke-width="2.5" stroke-dasharray="' + DASHES[si % 4] + '"/>';
      s.values.forEach(function (val, i) { out += marker(MARKERS[si % 4], px(i), py(val), c); });
    });
    out += legend(v.series, m.l, H - 30, pw, 'line');
    return out + '</svg>';
  }

  function bar(v) {
    var W = 640, H = 400, m = { l: 64, r: 24, t: 48, b: 86 };
    var pw = W - m.l - m.r, ph = H - m.t - m.b, nc = v.categories.length, ns = v.series.length;
    var out = svgOpen(W, H, v.title) + '<text x="' + (W / 2) + '" y="24" text-anchor="middle" class="svg-title">' + esc(v.title) + '</text>';
    out += axes(m, W, H, v.yMax, v.yStep, v.yLabel, v.yFormat);
    var groupW = pw / nc, barW = Math.min(34, (groupW * 0.78) / ns);
    v.categories.forEach(function (cat, ci) {
      var gx = m.l + ci * groupW + (groupW - barW * ns) / 2;
      v.series.forEach(function (s, si) {
        var val = s.values[ci], h = (val / v.yMax) * ph, x = gx + si * barW, y = m.t + ph - h;
        var c = s.color || PALETTE[si % PALETTE.length];
        out += '<rect x="' + x + '" y="' + y + '" width="' + (barW - 2) + '" height="' + h + '" fill="' + c + '"><title>' + esc(s.name + ', ' + cat + ': ' + val + (v.unit || '')) + '</title></rect>';
        if (v.valueLabels) out += '<text x="' + (x + (barW - 2) / 2) + '" y="' + (y - 4) + '" text-anchor="middle" class="svg-tiny">' + val + '</text>';
      });
      out += '<text x="' + (m.l + ci * groupW + groupW / 2) + '" y="' + (H - m.b + 18) + '" text-anchor="middle" class="svg-small">' + esc(cat) + '</text>';
    });
    if (v.xAxisTitle) out += '<text x="' + (m.l + pw / 2) + '" y="' + (H - m.b + 36) + '" text-anchor="middle" class="svg-small">' + esc(v.xAxisTitle) + '</text>';
    if (ns > 1 || v.forceLegend) out += legend(v.series, m.l, H - 26, pw, 'bar');
    return out + '</svg>';
  }

  function pie(v) {
    var n = v.pies.length, W = 640, H = 400, r = 105;
    var out = svgOpen(W, H, v.title) + '<text x="' + (W / 2) + '" y="24" text-anchor="middle" class="svg-title">' + esc(v.title) + '</text>';
    var labels = v.pies[0].slices.map(function (s) { return s.label; });
    v.pies.forEach(function (p, pi) {
      var cx = W / (n * 2) * (pi * 2 + 1), cy = 190, total = 0, a0 = -Math.PI / 2;
      p.slices.forEach(function (s) { total += s.value; });
      out += '<text x="' + cx + '" y="62" text-anchor="middle" class="svg-sub">' + esc(p.title) + '</text>';
      p.slices.forEach(function (s) {
        var ci = labels.indexOf(s.label), c = PALETTE[ci % PALETTE.length];
        var a1 = a0 + (s.value / total) * Math.PI * 2, large = (a1 - a0) > Math.PI ? 1 : 0;
        var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        out += '<path d="M' + cx + ',' + cy + ' L' + x0 + ',' + y0 + ' A' + r + ',' + r + ' 0 ' + large + ' 1 ' + x1 + ',' + y1 + ' Z" fill="' + c + '" stroke="#fff" stroke-width="2"><title>' + esc(s.label + ': ' + s.value + '%') + '</title></path>';
        var am = (a0 + a1) / 2, lr = s.value < 8 ? r + 16 : r * 0.64;
        out += '<text x="' + (cx + lr * Math.cos(am)) + '" y="' + (cy + lr * Math.sin(am) + 4) + '" text-anchor="middle" class="' + (s.value < 8 ? 'svg-small' : 'svg-pie-label') + '">' + s.value + '%</text>';
        a0 = a1;
      });
    });
    out += legend(labels.map(function (l, i) { return { name: l, color: PALETTE[i % PALETTE.length] }; }).slice(0, 4), 60, H - 52, W - 120, 'bar');
    if (labels.length > 4) out += legend(labels.slice(4).map(function (l, i) { return { name: l, color: PALETTE[(i + 4) % PALETTE.length] }; }), 60, H - 28, W - 120, 'bar');
    return out + '</svg>';
  }

  function table(v) {
    var cols = v.columns.length, rows = v.rows.length;
    var firstW = v.firstColWidth || 150, W = 640, cw = (W - 20 - firstW) / (cols - 1), rh = 34;
    var H = 60 + rh * (rows + 1) + (v.note ? 30 : 10) + (v.headerTall ? 18 : 0);
    var hh = rh + (v.headerTall ? 18 : 0);
    var out = svgOpen(W, H, v.title) + '<text x="' + (W / 2) + '" y="24" text-anchor="middle" class="svg-title">' + esc(v.title) + '</text>';
    var top = 44, left = 10;
    out += '<rect x="' + left + '" y="' + top + '" width="' + (W - 20) + '" height="' + hh + '" class="svg-th-bg"/>';
    v.columns.forEach(function (c, i) {
      var x = i === 0 ? left + 10 : left + firstW + cw * (i - 1) + cw / 2;
      out += textBlock(x, top + 20, c, i === 0 ? 20 : 18, { anchor: i === 0 ? 'start' : 'middle', cls: 'svg-th' , lh: 14});
    });
    v.rows.forEach(function (r, ri) {
      var y = top + hh + ri * rh;
      if (ri % 2 === 1) out += '<rect x="' + left + '" y="' + y + '" width="' + (W - 20) + '" height="' + rh + '" class="svg-row-alt"/>';
      r.forEach(function (cell, i) {
        var x = i === 0 ? left + 10 : left + firstW + cw * (i - 1) + cw / 2;
        out += '<text x="' + x + '" y="' + (y + 22) + '" text-anchor="' + (i === 0 ? 'start' : 'middle') + '" class="' + (i === 0 ? 'svg-td-head' : 'svg-td') + '">' + esc(cell) + '</text>';
      });
    });
    var bottom = top + hh + rows * rh;
    out += '<rect x="' + left + '" y="' + top + '" width="' + (W - 20) + '" height="' + (bottom - top) + '" fill="none" class="svg-axis"/>';
    for (var i = 1; i < cols; i++) {
      var lx = left + firstW + cw * (i - 1);
      out += '<line x1="' + lx + '" y1="' + top + '" x2="' + lx + '" y2="' + bottom + '" class="svg-grid"/>';
    }
    if (v.note) out += '<text x="' + left + '" y="' + (bottom + 22) + '" class="svg-small">' + esc(v.note) + '</text>';
    return out + '</svg>';
  }

  function arrowDefs(id) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="svg-arrowhead"/></marker></defs>';
  }

  function process(v) {
    var perRow = 4, n = v.stages.length, rowsN = Math.ceil(n / perRow);
    var W = 660, bw = 136, bh = 112, gapX = 30, gapY = 56, top = 52, left = 18;
    var H = top + rowsN * (bh + gapY) + (v.byproduct ? 40 : 0);
    var id = 'arr' + Math.random().toString(36).slice(2, 7);
    var out = svgOpen(W, H, v.title) + arrowDefs(id) + '<text x="' + (W / 2) + '" y="26" text-anchor="middle" class="svg-title">' + esc(v.title) + '</text>';
    var pos = [];
    v.stages.forEach(function (s, i) {
      var row = Math.floor(i / perRow), col = i % perRow;
      if (row % 2 === 1) col = perRow - 1 - col; // snake layout
      var x = left + col * (bw + gapX), y = top + row * (bh + gapY);
      pos.push({ x: x, y: y, row: row, col: col });
      out += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="10" class="svg-stage"/>';
      out += '<circle cx="' + (x + 16) + '" cy="' + (y + 16) + '" r="11" class="svg-stage-num"/><text x="' + (x + 16) + '" y="' + (y + 20) + '" text-anchor="middle" class="svg-num">' + (i + 1) + '</text>';
      var tl = wrap(s.title, 16).length;
      out += textBlock(x + bw / 2 + 8, y + 21, s.title, 16, { cls: 'svg-stage-title' });
      out += textBlock(x + bw / 2, y + 44 + (tl - 1) * 14, s.detail, 24, { cls: 'svg-tiny', lh: 12 });
    });
    for (var i = 0; i < n - 1; i++) {
      var a = pos[i], b = pos[i + 1], d;
      if (a.row === b.row) {
        if (b.col > a.col) d = 'M' + (a.x + bw) + ',' + (a.y + bh / 2) + ' L' + (b.x - 2) + ',' + (b.y + bh / 2);
        else d = 'M' + a.x + ',' + (a.y + bh / 2) + ' L' + (b.x + bw + 2) + ',' + (b.y + bh / 2);
      } else d = 'M' + (a.x + bw / 2) + ',' + (a.y + bh) + ' L' + (b.x + bw / 2) + ',' + (b.y - 2);
      out += '<path d="' + d + '" class="svg-flow" marker-end="url(#' + id + ')"/>';
    }
    if (v.byproduct) {
      var p = pos[v.byproduct.from], bx = p.x, by = top + rowsN * (bh + gapY) - gapY + 14;
      out += '<path d="M' + (p.x + bw / 2) + ',' + (p.y + bh) + ' L' + (p.x + bw / 2) + ',' + (by - 2) + '" class="svg-flow dashed" marker-end="url(#' + id + ')"/>';
      out += '<rect x="' + (bx - 30) + '" y="' + by + '" width="' + (bw + 60) + '" height="34" rx="8" class="svg-byproduct"/>';
      out += textBlock(p.x + bw / 2, by + 15, v.byproduct.text, 32, { cls: 'svg-tiny', lh: 12 });
    }
    return out + '</svg>';
  }

  function cycle(v) {
    var n = v.stages.length, W = 660, H = 560, cx = 330, cy = 300, R = 200, bw = 176, bh = 104;
    var id = 'arr' + Math.random().toString(36).slice(2, 7);
    var out = svgOpen(W, H, v.title) + arrowDefs(id) + '<text x="' + (W / 2) + '" y="26" text-anchor="middle" class="svg-title">' + esc(v.title) + '</text>';
    var pos = v.stages.map(function (s, i) {
      var a = -Math.PI / 2 + (i / n) * Math.PI * 2;
      return { x: cx + R * Math.cos(a) * 1.15, y: cy + R * Math.sin(a) * 1.0, a: a };
    });
    // arrows along circle
    for (var i = 0; i < n; i++) {
      var a0 = pos[i].a + 0.42, a1 = pos[(i + 1) % n].a - 0.42;
      if (a1 < a0) a1 += Math.PI * 2;
      var rr = R * 0.86;
      var x0 = cx + rr * Math.cos(a0) * 1.15, y0 = cy + rr * Math.sin(a0), x1 = cx + rr * Math.cos(a1) * 1.15, y1 = cy + rr * Math.sin(a1);
      out += '<path d="M' + x0 + ',' + y0 + ' A' + (rr * 1.15) + ',' + rr + ' 0 0 1 ' + x1 + ',' + y1 + '" class="svg-flow" marker-end="url(#' + id + ')"/>';
    }
    pos.forEach(function (p, i) {
      var s = v.stages[i], x = p.x - bw / 2, y = p.y - bh / 2;
      out += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="12" class="svg-stage"/>';
      out += '<circle cx="' + (x + 16) + '" cy="' + (y + 16) + '" r="11" class="svg-stage-num"/><text x="' + (x + 16) + '" y="' + (y + 20) + '" text-anchor="middle" class="svg-num">' + (i + 1) + '</text>';
      out += textBlock(p.x + 8, y + 21, s.title, 22, { cls: 'svg-stage-title' });
      out += textBlock(p.x, y + 42, s.detail, 30, { cls: 'svg-tiny', lh: 12 });
    });
    if (v.center) {
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="62" class="svg-center"/>';
      out += textBlock(cx, cy - 12, v.center, 18, { cls: 'svg-small', lh: 14 });
    }
    return out + '</svg>';
  }

  function render(v) {
    if (!v) return '';
    switch (v.type) {
      case 'line': return line(v);
      case 'bar': return bar(v);
      case 'pie': return pie(v);
      case 'table': return table(v);
      case 'process': return process(v);
      case 'cycle': return cycle(v);
      case 'svg': return v.svg;
      case 'mixed': return v.parts.map(render).join('');
      default: return '';
    }
  }

  window.IELTSCharts = { render: render };
})();
