/* Task 1 content: prompts, visuals, strategies, Band 9 model answers with sentence notes. */
(function () {
  'use strict';

  function mapPanel(ox, present) {
    var g = '<g transform="translate(' + ox + ',52)">';
    g += '<rect x="0" y="0" width="350" height="262" class="map-frame"/>';
    g += '<rect x="0" y="216" width="350" height="46" class="map-sea"/><text x="300" y="250" class="svg-small map-label-sea">SEA</text>';
    g += '<path d="M222,216 L222,200 Q280,194 338,200 L338,216 Z" class="map-beach"/><text x="280" y="212" text-anchor="middle" class="svg-tiny">Beach</text>';
    g += '<rect x="0" y="118" width="350" height="13" class="map-road"/><text x="300" y="128" text-anchor="middle" class="svg-tiny map-road-label">Main road</text>';
    // houses south of the road (unchanged)
    var hx = [28, 48, 68, 88, 38, 58, 78, 98];
    hx.forEach(function (x, i) { g += '<rect x="' + x + '" y="' + (i < 4 ? 146 : 166) + '" width="12" height="11" class="map-house"/>'; });
    g += '<text x="116" y="166" text-anchor="start" class="svg-tiny">Houses</text>';
    if (!present) {
      g += '<rect x="14" y="14" width="172" height="92" class="map-farm"/>';
      for (var fy = 24; fy < 104; fy += 10) g += '<line x1="20" y1="' + fy + '" x2="180" y2="' + fy + '" class="map-farm-line"/>';
      g += '<rect x="66" y="50" width="68" height="18" rx="4" class="map-label-bg"/><text x="100" y="63" text-anchor="middle" class="svg-small">Farmland</text>';
      for (var tx = 212; tx <= 334; tx += 20) for (var ty = 26; ty <= 100; ty += 20) g += '<circle cx="' + tx + '" cy="' + ty + '" r="8" class="map-tree"/>';
      g += '<rect x="248" y="54" width="54" height="18" rx="4" class="map-label-bg"/><text x="275" y="67" text-anchor="middle" class="svg-small">Forest</text>';
      g += '<rect x="34" y="216" width="8" height="18" class="map-jetty"/><rect x="112" y="216" width="8" height="18" class="map-jetty"/>';
      g += '<path d="M52,232 l18,0 l-4,6 l-10,0 z" class="map-boat"/><path d="M80,236 l18,0 l-4,6 l-10,0 z" class="map-boat"/>';
      g += '<text x="78" y="212" text-anchor="middle" class="svg-tiny">Fishing harbour</text>';
    } else {
      for (var ex = 18; ex <= 122; ex += 17) for (var ey = 18; ey <= 96; ey += 15) g += '<rect x="' + ex + '" y="' + ey + '" width="11" height="10" class="map-house new"/>';
      g += '<rect x="22" y="50" width="98" height="18" rx="4" class="map-label-bg"/><text x="71" y="63" text-anchor="middle" class="svg-small">Housing estate</text>';
      g += '<rect x="139" y="34" width="9" height="84" class="map-road"/>';
      g += '<rect x="154" y="38" width="40" height="56" class="map-building"/><text x="174" y="70" text-anchor="middle" class="svg-tiny">School</text>';
      g += '<rect x="208" y="34" width="58" height="66" class="map-building hotel"/><text x="237" y="71" text-anchor="middle" class="svg-small">Hotel</text>';
      for (var tx2 = 284; tx2 <= 334; tx2 += 17) for (var ty2 = 26; ty2 <= 100; ty2 += 18) g += '<circle cx="' + tx2 + '" cy="' + ty2 + '" r="7.5" class="map-tree"/>';
      g += '<rect x="286" y="54" width="48" height="18" rx="4" class="map-label-bg"/><text x="310" y="67" text-anchor="middle" class="svg-small">Forest</text>';
      g += '<rect x="250" y="148" width="62" height="38" class="map-carpark"/><text x="281" y="166" text-anchor="middle" class="svg-small">P</text><text x="281" y="180" text-anchor="middle" class="svg-tiny">Car park</text>';
      for (var jx = 34; jx <= 112; jx += 26) g += '<rect x="' + jx + '" y="216" width="6" height="22" class="map-jetty"/>';
      g += '<path d="M50,240 l0,-14 l8,14 z" class="map-yacht"/><path d="M76,240 l0,-14 l8,14 z" class="map-yacht"/><path d="M102,240 l0,-14 l8,14 z" class="map-yacht"/>';
      g += '<text x="74" y="212" text-anchor="middle" class="svg-tiny">Marina</text>';
      g += '<rect x="128" y="190" width="28" height="16" class="map-building"/><text x="142" y="202" text-anchor="middle" class="svg-tiny">Café</text>';
      g += '<path d="M120,212 Q170,206 222,208" class="map-path"/><text x="188" y="200" text-anchor="middle" class="svg-tiny">Footpath</text>';
    }
    return g + '</g>';
  }

  var MAP_SVG = '<svg class="visual-svg" viewBox="0 0 740 330" role="img" aria-label="Maps of Fernmouth village in 2000 and today" xmlns="http://www.w3.org/2000/svg">' +
    '<text x="190" y="40" text-anchor="middle" class="svg-sub">Fernmouth — 2000</text>' +
    '<text x="550" y="40" text-anchor="middle" class="svg-sub">Fernmouth — today</text>' +
    '<g transform="translate(370,18)"><line x1="0" y1="18" x2="0" y2="2" class="svg-axis"/><path d="M-4,7 L0,0 L4,7 z" class="svg-arrowhead"/><text x="0" y="-4" text-anchor="middle" class="svg-tiny">N</text></g>' +
    mapPanel(10, false) + mapPanel(380, true) + '</svg>';

  window.TASK1 = [
    /* ---------------------------------------------------------------- LINE */
    {
      id: 'line',
      nav: 'Line Graph',
      title: 'Line Graph — trends over time',
      focus: 'Trends, rates of change, peaks, plateaus, crossover points',
      prompt: 'The line graph below shows the average number of hours per week that adults in the UK spent on three leisure activities between 2000 and 2020.',
      visual: {
        type: 'line', title: 'Average weekly hours spent on leisure activities, UK adults, 2000–2020',
        xLabels: ['2000', '2004', '2008', '2012', '2016', '2020'], yMax: 25, yStep: 5, yLabel: 'Hours per week',
        series: [
          { name: 'Watching TV', values: [18, 19, 20, 17, 14, 12] },
          { name: 'Using the internet', values: [3, 6, 10, 15, 20, 24] },
          { name: 'Reading', values: [6, 6, 5.5, 5.5, 5, 5] }
        ]
      },
      strategy: [
        'Read the title and axes first: the unit is hours per week, the period is 2000–2020 (past tense throughout).',
        'Identify the "big story" for each line before looking at single values: Internet = huge, continuous rise; TV = slight rise to a peak, then decline; Reading = almost flat.',
        'Find the moments that matter: the starting gap (TV 18 vs internet 3), TV\'s peak (2008), the crossover (between 2012 and 2016), and the end point (internet 24 vs TV 12).',
        'Write the overview from the big stories only — no numbers. Mention the reversal in ranking (internet overtakes TV) because that is the most significant feature.',
        'Group the body: Body 1 = television (the line that changes direction). Body 2 = internet (the opposite trajectory) + reading (stability, compared back to the internet).',
        'Choose 6–9 numbers in total. Use comparisons (six times, eightfold, a third lower) instead of repeating raw figures.'
      ],
      grouping: 'Group by trend shape, not by year. Television and internet are natural opposites (decline vs rise, with a crossover), so the crossover links the two body paragraphs. Reading is the "stable" line: describe it in one sentence and connect it to a bigger line so it is compared, not listed.',
      outliers: null,
      paragraphs: [
        { label: 'Introduction — paraphrase of the prompt', sentences: [
          { s: 'The line graph compares the average weekly time that adults in the UK devoted to three leisure pursuits — watching television, using the internet and reading — over the two decades from 2000 to 2020.',
            n: 'Paraphrase, not copy: "shows" → "compares", "hours per week" → "weekly time", "activities" → "leisure pursuits", "between 2000 and 2020" → "over the two decades from 2000 to 2020". Naming all three lines tells the reader what follows. One sentence is enough.' }
        ]},
        { label: 'Overview — main features, zero numbers', sentences: [
          { s: 'Overall, internet use rose dramatically, climbing from a minor activity to the most time-consuming pastime by the end of the period, whereas television viewing declined after peaking in the late 2000s.',
            n: 'Starts with "Overall" so the examiner instantly finds the overview. It contains no numbers, only the two biggest stories: the internet\'s rise to first place and the reversal of TV. This is the single most important sentence for Task Achievement.' },
          { s: 'Reading, by contrast, remained remarkably stable throughout.',
            n: 'A short sentence accounts for the third line. Moving from a long sentence to a short one shows control of sentence length — a Band 9 feature that sounds natural rather than forced.' }
        ]},
        { label: 'Body 1 — television (and the starting gap)', sentences: [
          { s: 'At the start of the period, television dominated leisure time at 18 hours a week, six times the figure for internet use, which stood at just 3 hours.',
            n: 'Data is compared, not listed: "six times the figure" turns two numbers into a relationship. The non-defining relative clause ("which stood at…") adds a figure without a new sentence.' },
          { s: 'Viewing edged up to a peak of 20 hours in 2008 but then fell consistently, finishing at 12 hours in 2020, a third lower than its initial level.',
            n: 'Precise trend verbs: "edged up" (small rise), "peak", "fell consistently". The final phrase interprets the change (18 → 12 = one third lower) instead of repeating numbers. Note the accurate past simple for completed past data.' }
        ]},
        { label: 'Body 2 — internet and reading', sentences: [
          { s: 'Internet use followed the opposite trajectory.',
            n: 'A short topic sentence that creates cohesion through meaning ("the opposite trajectory") rather than a mechanical linker like "Moreover".' },
          { s: 'It climbed steeply and without interruption, overtaking television shortly after 2012 and reaching 24 hours a week by 2020, an eightfold increase.',
            n: 'Two participle clauses ("overtaking…", "reaching…") combine three facts fluently. The crossover is reported accurately ("shortly after 2012") because the exact point is between data points. "An eightfold increase" (3 → 24) is a high-value data collocation.' },
          { s: 'Reading time, meanwhile, hovered between 5 and 6 hours throughout, dipping only marginally by 2020, when it was less than a quarter of the time spent online.',
            n: '"Hovered" and "dipping only marginally" describe near-stability precisely. The final comparison links reading back to the internet so the paragraph still compares rather than lists (5 is less than a quarter of 24).' }
        ]}
      ],
      collocations: [
        { p: 'rose dramatically / climbed steeply', ex: 'Internet use climbed steeply over the period.' },
        { p: 'edged up to a peak of', ex: 'Viewing edged up to a peak of 20 hours in 2008.' },
        { p: 'fell consistently / declined steadily', ex: 'Viewing then fell consistently until 2020.' },
        { p: 'followed the opposite trajectory', ex: 'Internet use followed the opposite trajectory.' },
        { p: 'overtook X to become the most…', ex: 'The internet overtook television to become the most popular pastime.' },
        { p: 'hovered between X and Y', ex: 'Reading hovered between 5 and 6 hours.' },
        { p: 'an eightfold / a threefold increase', ex: 'This represented an eightfold increase.' },
        { p: 'a third lower than its initial level', ex: 'It finished a third lower than its initial level.' }
      ],
      starters: [
        'The line graph compares/illustrates how … changed between … and …',
        'Overall, X rose dramatically, whereas Y …',
        'At the start of the period, X stood at …, (roughly) twice/six times the figure for Y.',
        'X then fell/rose steadily, finishing at … in …',
        'Y followed the opposite trajectory / a similar pattern.',
        'By the end of the period, X had overtaken Y …'
      ]
    },

    /* ---------------------------------------------------------- BAR DYNAMIC */
    {
      id: 'bar-dynamic',
      nav: 'Bar Chart — Dynamic',
      title: 'Bar Chart (Dynamic) — categories across time',
      focus: 'Changes in categories over several years; rankings that shift',
      prompt: 'The bar chart below shows the percentage of electricity generated from four sources in one country in 1990, 2000, 2010 and 2020.',
      visual: {
        type: 'bar', title: 'Electricity generation by source (% of total), 1990–2020',
        categories: ['1990', '2000', '2010', '2020'], yMax: 60, yStep: 10, yLabel: '% of electricity generated', unit: '%', valueLabels: true,
        series: [
          { name: 'Coal', values: [55, 42, 28, 9] },
          { name: 'Natural gas', values: [15, 30, 38, 34] },
          { name: 'Nuclear', values: [20, 19, 21, 20] },
          { name: 'Renewables', values: [10, 9, 13, 37] }
        ]
      },
      strategy: [
        'A dynamic bar chart has a time axis, so treat each source like a line on a line graph: what is its trend from first to last year?',
        'Trace each colour across the four years: Coal = continuous steep fall; Gas = rise, peak in 2010, slight fall; Nuclear = flat; Renewables = flat, then a surge after 2010.',
        'Spot the ranking changes: coal goes from 1st (55%) to last (9%); renewables go from last to 1st (37%). Ranking reversals are classic overview material.',
        'Overview: shift away from coal; renewables become the leading source late in the period; nuclear stable. No numbers.',
        'Body 1: the fossil fuels — coal\'s fall and gas partly replacing it. Body 2: renewables\' late surge + nuclear stability.',
        'Because these are percentages of a total, describe changes in "percentage points" or with words like "doubled", "almost tripled".'
      ],
      grouping: 'Group sources by behaviour, not by year: the two fossil fuels interact (gas initially replaces coal), so they belong together. Renewables (dramatic late rise) contrast with nuclear (no change), which makes a natural second body paragraph. Never write one paragraph per year — that forces you to repeat all four sources four times.',
      outliers: null,
      paragraphs: [
        { label: 'Introduction — paraphrase', sentences: [
          { s: 'The bar chart illustrates how the share of electricity produced from coal, natural gas, nuclear power and renewable sources changed in one country at ten-year intervals between 1990 and 2020.',
            n: '"Percentage" → "share", "generated" → "produced", and "in 1990, 2000, 2010 and 2020" is compressed into "at ten-year intervals between 1990 and 2020" — efficient and accurate.' }
        ]},
        { label: 'Overview — main features, zero numbers', sentences: [
          { s: 'Overall, the country\'s energy mix shifted decisively away from coal, which fell from being the dominant source to the least significant.',
            n: 'The most important change (a complete ranking reversal) comes first. "Energy mix" and "shifted decisively away from" are natural, topic-specific collocations.' },
          { s: 'Renewables, after playing only a minor role for two decades, expanded rapidly to become the leading source, while nuclear power remained virtually unchanged.',
            n: 'Covers the other key features without data. The participle phrase "after playing only a minor role" adds the time contrast concisely; "virtually unchanged" accounts for nuclear in two words.' }
        ]},
        { label: 'Body 1 — coal and gas', sentences: [
          { s: 'In 1990, coal accounted for more than half of all electricity generated (55%), far exceeding nuclear power (20%), gas (15%) and renewables (10%).',
            n: 'Establishes the starting point in one sentence. "Accounted for more than half" interprets the 55% before giving it; the other three sources are compared in brackets so the sentence does not become a list.' },
          { s: 'Its share then fell steeply in each subsequent decade, dropping to just 9% by 2020.',
            n: '"Its share" refers back to coal (referencing = cohesion without repetition). "Just" signals how dramatic the fall was.' },
          { s: 'Much of this shortfall was initially offset by natural gas, whose share doubled to 30% in 2000 and peaked at 38% in 2010 before slipping slightly to 34%.',
            n: 'Links two categories logically ("this shortfall was offset by"), which is synthesis, not description. "Whose share doubled" is an accurate relative clause (15 → 30), and "slipping slightly" matches the small final fall.' }
        ]},
        { label: 'Body 2 — renewables and nuclear', sentences: [
          { s: 'Renewables, by contrast, stagnated at around 10% until 2000 and rose only modestly to 13% in 2010, but their contribution almost tripled over the following decade, reaching 37% and overtaking gas.',
            n: 'Shows the pattern in stages (stagnated → rose modestly → almost tripled) and states the ranking change. 13 → 37 is "almost tripled", an accurate approximation.' },
          { s: 'Nuclear power was the most consistent source, fluctuating narrowly between 19% and 21% throughout.',
            n: 'Stability described precisely: "fluctuating narrowly between" gives the range rather than four separate values.' }
        ]}
      ],
      collocations: [
        { p: 'accounted for more than half of', ex: 'Coal accounted for more than half of all electricity generated.' },
        { p: 'the energy mix shifted away from', ex: 'The country\'s energy mix shifted away from coal.' },
        { p: 'the shortfall was offset by', ex: 'The shortfall was offset by a rise in gas.' },
        { p: 'peaked at … before slipping slightly to', ex: 'Gas peaked at 38% before slipping slightly to 34%.' },
        { p: 'almost tripled / doubled', ex: 'Renewables\' share almost tripled in a decade.' },
        { p: 'stagnated at around', ex: 'Renewables stagnated at around 10% until 2000.' },
        { p: 'fluctuated narrowly between', ex: 'Nuclear fluctuated narrowly between 19% and 21%.' },
        { p: 'a rise/fall of X percentage points', ex: 'Coal fell by 46 percentage points.' }
      ],
      starters: [
        'The bar chart illustrates how the share of … changed at ten-year intervals between … and …',
        'Overall, … shifted decisively away from X towards Y.',
        'In [first year], X accounted for …, far exceeding …',
        'Much of this decline was offset by …',
        'Y, by contrast, stagnated at … before …',
        'Z was the most consistent category, fluctuating narrowly between … and …'
      ]
    },

    /* ----------------------------------------------------------- BAR STATIC */
    {
      id: 'bar-static',
      nav: 'Bar Chart — Static',
      title: 'Bar Chart (Static) — comparing groups at one point in time',
      focus: 'Ranking, highest/lowest, gaps between groups, patterns across categories',
      prompt: 'The bar chart below shows the percentage of men and women in five age groups who took part in regular physical exercise in one country in 2022.',
      visual: {
        type: 'bar', title: 'Adults doing regular physical exercise by age and sex, 2022 (%)',
        categories: ['16–24', '25–34', '35–44', '45–64', '65+'], yMax: 70, yStep: 10, yLabel: '% of age group', unit: '%', valueLabels: true, xAxisTitle: 'Age group',
        series: [
          { name: 'Men', values: [62, 54, 45, 38, 31] },
          { name: 'Women', values: [48, 47, 46, 40, 24] }
        ]
      },
      strategy: [
        'There is no time axis (one year only), so do NOT use trend language like "increased over time". Use comparison language: higher/lower, the gap, the most/least, outnumbered.',
        'However, the x-axis is an ordered scale (age), so you may describe the pattern "as age increases" — this is comparison across groups, not change over time.',
        'Find the general pattern: participation falls with age for both sexes.',
        'Find the special feature: men lead clearly when young, the gap closes, women narrowly overtake men in middle age (35–64), then men lead again at 65+.',
        'Overview: decline with age + the changing gender gap. Body 1: men (steep fall). Body 2: women (gentler pattern, overtaking, oldest group).',
        'Use present or past consistently: the data refers to 2022, so the past simple is the safest choice.'
      ],
      grouping: 'Group by sex (Body 1 men, Body 2 women) because each sex has a distinct shape: a steep, steady fall for men versus a flat-then-falling pattern for women. Comparisons between them are made inside the paragraphs, especially where the lines cross (35–44 and 45–64).',
      outliers: 'The "exception" here is the reversal: in two middle-aged groups women are slightly more active than men, which contradicts the overall male lead. Mention it in the overview in general terms and give the exact figures in the body — this is how you highlight an exception without listing everything.',
      paragraphs: [
        { label: 'Introduction — paraphrase', sentences: [
          { s: 'The chart compares the proportions of men and women in five age brackets who exercised regularly in a particular country in 2022.',
            n: '"Percentage" → "proportions", "took part in regular physical exercise" → "exercised regularly", "age groups" → "age brackets". Clean, accurate and brief.' }
        ]},
        { label: 'Overview — main features, zero numbers', sentences: [
          { s: 'Overall, participation in exercise declined with age for both sexes, with the youngest adults being the most active and those aged 65 and over the least.',
            n: 'States the general pattern first. Because age is an ordered scale, "declined with age" is accurate even though the chart is static. The "with + noun + -ing" structure is an advanced, natural pattern.' },
          { s: 'Another notable feature is that men were considerably more active than women in early adulthood, but this gender gap narrowed and even reversed in middle age.',
            n: 'The second key feature is the exception (the reversal). It is described in words only; numbers are kept for the body.' }
        ]},
        { label: 'Body 1 — men, and the youngest group', sentences: [
          { s: 'Among 16- to 24-year-olds, 62% of men exercised regularly, compared with 48% of women, the widest gap of any age group.',
            n: '"Compared with" sets up a direct comparison, and the final phrase interprets the data (the widest gap) rather than leaving the reader to calculate it.' },
          { s: 'Male participation then fell steadily with each successive age bracket, from 54% among those aged 25 to 34 to 38% for the 45–64 group.',
            n: '"With each successive age bracket" is the correct way to describe an ordered static pattern. The "from … to …" frame covers several bars in one sentence.' }
        ]},
        { label: 'Body 2 — women, the reversal and the oldest group', sentences: [
          { s: 'The figures for women followed a much gentler pattern, remaining almost unchanged at 47% and 46% in the two groups between 25 and 44.',
            n: 'Contrasts the shape of the female data with the male data ("much gentler"), which is the comparison examiners want.' },
          { s: 'As a result, women slightly outnumbered men in the 35–44 category, and they did so again among those aged 45 to 64, at 40% versus 38%.',
            n: '"As a result" is a genuine logical connector here (the gentler fall explains the overtaking). "Outnumbered" is a precise comparative verb.' },
          { s: 'In the oldest group, however, female participation dropped sharply to 24%, allowing men, at 31%, to regain a clear lead.',
            n: 'Finishes with the final exception. The participle clause "allowing men … to regain a clear lead" connects cause and result fluently. "However" in mid-position shows flexible linker placement.' }
        ]}
      ],
      collocations: [
        { p: 'declined with age / with each successive age bracket', ex: 'Participation declined with each successive age bracket.' },
        { p: 'the widest/narrowest gap', ex: 'This was the widest gap of any age group.' },
        { p: 'compared with', ex: '62% of men exercised, compared with 48% of women.' },
        { p: 'slightly outnumbered', ex: 'Women slightly outnumbered men in the 35–44 group.' },
        { p: 'regain a clear lead', ex: 'Men regained a clear lead among the over-65s.' },
        { p: 'the gender gap narrowed/reversed', ex: 'The gender gap narrowed and then reversed.' },
        { p: 'the most/least active group', ex: 'The over-65s were the least active group.' },
        { p: 'X versus Y', ex: 'at 40% versus 38%' }
      ],
      starters: [
        'The chart compares the proportions of … in … who …',
        'Overall, X was considerably higher among … than among …',
        'Among [group], …%, compared with …% of …',
        'The figures for … followed a much gentler pattern.',
        'In the oldest/largest/smallest group, however, …',
        'X was the only category in which Y exceeded Z.'
      ]
    },

    /* ----------------------------------------------------------------- PIE */
    {
      id: 'pie',
      nav: 'Pie Charts',
      title: 'Pie Charts — proportions and shifts over time',
      focus: 'Shares of a whole, largest/smallest segments, changes between two charts',
      prompt: 'The pie charts below show how the average household in one country spent its income across six categories in 1980 and 2020.',
      visual: {
        type: 'pie', title: 'Average household expenditure by category (%)',
        pies: [
          { title: '1980', slices: [{ label: 'Food', value: 32 }, { label: 'Housing', value: 22 }, { label: 'Transport', value: 14 }, { label: 'Clothing', value: 12 }, { label: 'Leisure', value: 9 }, { label: 'Other', value: 11 }] },
          { title: '2020', slices: [{ label: 'Food', value: 16 }, { label: 'Housing', value: 34 }, { label: 'Transport', value: 15 }, { label: 'Clothing', value: 5 }, { label: 'Leisure', value: 17 }, { label: 'Other', value: 13 }] }
        ]
      },
      strategy: [
        'Two pies with two dates = a change-over-time task. Compare the same category across the two charts; do not describe each pie separately.',
        'Rank the categories in each year: 1980 → Food 32, Housing 22, Transport 14, Clothing 12, Other 11, Leisure 9. 2020 → Housing 34, Leisure 17, Food 16, Transport 15, Other 13, Clothing 5.',
        'Find the biggest movements: Food halved; Housing up 12 points and becomes largest; Leisure almost doubled; Clothing more than halved. Transport and Other barely moved.',
        'Overview: housing replaced food at the top; leisure grew, clothing shrank. No numbers.',
        'Body 1: the two biggest categories (food and housing — the swap). Body 2: the smaller categories — growth (leisure), decline (clothing), stability (transport, other).',
        'Pie charts are percentages, so use "share", "proportion", "accounted for", "absorbed", fractions (a third, a quarter) and "percentage points".'
      ],
      grouping: 'Group by size and direction: the "headline swap" (food vs housing) gets its own paragraph; then smaller categories are grouped into growth, decline and stability. Two stable categories can be combined in one sentence using "respectively".',
      outliers: null,
      paragraphs: [
        { label: 'Introduction — paraphrase', sentences: [
          { s: 'The two pie charts compare the distribution of average household expenditure in one country across six categories in 1980 and 2020.',
            n: '"How the average household spent its income" → "the distribution of average household expenditure". A noun phrase (nominalisation) is a concise academic paraphrase.' }
        ]},
        { label: 'Overview — main features, zero numbers', sentences: [
          { s: 'Overall, the most striking change was that housing replaced food as the largest area of spending.',
            n: 'Leads with the most significant feature — the change at the top of the ranking — without any figures.' },
          { s: 'Over the same forty-year period, households devoted a markedly greater share of their budgets to leisure and a much smaller share to clothing.',
            n: 'Adds the secondary trends using a parallel structure ("a markedly greater share … a much smaller share"), which is cohesive and easy to follow.' }
        ]},
        { label: 'Body 1 — the swap at the top', sentences: [
          { s: 'In 1980, food was the single biggest expense, absorbing almost a third of household income (32%), while housing came second at 22%.',
            n: '"Absorbing almost a third" interprets 32% before stating it. "Came second" establishes rank, which sets up the reversal.' },
          { s: 'By 2020, this order had been reversed: the share spent on food had halved to 16%, whereas housing costs had risen to just over a third of the total (34%).',
            n: 'Past perfect ("had been reversed", "had halved") correctly describes a change completed by 2020. The colon introduces the detail elegantly. "Just over a third" is an accurate approximation of 34%.' }
        ]},
        { label: 'Body 2 — smaller categories', sentences: [
          { s: 'Of the remaining categories, leisure showed the most significant growth, almost doubling from 9% to 17% to become the second-largest outlay, narrowly ahead of food and transport.',
            n: 'The phrase "Of the remaining categories" signposts the paragraph\'s focus. The ranking comment ("second-largest outlay, narrowly ahead of…") is accurate (17% vs 16% and 15%).' },
          { s: 'Clothing moved in the opposite direction, its share falling from 12% to just 5%.',
            n: 'An absolute construction ("its share falling…") is an advanced structure used naturally here.' },
          { s: 'By contrast, spending on transport and miscellaneous items remained relatively stable, rising by only one and two percentage points respectively.',
            n: '"Respectively" combines two categories in one sentence. "Percentage points" (not "percent") is the technically correct term for differences between percentages.' }
        ]}
      ],
      collocations: [
        { p: 'absorbed almost a third of', ex: 'Food absorbed almost a third of household income.' },
        { p: 'replaced X as the largest', ex: 'Housing replaced food as the largest area of spending.' },
        { p: 'devoted a greater share of their budgets to', ex: 'Households devoted a greater share of their budgets to leisure.' },
        { p: 'this order had been reversed', ex: 'By 2020, this order had been reversed.' },
        { p: 'the second-largest outlay', ex: 'Leisure became the second-largest outlay.' },
        { p: 'remained relatively stable', ex: 'Transport remained relatively stable.' },
        { p: 'by X percentage points', ex: 'It rose by two percentage points.' },
        { p: 'respectively', ex: 'rising by one and two points respectively' }
      ],
      starters: [
        'The pie charts compare the distribution of … in … and …',
        'Overall, the most striking change was that …',
        'In [year], X was the single biggest …, accounting for/absorbing …',
        'By [year], this order had been reversed: …',
        'Of the remaining categories, …',
        'X and Y remained relatively stable, at …% and …% respectively.'
      ]
    },

    /* --------------------------------------------------------------- TABLE */
    {
      id: 'table',
      nav: 'Table',
      title: 'Table — selecting highlights, grouping and spotting outliers',
      focus: 'Choosing what matters from many cells; grouping rows; describing anomalies',
      prompt: 'The table below gives information about average weekly working hours, annual paid holiday and the proportion of employees working remotely at least one day a week in six countries in 2023.',
      visual: {
        type: 'table', title: 'Working patterns in six countries, 2023',
        headerTall: true, firstColWidth: 160,
        columns: ['Country', 'Average weekly working hours', 'Paid holiday (days per year)', 'Employees working remotely ≥1 day/week (%)'],
        rows: [
          ['Netherlands', '31', '26', '52'],
          ['Germany', '34', '30', '41'],
          ['USA', '38', '11', '35'],
          ['Japan', '37', '18', '15'],
          ['South Korea', '39', '16', '13'],
          ['Mexico', '45', '12', '8']
        ]
      },
      strategy: [
        'A table has 18 numbers here. You will use about 10–12 of them. Your job is selection, not transcription.',
        'Scan each COLUMN for its highest and lowest value: hours (NL 31 lowest, Mexico 45 highest); holiday (Germany 30 highest, USA 11 lowest); remote (NL 52 highest, Mexico 8 lowest).',
        'Scan the ROWS for profiles: the Netherlands and Germany are "good" on all three measures; Mexico is "least favourable" on hours and remote; Japan and South Korea are similar to each other.',
        'Look for the anomaly — the row that breaks the pattern: the USA has ordinary hours and fairly high remote working, yet the lowest holiday entitlement.',
        'Overview: Europe best overall; Mexico at the other extreme; the USA as a notable exception. No numbers.',
        'Body 1: the favourable group (NL, Germany). Body 2: the other four, with Mexico as the extreme and the USA as the anomaly.'
      ],
      grouping: 'Group rows that behave alike (Netherlands + Germany; Japan + South Korea) and treat extremes separately (Mexico, USA). Inside each group, give ranges ("from 37 to 39 hours") instead of every value. If two countries share a pattern, one sentence can cover both with "respectively".',
      outliers: 'How to handle anomalies: (1) Name the type of exception in the overview in words only — "a notable anomaly was the United States, where paid holiday was strikingly limited". (2) In the body, prove it with the figure AND a comparison that shows why it is unusual — "only 11 days, barely a third of the German allowance, despite fairly ordinary hours". (3) Use contrast language: "despite", "even though", "a clear outlier", "the only country to…", "bucked the trend". (4) Never describe an outlier in isolation — always relate it to the group it differs from.',
      paragraphs: [
        { label: 'Introduction — paraphrase', sentences: [
          { s: 'The table presents data on working conditions in six countries in 2023, covering average weekly hours, annual paid leave and the percentage of employees who worked from home at least once a week.',
            n: 'All three columns are paraphrased ("working hours" → "average weekly hours", "paid holiday" → "paid leave", "remotely" → "from home"). The participle "covering…" lists the measures fluently.' }
        ]},
        { label: 'Overview — main features, zero numbers', sentences: [
          { s: 'Overall, the two European countries offered the most favourable conditions, combining the shortest hours with generous leave and widespread remote working, whereas Mexico stood at the opposite extreme.',
            n: 'Groups rows into profiles (Europe vs Mexico) instead of naming every country. No numbers.' },
          { s: 'A notable anomaly was the United States, where paid holiday was strikingly limited despite otherwise typical conditions.',
            n: 'The outlier is flagged in the overview in words only. "Notable anomaly" and "strikingly limited" tell the examiner you have analysed the data, not just read it.' }
        ]},
        { label: 'Body 1 — the favourable group', sentences: [
          { s: 'Dutch and German employees worked 31 and 34 hours a week respectively, considerably less than their counterparts elsewhere.',
            n: '"Respectively" handles two values in one sentence; "their counterparts elsewhere" compares with the whole table without listing it.' },
          { s: 'They also received the most paid leave (26 and 30 days), and remote working was most common there (52% and 41%).',
            n: 'Two more columns are covered for the same group, keeping the paragraph coherent around one idea: these countries lead on every measure.' }
        ]},
        { label: 'Body 2 — the other four, the extreme and the anomaly', sentences: [
          { s: 'In the remaining countries, the working week ranged from 37 to 39 hours, with Mexico a clear outlier at 45.',
            n: 'A range summarises three values; the outlier is singled out with "a clear outlier", which avoids a list of four numbers.' },
          { s: 'Remote working was far less widespread, particularly in Mexico (8%), South Korea (13%) and Japan (15%).',
            n: '"Particularly" selects the lowest three; brackets keep the figures compact.' },
          { s: 'Paid leave was moderate in the two Asian nations, at 16 to 18 days, but the United States offered only 11 days, barely a third of the German allowance, despite a fairly typical 38-hour week.',
            n: 'The anomaly is proven with a comparison ("barely a third of the German allowance": 11/30) and contrasted with its otherwise normal profile using "despite". This is exactly how Band 9 answers handle exceptions.' }
        ]}
      ],
      collocations: [
        { p: 'a clear outlier', ex: 'Mexico was a clear outlier at 45 hours.' },
        { p: 'a notable anomaly / an exception to this pattern', ex: 'A notable anomaly was the United States.' },
        { p: 'stood at the opposite extreme', ex: 'Mexico stood at the opposite extreme.' },
        { p: 'ranged from X to Y', ex: 'The working week ranged from 37 to 39 hours.' },
        { p: 'their counterparts elsewhere', ex: 'considerably less than their counterparts elsewhere' },
        { p: 'barely a third of', ex: 'only 11 days, barely a third of the German allowance' },
        { p: 'despite / even though', ex: 'despite a fairly ordinary 38-hour week' },
        { p: 'bucked the trend', ex: 'The USA bucked the trend in paid leave.' }
      ],
      starters: [
        'The table presents data on … in …, covering …',
        'Overall, X enjoyed the most favourable …, whereas Y stood at the opposite extreme.',
        'A notable anomaly was …, where …',
        'In the remaining countries, X ranged from … to …, with … a clear outlier at …',
        '… was the only country in which …',
        '…, despite / even though …'
      ]
    },

    /* --------------------------------------------------------------- MIXED */
    {
      id: 'mixed',
      nav: 'Mixed / Multiple Charts',
      title: 'Mixed Charts — synthesising two visuals',
      focus: 'Linking two data sets; showing relationships instead of describing each chart separately',
      prompt: 'The bar chart below shows the number of students enrolled in online courses at one university between 2016 and 2022, and the line graph shows the percentage of those students who completed their courses.',
      visual: {
        type: 'mixed',
        parts: [
          { type: 'bar', title: 'Online course enrolment (thousands of students)', categories: ['2016', '2017', '2018', '2019', '2020', '2021', '2022'], yMax: 25, yStep: 5, yLabel: 'Students (thousands)', unit: 'k', valueLabels: true, series: [{ name: 'Enrolled students', values: [4, 5, 6, 8, 19, 22, 21] }] },
          { type: 'line', title: 'Online course completion rate (%)', xLabels: ['2016', '2017', '2018', '2019', '2020', '2021', '2022'], yMax: 80, yStep: 10, yLabel: '% completing', series: [{ name: 'Completion rate', values: [72, 70, 69, 66, 51, 54, 58], color: '#d9792b' }] }
        ]
      },
      strategy: [
        'First understand each chart separately: Bar = enrolment rises slowly to 2019, then jumps in 2020 and levels off at ~20,000. Line = completion falls gently, plunges in 2020, then partially recovers.',
        'Then find the RELATIONSHIP: the two measures move in opposite directions, and the most dramatic change in both occurs in the same year (2020). This connection is the heart of your overview.',
        'Overview: rising enrolment, falling completion; 2020 = turning point for both; completion never fully recovers. No numbers.',
        'Organise the body by PERIOD rather than by chart, so that both measures are discussed together: Body 1 = 2016–2019 (gradual phase); Body 2 = 2020–2022 (surge and aftermath).',
        'Report the relationship, but do not invent causes that are not shown (e.g. a pandemic). Task 1 describes data; it does not explain it.',
        'Watch units: enrolment is in thousands (4 = 4,000); completion changes are in percentage points.'
      ],
      grouping: 'The key Band 9 move for mixed charts is synthesis: put the two data sets side by side within the same paragraph. Organising by time period (before/after 2020) lets every paragraph compare both charts. Writing "Chart 1 paragraph" and "Chart 2 paragraph" is the most common reason mixed-chart answers stay at Band 6–7 for Coherence.',
      outliers: 'Irregular values in mixed charts: 2020 is the anomaly in both charts. State it once as a "turning point", then quantify both changes in the same sentence. The small dip in enrolment in 2022 (22k → 21k) is minor — "levelled off" covers it without a separate mention.',
      paragraphs: [
        { label: 'Introduction — paraphrase', sentences: [
          { s: 'The bar chart shows how many students enrolled in online courses at a university each year from 2016 to 2022, while the line graph tracks the proportion who went on to complete them.',
            n: 'One sentence introduces both visuals and their relationship. "The percentage of those students who completed" → "the proportion who went on to complete them".' }
        ]},
        { label: 'Overview — synthesis, zero numbers', sentences: [
          { s: 'Overall, enrolment grew substantially over the period while completion rates moved in the opposite direction, with the sharpest changes in both occurring in 2020.',
            n: 'Synthesis in one sentence: it links the two charts ("moved in the opposite direction") and identifies the shared turning point.' },
          { s: 'Although completion partly recovered in the final two years, it never returned to its original level.',
            n: 'A concessive clause ("Although…") adds the final key feature. No numbers appear anywhere in the overview.' }
        ]},
        { label: 'Body 1 — 2016–2019: the gradual phase (both charts)', sentences: [
          { s: 'Between 2016 and 2019, enrolment doubled from 4,000 to 8,000 students, rising gradually each year.',
            n: 'Units are converted correctly (4 on the axis = 4,000 students). "Doubled" interprets the change.' },
          { s: 'Over the same period, the completion rate edged down from 72% to 66%, a modest decline that mirrored the steady growth in student numbers.',
            n: '"Over the same period" links the two charts. "Mirrored" describes the relationship without claiming a cause — accurate and cautious.' }
        ]},
        { label: 'Body 2 — 2020–2022: the surge and its aftermath', sentences: [
          { s: 'The year 2020 marked a turning point.',
            n: 'A short topic sentence that signals the most important change. Short sentences used deliberately add emphasis.' },
          { s: 'Enrolment more than doubled in a single year to 19,000, while the completion rate plummeted by 15 percentage points to 51%, the lowest figure recorded.',
            n: 'Both charts in one sentence — this is synthesis. "Plummeted" fits a dramatic fall; "percentage points" is the correct term (66 → 51).' },
          { s: 'Thereafter, enrolment levelled off at just over 20,000, whereas the completion rate recovered steadily to 58% in 2022, still 14 points below its 2016 level.',
            n: '"Levelled off" summarises 22k and 21k without listing them. The final comparison back to 2016 (72 − 58 = 14) completes the story.' }
        ]}
      ],
      collocations: [
        { p: 'moved in the opposite direction', ex: 'Completion rates moved in the opposite direction.' },
        { p: 'marked a turning point', ex: 'The year 2020 marked a turning point.' },
        { p: 'over the same period', ex: 'Over the same period, completion edged down.' },
        { p: 'mirrored / coincided with', ex: 'The decline coincided with the surge in enrolment.' },
        { p: 'plummeted by X percentage points', ex: 'The rate plummeted by 15 percentage points.' },
        { p: 'levelled off at', ex: 'Enrolment levelled off at just over 20,000.' },
        { p: 'never returned to its original level', ex: 'Completion never returned to its original level.' },
        { p: 'the lowest figure recorded', ex: '51%, the lowest figure recorded' }
      ],
      starters: [
        'The bar chart shows …, while the line graph tracks …',
        'Overall, X grew substantially, whereas Y moved in the opposite direction.',
        'Over the same period, …',
        'The year … marked a turning point: …',
        'This rise coincided with a sharp fall in …',
        'Thereafter, X levelled off, whereas Y …'
      ]
    },

    /* ------------------------------------------------------ PROCESS LINEAR */
    {
      id: 'process-linear',
      nav: 'Process — Man-made',
      title: 'Process Diagram (Man-made / Linear) — passive voice and sequencing',
      focus: 'Stages in order, equipment, inputs/outputs, by-products, passive voice',
      prompt: 'The diagram below shows the stages in the commercial production of olive oil.',
      visual: {
        type: 'process', title: 'Commercial production of olive oil',
        stages: [
          { title: 'Harvesting', detail: 'Olives shaken from trees by mechanical shakers; collected in nets' },
          { title: 'Transport', detail: 'Taken by truck to the mill within 24 hours' },
          { title: 'Cleaning', detail: 'Leaves removed by air blower; olives washed in water' },
          { title: 'Crushing', detail: 'Whole olives (with stones) crushed into paste by hammer mill' },
          { title: 'Malaxation', detail: 'Paste mixed slowly for 30–45 min below 27°C' },
          { title: 'Separation', detail: 'Centrifuge separates oil from water and pomace (solid waste)' },
          { title: 'Filtering & storage', detail: 'Oil filtered, then stored in stainless-steel tanks away from light' },
          { title: 'Bottling', detail: 'Poured into dark glass bottles, labelled, sent to shops' }
        ],
        byproduct: { from: 5, text: 'Pomace → reused as animal feed or fuel' }
      },
      strategy: [
        'Count the stages and find the start and end points: 8 stages, from harvesting to bottling, with one by-product (pomace).',
        'Identify phases to make the overview analytical: preparation (stages 1–3), extraction (4–6), finishing/packaging (7–8).',
        'Note the equipment named at each stage (mechanical shakers, air blower, hammer mill, centrifuge, stainless-steel tanks) — Band 9 answers mention equipment because it is part of the "key features".',
        'Use the PRESENT SIMPLE PASSIVE for man-made processes: "the olives are crushed", "the oil is filtered". Humans or machines do the action; the product is the focus.',
        'Vary sequencing language: first, once, after being…, following this, at this point, subsequently, finally. Avoid "Then… Then… Then…".',
        'Overview: number of stages, the start/end, the phases, the by-product. No stage-by-stage detail.',
        'Body 1: preparation + crushing + malaxation. Body 2: separation (with by-product) + finishing + bottling.'
      ],
      grouping: 'Split the process at a logical point near the middle (here, before separation) so the two body paragraphs are roughly equal in length. Each body paragraph should cover a phase, not a random set of stages.',
      outliers: null,
      paragraphs: [
        { label: 'Introduction — paraphrase', sentences: [
          { s: 'The diagram illustrates how olive oil is manufactured on a commercial scale, from the harvesting of the fruit to the bottling of the finished product.',
            n: 'The prompt\'s noun phrase ("stages in the commercial production") is changed into a clause ("how olive oil is manufactured on a commercial scale"), and the start and end points are added.' }
        ]},
        { label: 'Overview — structure of the process, no detail', sentences: [
          { s: 'Overall, the process involves eight stages, which fall into three main phases: preparing the olives, extracting the oil, and filtering and packaging it.',
            n: 'An analytical overview: it does not just say "there are eight stages" but organises them into phases, which shows understanding of the whole process.' },
          { s: 'It is largely mechanised and also yields a useful by-product.',
            n: 'Two further general features — mechanisation and the by-product — complete the overview concisely.' }
        ]},
        { label: 'Body 1 — preparation and crushing', sentences: [
          { s: 'First, the olives are shaken from the trees by mechanical shakers and collected in nets, after which they are taken by truck to a mill within 24 hours.',
            n: 'Present simple passive ("are shaken", "are taken") + equipment ("mechanical shakers"). "After which" is an elegant relative linker.' },
          { s: 'There, an air blower removes any leaves before the fruit is washed in water.',
            n: 'Mixes active ("an air blower removes") and passive ("is washed") for natural variety — Band 9 writers do not force every verb into the passive.' },
          { s: 'Next, the whole olives, including their stones, are crushed into a paste by a hammer mill, and this paste is then mixed slowly for 30–45 minutes below 27°C, a stage known as malaxation.',
            n: 'Reference ("this paste") creates cohesion. The appositive "a stage known as malaxation" introduces the technical term correctly.' }
        ]},
        { label: 'Body 2 — separation, finishing and bottling', sentences: [
          { s: 'Once mixed, the paste is fed into a centrifuge, which separates the oil from water and pomace, a solid waste that is reused as animal feed or fuel.',
            n: '"Once mixed" is a reduced time clause — compact and sophisticated. The by-product is integrated naturally with a relative clause.' },
          { s: 'Following this, the oil is filtered and stored in stainless-steel tanks away from light.',
            n: 'Varied sequencer ("Following this") and two passive verbs in one sentence.' },
          { s: 'Finally, it is poured into dark glass bottles, labelled and distributed to shops.',
            n: 'Closes the sequence with "Finally" and three parallel passive participles, ending at the stated end point of the diagram.' }
        ]}
      ],
      collocations: [
        { p: 'is manufactured on a commercial scale', ex: 'Olive oil is manufactured on a commercial scale.' },
        { p: 'fall into three main phases', ex: 'The stages fall into three main phases.' },
        { p: 'is fed into / is conveyed to', ex: 'The paste is fed into a centrifuge.' },
        { p: 'is crushed into a paste', ex: 'The olives are crushed into a paste.' },
        { p: 'separates X from Y', ex: 'The centrifuge separates the oil from water.' },
        { p: 'yields a by-product', ex: 'The process yields a useful by-product.' },
        { p: 'once + past participle', ex: 'Once mixed, the paste is fed into…' },
        { p: 'a stage known as', ex: '…a stage known as malaxation.' }
      ],
      starters: [
        'The diagram illustrates how … is produced/manufactured, from … to …',
        'Overall, the process involves … stages, which fall into … phases: …',
        'First, … is/are … by …',
        'Once …ed, the … is …',
        'Following this / At this point / Subsequently, …',
        'Finally, the … is … and distributed to …'
      ]
    },

    /* ------------------------------------------------------- PROCESS CYCLE */
    {
      id: 'process-natural',
      nav: 'Process — Natural cycle',
      title: 'Process Diagram (Natural / Cyclical) — present simple, active/passive balance',
      focus: 'Life cycles and natural processes; stages that repeat; durations',
      prompt: 'The diagram below shows the life cycle of the worker honeybee.',
      visual: {
        type: 'cycle', title: 'Life cycle of the worker honeybee',
        center: 'Development: 21 days. Adult life (summer): about 6 weeks',
        stages: [
          { title: 'Egg (3 days)', detail: 'Queen lays one egg in each wax cell of the honeycomb' },
          { title: 'Larva (6 days)', detail: 'Fed by nurse bees: royal jelly, then pollen and honey; grows rapidly' },
          { title: 'Pupa (12 days)', detail: 'Cell capped with wax; cocoon spun; legs, wings and eyes develop' },
          { title: 'House bee (3 weeks)', detail: 'Adult emerges on day 21; cleans cells, feeds larvae, makes wax' },
          { title: 'Forager (3 weeks)', detail: 'Collects nectar, pollen and water; food is fed to new larvae' }
        ]
      },
      strategy: [
        'Natural processes happen without human control, so the PRESENT SIMPLE ACTIVE is usually more natural ("the egg hatches", "the larva grows"). Use the passive only where something is done TO the subject ("the larva is fed by nurse bees", "the cell is capped").',
        'Identify the cycle: what links the last stage back to the first? Here, food collected by foragers feeds new larvae — this is why it is a cycle, and it belongs in the overview.',
        'Note durations: 3 + 6 + 12 = 21 days of development; then about six weeks as an adult. Totals make the overview analytical.',
        'Overview: five stages; three developmental stages inside the cell (21 days) followed by an adult phase; the cycle is self-renewing. No detailed descriptions.',
        'Body 1: egg → larva → pupa (development inside the cell). Body 2: adult stages (house bee → forager) and the return to the start.',
        'Sequencing for cycles: "The cycle begins when…", "after three days", "at this point", "during this stage", "once…", "so the cycle begins again".'
      ],
      grouping: 'Divide the cycle at the most natural break: the moment the bee leaves the cell (development vs adult life). This creates two balanced paragraphs and mirrors the biology.',
      outliers: null,
      paragraphs: [
        { label: 'Introduction — paraphrase', sentences: [
          { s: 'The diagram illustrates the successive stages in the life of a worker honeybee, from the laying of an egg to the adult\'s role as a food gatherer.',
            n: '"Shows the life cycle" → "illustrates the successive stages in the life". Adding start and end points shows the cycle is understood.' }
        ]},
        { label: 'Overview — shape of the cycle', sentences: [
          { s: 'Overall, the cycle consists of five stages: the first three take place inside a wax cell, while the last two make up the bee\'s adult working life.',
            n: 'The colon introduces a grouped summary (development inside the cell vs adult working life). No durations or numbers appear — those details belong in the body.' },
          { s: 'The cycle is self-sustaining, since the food collected by older workers nourishes new larvae.',
            n: 'Explains why the process is cyclical — the key feature that distinguishes a cycle from a linear process.' }
        ]},
        { label: 'Body 1 — development inside the cell', sentences: [
          { s: 'The cycle begins when the queen lays a single egg in each cell of the honeycomb.',
            n: 'Present simple active for a natural process. "The cycle begins when…" is a natural opening for cyclical diagrams.' },
          { s: 'After three days, this hatches into a larva, which is fed by nurse bees on royal jelly and later on pollen and honey for six days.',
            n: 'Active ("hatches") and passive ("is fed by nurse bees") are balanced according to meaning: the egg hatches by itself, but the larva is fed by others. "… and later …" sequences the diet neatly.' },
          { s: 'At this point, the cell is capped with wax, and the larva spins a cocoon, inside which its legs, wings and eyes develop over the next twelve days.',
            n: '"Inside which" is a prepositional relative clause — an advanced structure used naturally.' }
        ]},
        { label: 'Body 2 — adult life and the return to the start', sentences: [
          { s: 'On day 21, the young adult emerges and spends approximately three weeks working inside the hive, cleaning cells, feeding larvae and producing wax.',
            n: 'Three participle phrases in parallel describe the house-bee duties efficiently.' },
          { s: 'For its final three weeks, it becomes a forager, collecting nectar, pollen and water.',
            n: 'Time phrase at the start ("For its final three weeks") varies the sentence opening.' },
          { s: 'This food is then fed to new larvae, so the cycle begins again.',
            n: 'Closes the loop explicitly. "So the cycle begins again" is the standard natural ending for a cyclical process.' }
        ]}
      ],
      collocations: [
        { p: 'the cycle begins when', ex: 'The cycle begins when the queen lays an egg.' },
        { p: 'hatches into', ex: 'The egg hatches into a larva.' },
        { p: 'is capped / sealed with', ex: 'The cell is capped with wax.' },
        { p: 'emerges from', ex: 'The adult emerges from the cell on day 21.' },
        { p: 'self-sustaining cycle', ex: 'It is a self-sustaining cycle.' },
        { p: 'over the next X days', ex: 'Its wings develop over the next twelve days.' },
        { p: 'at this point / during this stage', ex: 'At this point, the larva spins a cocoon.' },
        { p: 'so the cycle begins again', ex: 'This food is fed to new larvae, so the cycle begins again.' }
      ],
      starters: [
        'The diagram illustrates the successive stages in …, from … to …',
        'Overall, there are … distinct stages, …',
        'The cycle begins when …',
        'After … days/weeks, … hatches into / develops into / becomes …',
        'At this point / During this stage, …',
        '…, so the cycle begins again.'
      ]
    },

    /* ----------------------------------------------------------------- MAP */
    {
      id: 'map',
      nav: 'Maps',
      title: 'Maps (Past to Present) — spatial and change language',
      focus: 'Location, direction, additions, removals, conversions, expansions, unchanged features',
      prompt: 'The maps below show the village of Fernmouth in 2000 and today.',
      visual: { type: 'svg', svg: MAP_SVG },
      visualText: 'Two maps of a coastal village (north at the top; sea along the southern edge; a main road running east–west across the centre).\n\n| Area | 2000 | Today |\n|---|---|---|\n| North-west (north of road) | Farmland | Housing estate, with a new access road and a school to its east |\n| North-east | Forest (whole area) | Western part cleared for a hotel; eastern half of forest remains |\n| South-west coast | Fishing harbour with fishing boats | Marina with yachts; café beside it |\n| South of road, west | Cluster of houses | Unchanged |\n| South-east coast | Beach | Beach unchanged; car park built just north of it |\n| Shoreline | — | Footpath linking marina to beach |\n| Main road | East–west road | Unchanged |',
      strategy: [
        'Find the compass (north is up) and note the time frame: 2000 → today. Use the PRESENT PERFECT PASSIVE for changes up to now ("has been replaced", "have been built") and the past simple for 2000 ("the farmland lay north of the road").',
        'List changes by category: ADDED (housing estate, school, access road, hotel, café, car park, footpath); REMOVED (farmland, part of forest); CONVERTED (fishing harbour → marina); UNCHANGED (main road, beach, houses, eastern forest).',
        'Determine the overall character of the change: farming/fishing village → residential and tourist area. This is your overview, together with what stayed the same.',
        'Organise the body by AREA (north of the road / along the coast), not by "2000 map" and "today map". Describing each map separately forces repetition and loses comparison.',
        'Use precise location language: in the north-west, to the east of, adjacent to, alongside, along the shoreline, south of the main road.',
        'Use a range of change verbs: replaced by, cleared to make way for, converted into, constructed, extended, branches off, remains intact.'
      ],
      grouping: 'Group geographically: Body 1 = the northern half (farmland → estate and school; forest → hotel). Body 2 = the southern/coastal half (harbour → marina; new café, car park, footpath; unchanged houses and beach). Mention unchanged features where they help the reader locate changes.',
      outliers: null,
      paragraphs: [
        { label: 'Introduction — paraphrase', sentences: [
          { s: 'The maps illustrate the changes that have taken place in the coastal village of Fernmouth between 2000 and the present day.',
            n: 'Present perfect ("have taken place") because the period runs up to now. "Coastal" adds information visible on the map.' }
        ]},
        { label: 'Overview — overall transformation + what is unchanged', sentences: [
          { s: 'Overall, Fernmouth has been transformed from a small farming and fishing community into a residential and tourist destination.',
            n: 'Characterises the change as a whole — the defining feature of a Band 9 map overview. No individual buildings are listed.' },
          { s: 'While the main road, the beach and the original houses have been preserved, the farmland and the fishing harbour have disappeared altogether.',
            n: 'Balances what stayed with what went, using "while" for contrast. Mentioning unchanged features is a key part of map overviews.' }
        ]},
        { label: 'Body 1 — north of the main road', sentences: [
          { s: 'The most extensive development has occurred in the north-west, where the farmland has been replaced by a large housing estate.',
            n: '"Where" as a relative adverb links location and change. Present perfect passive for change up to today.' },
          { s: 'A new road now branches off the main road to serve this estate, and a school has been built immediately to its east.',
            n: '"Branches off" and "immediately to its east" are precise spatial collocations.' },
          { s: 'Further east, the western part of the forest has been cleared to make way for a hotel, although the eastern half remains intact.',
            n: '"Cleared to make way for" is a high-value map collocation; "remains intact" describes what is unchanged without repeating "unchanged".' }
        ]},
        { label: 'Body 2 — along the coast', sentences: [
          { s: 'Along the coast, the fishing harbour in the south-west has been converted into a marina for leisure boats, with a café constructed alongside it.',
            n: '"Converted into" is the right verb for a change of function. "With + noun + past participle" adds a second change in the same sentence.' },
          { s: 'Further east, a car park has been built just north of the beach, and a footpath now runs along the shoreline, linking the marina with the beach.',
            n: 'Location is given for every addition. The participle "linking…" explains the footpath\'s route concisely.' }
        ]}
      ],
      collocations: [
        { p: 'has been transformed from X into Y', ex: 'The village has been transformed into a tourist destination.' },
        { p: 'has been replaced by', ex: 'The farmland has been replaced by a housing estate.' },
        { p: 'cleared to make way for', ex: 'Part of the forest was cleared to make way for a hotel.' },
        { p: 'converted into', ex: 'The harbour has been converted into a marina.' },
        { p: 'branches off', ex: 'A new road branches off the main road.' },
        { p: 'remains intact / has been preserved', ex: 'The eastern half of the forest remains intact.' },
        { p: 'immediately to the east of / adjacent to', ex: 'a school immediately to the east of the estate' },
        { p: 'runs along the shoreline', ex: 'A footpath now runs along the shoreline.' }
      ],
      starters: [
        'The maps illustrate the changes that have taken place in … between … and …',
        'Overall, … has been transformed from … into …',
        'While … has/have been preserved, … has/have disappeared.',
        'The most extensive development has occurred in the …, where …',
        'Further east/west, …',
        'Along the coast / In the town centre, … has been converted into …'
      ]
    }
  ];
})();
