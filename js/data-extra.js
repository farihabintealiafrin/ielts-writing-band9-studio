/* Extra content: a second worked example per Task 1/Task 2 type, plus fresh (unseen) practice
   prompts that are never shown with a worked model. Loaded after data-task1.js/data-task2.js
   and merges onto the existing TASK1/TASK2 arrays by id, so it never touches the original files. */
(function () {
  'use strict';

  function twoPanelMap(caption, leftLabel, rightLabel, leftFeatures, rightFeatures) {
    function panel(ox, label, features) {
      var s = '<g transform="translate(' + ox + ',14)">';
      s += '<rect x="0" y="0" width="300" height="250" fill="none" stroke="#9aa5b8" stroke-width="1.5"/>';
      s += '<text x="150" y="-2" text-anchor="middle" font-size="13" font-weight="700" fill="#1c2333">' + label + '</text>';
      features.forEach(function (f) {
        s += '<rect x="' + f.x + '" y="' + f.y + '" width="' + f.w + '" height="' + f.h + '" fill="' + (f.fill || '#cbd5e1') + '" stroke="#64748b"/>';
        s += '<text x="' + (f.x + f.w / 2) + '" y="' + (f.y + f.h / 2 + 4) + '" text-anchor="middle" font-size="10" fill="#1c2333">' + f.t + '</text>';
      });
      s += '</g>';
      return s;
    }
    return '<svg viewBox="0 0 650 280" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" aria-label="' + caption + '">' +
      panel(10, leftLabel, leftFeatures) + panel(340, rightLabel, rightFeatures) + '</svg>';
  }
  var Q = { tl: { x: 10, y: 10, w: 130, h: 110 }, tr: { x: 160, y: 10, w: 130, h: 110 }, bl: { x: 10, y: 130, w: 130, h: 110 }, br: { x: 160, y: 130, w: 130, h: 110 } };
  function q(pos, t, fill) { var r = Q[pos]; return { x: r.x, y: r.y, w: r.w, h: r.h, t: t, fill: fill }; }

  /* =============================================================== TASK 1 EXTRA CONTENT */
  var T1X = {

    line: {
      example2: {
        prompt: 'The line graph below shows the percentage of adults who read books in print, e-book and audiobook formats between 2010 and 2022.',
        visual: {
          type: 'line', title: 'Adults reading books by format (%), 2010–2022',
          xLabels: ['2010', '2013', '2016', '2019', '2022'], yMax: 70, yStep: 10, yLabel: '% of adults',
          series: [
            { name: 'Print books', values: [58, 52, 44, 36, 28] },
            { name: 'E-books', values: [5, 12, 20, 27, 34] },
            { name: 'Audiobooks', values: [2, 4, 8, 13, 19] }
          ]
        },
        paragraphs: [
          { label: 'Introduction — paraphrase', sentences: [
            { s: 'The line graph compares the proportion of adults who consumed books in three formats — print, e-books and audiobooks — over the twelve years from 2010 to 2022.', n: 'Compresses the date range into "twelve years" and names all three formats in one efficient sentence.' }
          ]},
          { label: 'Overview — main features, zero numbers', sentences: [
            { s: 'Overall, print reading declined steadily throughout the period and was eventually overtaken by e-books, while audiobooks, though still the least popular format, grew at the fastest relative rate.', n: 'Leads with the two biggest stories — the decline and the crossover — with no figures.' },
            { s: 'By 2022, the three formats were far closer in popularity than they had been at the start.', n: 'A short closing sentence varies sentence length, a Band 9 hallmark.' }
          ]},
          { label: 'Body 1 — print and the crossover', sentences: [
            { s: 'In 2010, more than half of adults read printed books (58%), compared with just 5% who used e-books and a mere 2% who listened to audiobooks.', n: '"A mere" emphasises how small audiobooks were at the starting point.' },
            { s: 'Print readership then fell in every subsequent period, dropping to 36% by 2019 and 28% by 2022, a decline of more than half.', n: '"A decline of more than half" interprets 58→28 instead of simply repeating two figures.' }
          ]},
          { label: 'Body 2 — e-books and audiobooks', sentences: [
            { s: 'E-books followed the opposite path, climbing steadily to overtake print shortly after 2019 and reaching 34% by the end of the period.', n: '"Followed the opposite path" creates cohesion through contrast; the crossover is hedged accurately since it falls between two data points.' },
            { s: 'Audiobooks lagged behind both formats throughout but still expanded almost tenfold, from 2% to 19%, narrowing the gap with the other two formats considerably.', n: '"Almost tenfold" is a precise, high-value collocation for a small-to-small comparison.' }
          ]}
        ],
        collocations: [
          { p: 'consumed books in … format(s)', ex: 'Adults increasingly consumed books in digital formats.' },
          { p: 'followed the opposite path/trajectory', ex: 'E-books followed the opposite path to print.' },
          { p: 'overtook X shortly after', ex: 'E-books overtook print shortly after 2019.' },
          { p: 'a decline of more than half', ex: 'Print readership fell by a decline of more than half.' },
          { p: 'expanded almost tenfold', ex: 'Audiobook use expanded almost tenfold.' },
          { p: 'lagged behind', ex: 'Audiobooks lagged behind the other formats throughout.' },
          { p: 'narrowed the gap with', ex: 'This narrowed the gap with the other formats.' },
          { p: 'far closer than at the start', ex: 'The formats were far closer by 2022 than at the start.' }
        ]
      },
      fresh: [
        { prompt: 'The line graph below shows the average number of cups of coffee, tea and energy drinks consumed per week by adults in one country between 2005 and 2025.',
          visual: { type: 'line', title: 'Average weekly cups consumed per adult, 2005–2025', xLabels: ['2005', '2010', '2015', '2020', '2025'], yMax: 20, yStep: 5, yLabel: 'Cups per week',
            series: [{ name: 'Coffee', values: [8, 9, 11, 13, 15] }, { name: 'Tea', values: [14, 12, 10, 8, 6] }, { name: 'Energy drinks', values: [1, 2, 4, 7, 10] }] } },
        { prompt: 'The line graph below shows the unemployment rate in three countries between 2000 and 2020.',
          visual: { type: 'line', title: 'Unemployment rate by country (%), 2000–2020', xLabels: ['2000', '2005', '2010', '2015', '2020'], yMax: 15, yStep: 3, yLabel: '% unemployment',
            series: [{ name: 'Country A', values: [5, 4, 8, 6, 4] }, { name: 'Country B', values: [8, 7, 10, 11, 9] }, { name: 'Country C', values: [3, 3, 4, 3, 5] }] } }
      ]
    },

    'bar-dynamic': {
      example2: {
        prompt: 'The bar chart below shows the percentage of households owning a desktop/laptop computer, a smartphone and a tablet in one country between 2005 and 2024.',
        visual: {
          type: 'bar', title: 'Household device ownership (%), 2005–2024',
          categories: ['2005', '2010', '2015', '2020', '2024'], yMax: 100, yStep: 20, yLabel: '% of households', unit: '%', valueLabels: true,
          series: [
            { name: 'Desktop/laptop', values: [45, 62, 70, 68, 60] },
            { name: 'Smartphone', values: [0, 8, 45, 78, 92] },
            { name: 'Tablet', values: [0, 2, 20, 30, 22] }
          ]
        },
        paragraphs: [
          { label: 'Introduction — paraphrase', sentences: [
            { s: 'The bar chart illustrates how the ownership of three types of device — desktop or laptop computers, smartphones and tablets — changed in one country at five-year intervals between 2005 and 2024.', n: 'Compresses the five years listed in the prompt into "five-year intervals" and names all three devices.' }
          ]},
          { label: 'Overview — main features, zero numbers', sentences: [
            { s: 'Overall, smartphone ownership rose explosively to become by far the most common device, overtaking computers along the way, whereas tablets enjoyed only a brief period of popularity before declining again.', n: 'Leads with the standout story (explosive rise + overtaking), then contrasts it with the tablet\'s rise-and-fall pattern, all without numbers.' }
          ]},
          { label: 'Body 1 — computers and smartphones', sentences: [
            { s: 'In 2005, computers were present in nearly half of households (45%) while smartphones and tablets were virtually non-existent.', n: 'Establishes the baseline clearly; "virtually non-existent" covers two near-zero values in one phrase.' },
            { s: 'Computer ownership continued to climb for another decade, peaking at 70% in 2015, but then eased back slightly to 60% as households increasingly relied on other devices.', n: '"Eased back slightly" is precise trend language for a small late decline; the final clause offers a plausible, hedged reason.' },
            { s: 'Smartphones, meanwhile, were adopted far more rapidly: from a standing start they reached 45% by 2015 and an overwhelming 92% by 2024, comfortably the highest figure on the chart.', n: '"From a standing start" and "comfortably the highest" frame the smartphone\'s dominance without listing every figure.' }
          ]},
          { label: 'Body 2 — tablets', sentences: [
            { s: 'Tablets followed a markedly different pattern.', n: 'A short topic sentence varies sentence length and signals contrast.' },
            { s: 'Ownership rose from almost nothing to a peak of 30% in 2020 but then fell back to 22% by 2024, suggesting that many households had abandoned tablets in favour of increasingly capable smartphones.', n: 'The hedged interpretation ("suggesting that") shows analysis of the data rather than mere description, a Task Achievement strength.' }
          ]}
        ],
        collocations: [
          { p: 'rose explosively / grew explosively', ex: 'Smartphone ownership rose explosively after 2010.' },
          { p: 'from a standing start', ex: 'Smartphones grew from a standing start to dominate the market.' },
          { p: 'eased back (slightly) to', ex: 'Computer ownership eased back slightly to 60%.' },
          { p: 'enjoyed only a brief period of popularity', ex: 'Tablets enjoyed only a brief period of popularity.' },
          { p: 'comfortably the highest figure', ex: '92% was comfortably the highest figure on the chart.' },
          { p: 'abandoned X in favour of Y', ex: 'Households abandoned tablets in favour of smartphones.' },
          { p: 'followed a markedly different pattern', ex: 'Tablets followed a markedly different pattern.' },
          { p: 'an overwhelming percentage/majority', ex: 'An overwhelming 92% owned a smartphone by 2024.' }
        ]
      },
      fresh: [
        { prompt: 'The bar chart below shows the number of books published in three genres (fiction, non-fiction and children’s) in one country by decade, from the 1990s to the 2010s.',
          visual: { type: 'bar', title: 'Books published by genre (thousands)', categories: ['1990s', '2000s', '2010s'], yMax: 3000, yStep: 500, yLabel: 'Thousands published', unit: 'k', valueLabels: true,
            series: [{ name: 'Fiction', values: [1200, 1800, 2400] }, { name: 'Non-fiction', values: [900, 1100, 1500] }, { name: 'Children’s', values: [400, 700, 1600] }] } },
        { prompt: 'The bar chart below shows the percentage of new vehicles sold that were powered by fossil fuels compared with electricity or hybrid technology, in one country between 2015 and 2023.',
          visual: { type: 'bar', title: 'New vehicle sales by power source (%)', categories: ['2015', '2017', '2019', '2021', '2023'], yMax: 100, yStep: 20, yLabel: '% of new vehicles', unit: '%', valueLabels: true,
            series: [{ name: 'Fossil fuel', values: [96, 92, 85, 70, 52] }, { name: 'Electric/hybrid', values: [4, 8, 15, 30, 48] }] } }
      ]
    },

    'bar-static': {
      example2: {
        prompt: 'The bar chart below shows the percentage of urban and rural households with home broadband internet access in four regions of one country in 2023.',
        visual: {
          type: 'bar', title: 'Broadband access, urban vs rural, by region, 2023 (%)',
          categories: ['North', 'South', 'East', 'West'], yMax: 100, yStep: 20, yLabel: '% of households', unit: '%', valueLabels: true, xAxisTitle: 'Region',
          series: [{ name: 'Urban', values: [92, 88, 95, 90] }, { name: 'Rural', values: [61, 55, 70, 58] }]
        },
        outliers: 'The South is the exception to flag: although its urban figure is close to the other regions (88%), its rural figure is the lowest of all eight data points, producing the widest urban–rural gap on the chart. Name this in the overview in words only, then prove it in the body with the actual gap figure.',
        paragraphs: [
          { label: 'Introduction — paraphrase', sentences: [
            { s: 'The chart compares the percentage of urban and rural households with home broadband access across four regions of one country in 2023.', n: 'Clean, accurate paraphrase of the prompt\'s wording.' }
          ]},
          { label: 'Overview — main features, zero numbers', sentences: [
            { s: 'Overall, urban households were considerably more likely to have broadband than rural ones in every region, and the East recorded the highest connectivity for both groups, while the South showed the widest gap between urban and rural access.', n: 'Covers the general pattern (urban advantage everywhere), the best-performing region, and the exception, all in words only.' }
          ]},
          { label: 'Body 1 — urban access', sentences: [
            { s: 'Urban broadband access was high and relatively consistent across the country, ranging from 88% in the South to 95% in the East, with the North and West falling in between at 92% and 90% respectively.', n: 'A range ("ranging from… to…") plus "respectively" covers all four urban figures in one sentence without a list.' }
          ]},
          { label: 'Body 2 — rural access and the exception', sentences: [
            { s: 'Rural access, however, varied far more widely, from 55% in the South to 70% in the East.', n: '"However" signals the contrast with urban access introduced in Body 1.' },
            { s: 'The South stood out as a notable exception: despite reasonably strong urban coverage (88%), its rural figure was the lowest of all eight data points, producing a 33-percentage-point gap, the largest of any region and the single biggest urban–rural contrast on the chart.', n: 'Proves the exception named in the overview with the exact figure and an explicit contrast with the South\'s own urban figure, not just with other regions.' }
          ]}
        ],
        collocations: [
          { p: 'ranging from X to Y', ex: 'Urban access ranged from 88% to 95%.' },
          { p: 'falling in between at', ex: 'The North and West fell in between at 92% and 90%.' },
          { p: 'varied far more widely', ex: 'Rural access varied far more widely.' },
          { p: 'stood out as a notable exception', ex: 'The South stood out as a notable exception.' },
          { p: 'a X-percentage-point gap', ex: 'This produced a 33-percentage-point gap.' },
          { p: 'the widest gap between', ex: 'The South showed the widest gap between urban and rural access.' },
          { p: 'considerably more likely to', ex: 'Urban households were considerably more likely to have broadband.' },
          { p: 'despite reasonably strong', ex: 'Despite reasonably strong urban coverage, rural access lagged.' }
        ]
      },
      fresh: [
        { prompt: 'The bar chart below shows the average number of hours spent watching television per day by four age groups, on weekdays and at weekends, in 2023.',
          visual: { type: 'bar', title: 'Average daily TV viewing by age (hours)', categories: ['13–17', '18–30', '31–50', '51+'], yMax: 6, yStep: 1, yLabel: 'Hours per day', unit: 'hrs', valueLabels: true, xAxisTitle: 'Age group',
            series: [{ name: 'Weekday', values: [1.5, 2, 2.5, 4] }, { name: 'Weekend', values: [3, 3.5, 3, 5] }] } },
        { prompt: 'The bar chart below shows the percentage of university students enrolled in STEM subjects compared with humanities subjects, in four countries, in 2022.',
          visual: { type: 'bar', title: 'STEM vs humanities enrolment (%), 2022', categories: ['Country A', 'Country B', 'Country C', 'Country D'], yMax: 70, yStep: 10, yLabel: '% of students', unit: '%', valueLabels: true,
            series: [{ name: 'STEM', values: [45, 38, 52, 30] }, { name: 'Humanities', values: [25, 30, 18, 35] }] } }
      ]
    },

    pie: {
      example2: {
        prompt: 'The pie charts below show how teenagers in one country divided their average day between five activities in 2010 and 2023.',
        visual: {
          type: 'pie', title: 'Teenagers’ average day by activity (%)',
          pies: [
            { title: '2010', slices: [{ label: 'Studying', value: 25 }, { label: 'Social media', value: 5 }, { label: 'Sport', value: 15 }, { label: 'Sleep', value: 40 }, { label: 'Other', value: 15 }] },
            { title: '2023', slices: [{ label: 'Studying', value: 18 }, { label: 'Social media', value: 22 }, { label: 'Sport', value: 9 }, { label: 'Sleep', value: 36 }, { label: 'Other', value: 15 }] }
          ]
        },
        paragraphs: [
          { label: 'Introduction — paraphrase', sentences: [
            { s: 'The two pie charts compare how teenagers in one country allocated an average day between five activities in 2010 and 2023.', n: '"Divided their average day between" → "allocated an average day between", a natural academic paraphrase.' }
          ]},
          { label: 'Overview — main features, zero numbers', sentences: [
            { s: 'Overall, the most dramatic change was the rise of social media, which grew from a marginal activity into the second-largest use of time, while the proportion of the day spent studying and on sport both fell.', n: 'Leads with the single biggest change and groups the two declining activities in one clause, all without figures.' },
            { s: 'Sleep, by contrast, changed only marginally and remained the dominant activity throughout.', n: 'A short closing sentence accounts for the most stable category, varying sentence length as in the original line-graph model.' }
          ]},
          { label: 'Body 1 — social media and studying', sentences: [
            { s: 'In 2010, social media accounted for only a twentieth of the day (5%), far behind studying (25%) and sleep, which alone absorbed 40% of the total.', n: '"A twentieth" is a precise, varied way to express 5%; "far behind" compares three figures in one sentence.' },
            { s: 'By 2023, social media had grown more than fourfold to 22%, overtaking sport entirely and approaching the time spent studying, which had itself fallen to 18%.', n: 'Past perfect ("had grown", "had fallen") correctly marks change completed by 2023; "overtaking" and "approaching" describe two ranking relationships at once.' }
          ]},
          { label: 'Body 2 — sport, sleep and other', sentences: [
            { s: 'Time devoted to sport nearly halved, from 15% to 9%, suggesting it had been squeezed out by the growth of social media.', n: 'A hedged causal link ("suggesting") between two pieces of data shows genuine analysis.' },
            { s: 'Sleep remained the single largest use of time in both years, dipping only slightly from 40% to 36%, while the proportion spent on other activities stayed unchanged at 15%.', n: 'Combines two stable/near-stable categories in one sentence using a contrastive linker, avoiding two short, repetitive sentences.' }
          ]}
        ],
        collocations: [
          { p: 'accounted for only a twentieth of', ex: 'Social media accounted for only a twentieth of the day.' },
          { p: 'grown more than fourfold', ex: 'Social media use had grown more than fourfold.' },
          { p: 'approaching the time spent on', ex: 'Social media was approaching the time spent studying.' },
          { p: 'nearly halved', ex: 'Time spent on sport nearly halved.' },
          { p: 'squeezed out by', ex: 'Sport appeared to be squeezed out by social media.' },
          { p: 'remained the single largest use of time', ex: 'Sleep remained the single largest use of time.' },
          { p: 'dipping only slightly', ex: 'Sleep dipped only slightly over the period.' },
          { p: 'stayed unchanged at', ex: 'Other activities stayed unchanged at 15%.' }
        ]
      },
      fresh: [
        { prompt: 'The pie charts below show how one country’s government allocated its budget across five sectors in 1990 and 2020.',
          visual: { type: 'pie', title: 'Government budget allocation (%)', pies: [
            { title: '1990', slices: [{ label: 'Health', value: 18 }, { label: 'Education', value: 22 }, { label: 'Defence', value: 25 }, { label: 'Infrastructure', value: 20 }, { label: 'Other', value: 15 }] },
            { title: '2020', slices: [{ label: 'Health', value: 28 }, { label: 'Education', value: 20 }, { label: 'Defence', value: 15 }, { label: 'Infrastructure', value: 17 }, { label: 'Other', value: 20 }] }
          ] } },
        { prompt: 'The pie charts below show the sources of household energy consumption in one country in 2000 and 2023.',
          visual: { type: 'pie', title: 'Household energy sources (%)', pies: [
            { title: '2000', slices: [{ label: 'Electricity', value: 30 }, { label: 'Natural gas', value: 45 }, { label: 'Oil', value: 20 }, { label: 'Renewables', value: 5 }] },
            { title: '2023', slices: [{ label: 'Electricity', value: 35 }, { label: 'Natural gas', value: 25 }, { label: 'Oil', value: 10 }, { label: 'Renewables', value: 30 }] }
          ] } }
      ]
    },

    table: {
      example2: {
        prompt: 'The table below gives information about international tourist arrivals, average length of stay and average spending per visitor in four countries in 2023.',
        visual: {
          type: 'table', title: 'International tourism, four countries, 2023', firstColWidth: 160,
          columns: ['Country', 'International arrivals (millions)', 'Average length of stay (nights)', 'Average spending per visitor (USD)'],
          rows: [['France', '90', '4', '850'], ['Spain', '71', '6', '980'], ['Mexico', '42', '5', '700'], ['Thailand', '28', '9', '1,450']]
        },
        outliers: 'Thailand is the anomaly: it received far fewer visitors than the other three countries, yet recorded both the longest stays and by far the highest spending per visitor — the opposite of what the arrival figures alone would suggest. Flag this in the overview in words ("despite attracting the fewest visitors…"), then prove it in the body with the actual figures and an explicit contrast.',
        paragraphs: [
          { label: 'Introduction — paraphrase', sentences: [
            { s: 'The table presents data on international tourism to four countries in 2023, covering the number of visitor arrivals, their average length of stay and their average spending.', n: 'All three columns are named in one fluent sentence using the participle "covering".' }
          ]},
          { label: 'Overview — main features, zero numbers', sentences: [
            { s: 'Overall, France and Spain attracted by far the most visitors, whereas Thailand, despite receiving the fewest arrivals of the four, stood out for having the longest average stays and the highest spending per visitor.', n: 'Groups the two high-arrival countries together and flags the Thailand anomaly explicitly, with no figures.' }
          ]},
          { label: 'Body 1 — France and Spain', sentences: [
            { s: 'France received the most tourists by a clear margin, with 90 million arrivals, closely followed by Spain at 71 million.', n: '"By a clear margin" interprets the gap before giving the figures.' },
            { s: 'Visitors to these two countries stayed for relatively short periods, four and six nights respectively, and spent moderate amounts of around 850 to 980 US dollars each.', n: '"Respectively" and a range ("850 to 980") cover four numbers in one sentence.' }
          ]},
          { label: 'Body 2 — Mexico and the Thailand anomaly', sentences: [
            { s: 'Mexico attracted considerably fewer tourists, at 42 million, with spending patterns similar to those of France and Spain.', n: 'A reference ("similar to those of…") avoids repeating the earlier figures.' },
            { s: 'Thailand, however, bucked the trend entirely: although it drew only 28 million visitors, the fewest of any country shown, those who did travel there stayed more than twice as long as visitors to France and spent 1,450 US dollars on average, nearly double the figure for Spain.', n: 'The anomaly is proven with two explicit comparisons ("more than twice as long", "nearly double"), exactly how Band 9 answers handle exceptions.' }
          ]}
        ],
        collocations: [
          { p: 'by a clear margin', ex: 'France led by a clear margin.' },
          { p: 'bucked the trend entirely', ex: 'Thailand bucked the trend entirely.' },
          { p: 'the fewest of any country shown', ex: 'Thailand drew the fewest visitors of any country shown.' },
          { p: 'stayed more than twice as long as', ex: 'Visitors to Thailand stayed more than twice as long as those to France.' },
          { p: 'nearly double the figure for', ex: 'Spending was nearly double the figure for Spain.' },
          { p: 'similar to those of', ex: 'Spending patterns were similar to those of France and Spain.' },
          { p: 'attracted considerably fewer', ex: 'Mexico attracted considerably fewer tourists.' },
          { p: 'despite receiving the fewest', ex: 'Despite receiving the fewest arrivals, Thailand stood out.' }
        ]
      },
      fresh: [
        { prompt: 'The table below gives information about market share, average price and customer satisfaction score for four smartphone brands in 2023.',
          visual: { type: 'table', title: 'Smartphone brands, 2023', firstColWidth: 140, columns: ['Brand', 'Market share (%)', 'Average price (USD)', 'Customer satisfaction (/10)'],
            rows: [['Brand A', '28', '950', '7.2'], ['Brand B', '22', '1,100', '8.1'], ['Brand C', '19', '450', '7.8'], ['Brand D', '12', '1,300', '6.5']] } },
        { prompt: 'The table below gives information about student numbers, the percentage of international students and graduate employment rates at five universities in 2023.',
          visual: { type: 'table', title: 'Five universities, 2023', firstColWidth: 150, columns: ['University', 'Total students', 'International students (%)', 'Graduate employment rate (%)'],
            rows: [['University A', '25,000', '18', '88'], ['University B', '40,000', '9', '82'], ['University C', '12,000', '35', '91'], ['University D', '31,000', '22', '85'], ['University E', '8,000', '5', '79']] } }
      ]
    },

    mixed: {
      example2: {
        prompt: 'The bar chart below shows the number of electric vehicles sold in two countries, and the line graph shows the number of public charging stations available, between 2019 and 2023.',
        visual: {
          type: 'mixed', parts: [
            { type: 'bar', title: 'Electric vehicles sold (thousands)', categories: ['2019', '2021', '2023'], yMax: 250, yStep: 50, yLabel: 'Thousands sold', unit: 'k', valueLabels: true,
              series: [{ name: 'Country A', values: [20, 80, 220] }, { name: 'Country B', values: [15, 40, 90] }] },
            { type: 'line', title: 'Public charging stations available (thousands)', xLabels: ['2019', '2021', '2023'], yMax: 80, yStep: 20, yLabel: 'Thousands of stations',
              series: [{ name: 'Charging stations', values: [5, 25, 70] }] }
          ]
        },
        paragraphs: [
          { label: 'Introduction — paraphrase', sentences: [
            { s: 'The bar chart shows the number of electric vehicles sold in two countries, while the line graph shows the growth in public charging infrastructure, between 2019 and 2023.', n: 'Names both visuals and the shared time period in one sentence, as a mixed-chart introduction should.' }
          ]},
          { label: 'Overview — the link between the two charts', sentences: [
            { s: 'Overall, electric vehicle sales rose sharply in both countries, and this increase closely tracked the rapid expansion of public charging stations, suggesting the two trends were closely linked.', n: 'This is the synthesis a mixed-chart overview needs: it connects the two visuals instead of describing them separately.' }
          ]},
          { label: 'Body 1 — vehicle sales (the bar chart)', sentences: [
            { s: 'Country A’s electric vehicle sales grew dramatically, from just 20,000 in 2019 to 220,000 by 2023, an elevenfold increase.', n: '"An elevenfold increase" interprets the figures (20→220) rather than simply stating them.' },
            { s: 'Country B followed a similar but less pronounced trend, with sales rising sixfold from 15,000 to 90,000 over the same period, consistently remaining well behind Country A even as both markets moved in the same overall direction.', n: '"Remaining well behind" compares the two countries rather than describing each in isolation.' }
          ]},
          { label: 'Body 2 — charging stations (the line graph) and synthesis', sentences: [
            { s: 'This surge in sales coincided with a fourteenfold expansion in charging infrastructure, from only 5,000 stations in 2019 to 70,000 by 2023.', n: '"Coincided with" is the key linking phrase that ties the two charts together.' },
            { s: 'The pace of infrastructure growth roughly matched the pace of sales growth in Country A particularly closely, supporting the idea that the availability of charging points was a key factor behind the rise in electric vehicle adoption.', n: 'A hedged, analytical closing sentence ("supporting the idea that") is exactly what distinguishes a mixed-chart answer from two separate descriptions.' }
          ]}
        ],
        collocations: [
          { p: 'closely tracked', ex: 'Sales growth closely tracked the expansion of charging stations.' },
          { p: 'an elevenfold / sixfold increase', ex: 'This was an elevenfold increase over four years.' },
          { p: 'remained well behind', ex: 'Country B remained well behind Country A throughout.' },
          { p: 'coincided with', ex: 'The surge in sales coincided with the growth in infrastructure.' },
          { p: 'a fourteenfold expansion', ex: 'There was a fourteenfold expansion in charging stations.' },
          { p: 'roughly matched the pace of', ex: 'Infrastructure growth roughly matched the pace of sales growth.' },
          { p: 'supporting the idea that', ex: 'This trend supports the idea that infrastructure drove adoption.' },
          { p: 'a key factor behind', ex: 'Charging availability was a key factor behind the rise in sales.' }
        ]
      },
      fresh: [
        { prompt: 'The bar chart below shows the number of new coffee shops opened in one city between 2015 and 2023, and the line graph shows the average price of a cup of coffee over the same period.',
          visual: { type: 'mixed', parts: [
            { type: 'bar', title: 'New coffee shops opened', categories: ['2015', '2017', '2019', '2021', '2023'], yMax: 120, yStep: 20, yLabel: 'Shops opened', valueLabels: true, series: [{ name: 'New shops', values: [20, 35, 55, 70, 100] }] },
            { type: 'line', title: 'Average price of a cup of coffee (USD)', xLabels: ['2015', '2017', '2019', '2021', '2023'], yMax: 6, yStep: 1, yLabel: 'USD', series: [{ name: 'Average price', values: [2.5, 2.8, 3.2, 3.8, 4.5] }] }
          ] } },
        { prompt: 'The pie chart below shows the share of total energy consumption by source in one country in 2023, and the bar chart shows total energy consumption by sector in the same year.',
          visual: { type: 'mixed', parts: [
            { type: 'pie', title: 'Energy sources, 2023', pies: [{ title: '2023', slices: [{ label: 'Coal', value: 20 }, { label: 'Gas', value: 30 }, { label: 'Renewables', value: 35 }, { label: 'Nuclear', value: 15 }] }] },
            { type: 'bar', title: 'Energy consumption by sector (TWh)', categories: ['Residential', 'Industry', 'Transport', 'Commercial'], yMax: 300, yStep: 50, yLabel: 'TWh', valueLabels: true, series: [{ name: 'Consumption', values: [180, 250, 220, 140] }] }
          ] } }
      ]
    },

    'process-linear': {
      example2: {
        prompt: 'The diagram below shows the stages involved in producing bread in a commercial bakery.',
        visual: {
          type: 'process', title: 'Commercial bread production',
          stages: [
            { title: 'Mixing', detail: 'Flour, water, yeast and salt combined in an industrial mixer' },
            { title: 'Kneading', detail: 'Dough worked by machine to develop its gluten structure' },
            { title: 'First proof', detail: 'Dough rested ~1 hour in a warm, humid chamber to rise' },
            { title: 'Dividing & shaping', detail: 'Dough cut into portions and shaped into loaves' },
            { title: 'Second proof', detail: 'Shaped loaves rise again for about 45 minutes' },
            { title: 'Baking', detail: 'Loaves baked in industrial ovens at high temperature, 25–30 min' },
            { title: 'Cooling', detail: 'Loaves cooled on racks to prevent condensation' },
            { title: 'Slicing & packaging', detail: 'Loaves sliced by machine, bagged and sealed' }
          ]
        },
        paragraphs: [
          { label: 'Introduction — paraphrase', sentences: [
            { s: 'The diagram illustrates how bread is produced on a commercial scale, from the initial mixing of ingredients to the final packaging of the finished loaves.', n: 'Converts the prompt\'s noun phrase into a clause and states the start and end points.' }
          ]},
          { label: 'Overview — structure of the process, no detail', sentences: [
            { s: 'Overall, the process consists of eight stages that fall into three broad phases: preparing and shaping the dough, allowing it to rise twice, and then baking, cooling and packaging it.', n: 'An analytical overview that groups eight stages into three phases rather than just counting them.' },
            { s: 'It relies heavily on industrial machinery at every stage.', n: 'A short closing sentence adds a general feature (mechanisation) concisely.' }
          ]},
          { label: 'Body 1 — preparing and shaping', sentences: [
            { s: 'First, flour, water, yeast and salt are combined in an industrial mixer, after which the resulting dough is kneaded by machine to develop its gluten structure.', n: 'Present simple passive throughout; "after which" links two stages elegantly.' },
            { s: 'The dough is then left to rest for about an hour in a warm, humid chamber, a stage known as the first proof, before being divided into portions and shaped into individual loaves.', n: 'The appositive "a stage known as the first proof" introduces the technical term naturally, as in the original olive-oil model.' }
          ]},
          { label: 'Body 2 — rising, baking and packaging', sentences: [
            { s: 'Once shaped, the loaves undergo a second, shorter proof of around 45 minutes to rise further.', n: 'A reduced time clause ("Once shaped") keeps the sentence compact.' },
            { s: 'They are subsequently baked in industrial ovens at a high temperature for 25 to 30 minutes, after which they are cooled on racks to prevent condensation, and finally sliced and packaged by machine ready for distribution.', n: 'Three passive stages in one sentence, closed with "finally", matching the stated end point of the diagram.' }
          ]}
        ],
        collocations: [
          { p: 'is combined in / is kneaded by', ex: 'The dough is kneaded by machine.' },
          { p: 'a stage known as', ex: '…a stage known as the first proof.' },
          { p: 'is left to rest for', ex: 'The dough is left to rest for an hour.' },
          { p: 'once + past participle', ex: 'Once shaped, the loaves rise further.' },
          { p: 'at a high temperature for', ex: 'Loaves are baked at a high temperature for 25 minutes.' },
          { p: 'ready for distribution', ex: 'Loaves are packaged ready for distribution.' },
          { p: 'fall into three broad phases', ex: 'The stages fall into three broad phases.' },
          { p: 'relies heavily on', ex: 'The process relies heavily on industrial machinery.' }
        ]
      },
      fresh: [
        { prompt: 'The diagram below shows the process of recycling plastic bottles.',
          visual: { type: 'process', title: 'Recycling plastic bottles', stages: [
            { title: 'Collection', detail: 'Bottles collected from homes and recycling bins' },
            { title: 'Sorting', detail: 'Sorted by plastic type and colour' },
            { title: 'Washing', detail: 'Washed to remove labels and residue' },
            { title: 'Shredding', detail: 'Shredded into small flakes' },
            { title: 'Melting', detail: 'Flakes melted down' },
            { title: 'Pelletising', detail: 'Molten plastic formed into pellets' },
            { title: 'Manufacturing', detail: 'Pellets used to make new plastic products' }
          ] } },
        { prompt: 'The diagram below shows the stages in the commercial production of orange juice.',
          visual: { type: 'process', title: 'Commercial orange juice production', stages: [
            { title: 'Harvesting', detail: 'Oranges picked and transported to the factory' },
            { title: 'Washing', detail: 'Fruit washed to remove dirt and chemicals' },
            { title: 'Grading', detail: 'Sorted by size and quality' },
            { title: 'Extraction', detail: 'Juice extracted by industrial juicers' },
            { title: 'Pasteurisation', detail: 'Juice heated briefly to kill bacteria' },
            { title: 'Blending', detail: 'Juice blended to a consistent taste' },
            { title: 'Packaging', detail: 'Juice packaged into cartons or bottles' }
          ] } }
      ]
    },

    'process-natural': {
      example2: {
        prompt: 'The diagram below shows the life cycle of a butterfly.',
        visual: {
          type: 'cycle', title: 'Life cycle of a butterfly',
          center: 'Egg to adult: about four weeks total',
          stages: [
            { title: 'Egg (4 days)', detail: 'Laid on a leaf by an adult female' },
            { title: 'Caterpillar/larva (2 weeks)', detail: 'Hatches and feeds almost continuously; sheds its skin several times as it grows' },
            { title: 'Chrysalis/pupa (10 days)', detail: 'Forms a hard case; body is completely restructured inside' },
            { title: 'Adult butterfly (2–4 weeks)', detail: 'Emerges, wings expand and dry, feeds on nectar, mates and lays new eggs' }
          ]
        },
        paragraphs: [
          { label: 'Introduction — paraphrase', sentences: [
            { s: 'The diagram illustrates the successive stages in the life cycle of a butterfly, from the laying of an egg to the emergence of a mature adult capable of reproducing.', n: 'States the start and end points clearly, showing the cycle is understood.' }
          ]},
          { label: 'Overview — shape of the cycle', sentences: [
            { s: 'Overall, the cycle consists of four distinct stages, during which the insect undergoes a complete transformation from a simple egg into a flying adult, before the cycle renews itself through the laying of new eggs.', n: 'Explains why the diagram is a cycle (it renews itself) — the key feature that separates a cycle from a linear process.' }
          ]},
          { label: 'Body 1 — egg, larva and pupa', sentences: [
            { s: 'The cycle begins when an adult female lays an egg on a leaf, which hatches after about four days into a caterpillar.', n: '"The cycle begins when…" is the standard natural opening for cyclical diagrams, as in the honeybee model.' },
            { s: 'This larval stage lasts roughly two weeks, during which the caterpillar feeds almost continuously and sheds its skin several times as it grows rapidly.', n: 'Present simple active throughout, appropriate for an unassisted natural process.' },
            { s: 'It then forms a hard protective case and enters the pupal, or chrysalis, stage, inside which its body is completely restructured over approximately ten days.', n: '"Inside which" is a prepositional relative clause, used naturally rather than for display.' }
          ]},
          { label: 'Body 2 — adult life and the return to the start', sentences: [
            { s: 'Once this transformation is complete, an adult butterfly emerges, and its wings expand and dry within a few hours.', n: '"Once…is complete" sequences the stages fluently.' },
            { s: 'For the remaining two to four weeks of its life, the adult feeds on nectar, mates and lays new eggs, so the cycle begins again.', n: 'Three parallel verbs close the cycle; "so the cycle begins again" is the standard cyclical ending.' }
          ]}
        ],
        collocations: [
          { p: 'the cycle begins when', ex: 'The cycle begins when an egg is laid.' },
          { p: 'hatches into', ex: 'The egg hatches into a caterpillar.' },
          { p: 'is completely restructured', ex: 'Its body is completely restructured inside the chrysalis.' },
          { p: 'emerges / expand and dry', ex: 'An adult butterfly emerges, and its wings expand and dry.' },
          { p: 'sheds its skin', ex: 'The caterpillar sheds its skin several times.' },
          { p: 'over approximately X days', ex: 'This occurs over approximately ten days.' },
          { p: 'once + adjective/participle, …', ex: 'Once complete, the adult emerges.' },
          { p: 'so the cycle begins again', ex: 'New eggs are laid, so the cycle begins again.' }
        ]
      },
      fresh: [
        { prompt: 'The diagram below shows the life cycle of a frog.',
          visual: { type: 'cycle', title: 'Life cycle of a frog', center: 'Egg to adult: several months', stages: [
            { title: 'Egg', detail: 'Laid in water in a cluster (spawn)' },
            { title: 'Tadpole', detail: 'Hatches, breathes with gills, swims and feeds on plants' },
            { title: 'Tadpole with legs', detail: 'Develops hind then front legs; tail begins to shrink' },
            { title: 'Froglet', detail: 'Leaves the water; tail nearly gone' },
            { title: 'Adult frog', detail: 'Lives on land and in water; returns to water to lay eggs' }
          ] } },
        { prompt: 'The diagram below shows the water cycle.',
          visual: { type: 'cycle', title: 'The water cycle', center: 'A continuous natural cycle', stages: [
            { title: 'Evaporation', detail: 'Sun heats water in oceans and lakes; it turns to vapour' },
            { title: 'Condensation', detail: 'Vapour rises, cools and forms clouds' },
            { title: 'Precipitation', detail: 'Water falls as rain or snow' },
            { title: 'Collection/runoff', detail: 'Water flows into rivers and back to the sea' }
          ] } }
      ]
    },

    map: {
      example2: {
        prompt: 'The maps below show the central square of Brookford in 1995 and today.',
        visual: { type: 'svg', svg: twoPanelMap('Brookford town square — 1995 vs today', '1995', 'Today',
          [ q('tl', 'Market Hall'), q('tr', 'Small shops'), q('bl', 'Church', '#e2e8f0'), q('br', 'Car park (square)', '#fde68a') ],
          [ q('tl', 'Food hall / cafés', '#bbf7d0'), q('tr', 'Cinema', '#bbf7d0'), q('bl', 'Church', '#e2e8f0'), q('br', 'Pedestrian plaza + trees', '#bbf7d0') ]
        ) },
        outliers: 'The church (bottom-left) is the unchanged feature — always mention at least one unchanged feature explicitly ("the church remained unchanged"), since examiners credit noticing what did NOT change as much as what did.',
        paragraphs: [
          { label: 'Introduction — paraphrase', sentences: [
            { s: 'The two maps compare the central square of the town of Brookford as it was in 1995 with its present-day layout.', n: 'Names the location and the two time points clearly in one sentence.' }
          ]},
          { label: 'Overview — main changes, no fine detail', sentences: [
            { s: 'Overall, the square was redeveloped from a car-dominated space into a pedestrian-friendly area, with the old market hall and shops converted into leisure venues, while the church remained the one unchanged feature.', n: 'Groups three related changes (conversion + pedestrianisation) into one overview sentence and names the unchanged feature, exactly as a Band 9 map overview should.' }
          ]},
          { label: 'Body 1 — the conversions', sentences: [
            { s: 'In 1995, the north side of the square was occupied by a market hall, with a row of small shops on the eastern side.', n: 'Establishes the starting layout using spatial language ("north side", "eastern side").' },
            { s: 'Both buildings have since been converted: the market hall now houses a food hall and cafés, while the former shops have been replaced by a cinema.', n: '"Converted" and "replaced by" are the key verbs for buildings that change use rather than simply appearing or disappearing.' }
          ]},
          { label: 'Body 2 — the car park and the unchanged church', sentences: [
            { s: 'The most significant change, however, took place at the centre of the square, where a car park has been removed entirely and replaced with a landscaped pedestrian plaza planted with trees.', n: '"Removed entirely and replaced with" is a strong, precise collocation pair for this kind of transformation.' },
            { s: 'The church on the western side of the square, by contrast, remains exactly as it was in 1995, making it the only building on the square to have escaped redevelopment entirely.', n: 'Explicitly names the unchanged feature using "by contrast" and "remains exactly as it was", which examiners reward.' }
          ]}
        ],
        collocations: [
          { p: 'has been converted into', ex: 'The market hall has been converted into a food hall.' },
          { p: 'has been replaced by', ex: 'The shops have been replaced by a cinema.' },
          { p: 'removed entirely and replaced with', ex: 'The car park was removed entirely and replaced with a plaza.' },
          { p: 'remains exactly as it was', ex: 'The church remains exactly as it was in 1995.' },
          { p: 'a pedestrian-friendly area', ex: 'The square became a pedestrian-friendly area.' },
          { p: 'landscaped with / planted with', ex: 'The plaza is planted with trees.' },
          { p: 'the most significant change took place at', ex: 'The most significant change took place at the centre of the square.' },
          { p: 'occupied by', ex: 'The north side was occupied by a market hall.' }
        ]
      },
      fresh: [
        { prompt: 'The maps below show a hospital site in 2005 and today.',
          visual: { type: 'svg', svg: twoPanelMap('Hospital site — 2005 vs today', '2005', 'Today',
            [ q('tl', 'Main hospital building'), q('tr', 'Car park'), q('bl', 'Open field'), q('br', 'Storage sheds') ],
            [ q('tl', 'Main building (extended)', '#bbf7d0'), q('tr', 'Multi-storey car park', '#bbf7d0'), q('bl', 'Children’s wing', '#bbf7d0'), q('br', 'Garden', '#bbf7d0') ]
          ) } },
        { prompt: 'The maps below show a coastal town before and after the construction of new flood defences.',
          visual: { type: 'svg', svg: twoPanelMap('Coastal town — before and after flood defences', 'Before', 'After',
            [ q('tl', 'Houses'), q('tr', 'Beach'), q('bl', 'Harbour'), q('br', 'Open coastline') ],
            [ q('tl', 'Houses'), q('tr', 'Beach (narrower)'), q('bl', 'Harbour'), q('br', 'Sea wall / flood barrier', '#93c5fd') ]
          ) } }
      ]
    }
  };

  /* =============================================================== TASK 2 EXTRA CONTENT */
  var T2X = {

    opinion: {
      example2: {
        prompt: 'Many people believe that the best way to reduce crime is to give longer prison sentences to convicted criminals.\n\nTo what extent do you agree or disagree?',
        blueprint: [
          { para: 'Introduction (~40 words)', plan: ['Paraphrase the statement about longer prison sentences.', 'State a graded position: largely disagree, with a brief reason.'] },
          { para: 'Body 1 — concession (~60 words)', plan: ['Admit the real but limited value of incapacitation and deterrence.', 'Give one concrete example (large-scale fraud).'] },
          { para: 'Body 2 — main argument (~110 words)', plan: ['Name the real causes of crime (poverty, education, addiction).', 'Explain why longer sentences do not fix these.', 'Support with a real-world example to extend the idea.'] },
          { para: 'Conclusion (~40 words)', plan: ['Restate the nuanced position in new words.', 'No new arguments.'] }
        ],
        paragraphs: [
          { label: 'Introduction', text: 'It is sometimes argued that extending prison sentences is the most effective way to bring crime rates down. While I accept that longer sentences serve a limited protective purpose, I largely disagree that they are the best overall solution, since most crime stems from causes that punishment alone does nothing to address.',
            notes: [
              { c: 'TR', t: 'A graded position ("largely disagree") is stated and justified in one sentence, suiting a "to what extent" question.' },
              { c: 'LR', t: '"Best way to reduce crime" is paraphrased as "most effective way to bring crime rates down".' },
              { c: 'GRA', t: 'A concessive clause ("While I accept…") followed by a reason clause ("since…") in one controlled sentence.' }
            ] },
          { label: 'Body 1 — concession', text: 'Admittedly, keeping offenders imprisoned for longer does have some value. It physically prevents repeat or violent criminals from committing further offences while behind bars, and for calculated crimes such as large-scale fraud, the prospect of a lengthy sentence may genuinely deter some individuals who weigh up the risks rationally beforehand.',
            notes: [
              { c: 'TR', t: 'Acknowledges the strongest opposing point (incapacitation and deterrence) before the main argument, making the essay more convincing.' },
              { c: 'CC', t: '"Admittedly" clearly signals a concession, so the position never appears to waver.' },
              { c: 'LR', t: 'Precise phrasing ("weigh up the risks rationally") without resorting to memorised idioms.' }
            ] },
          { label: 'Body 2 — main argument', text: 'However, the great majority of crime is driven by factors such as poverty, limited education and substance addiction, none of which a longer sentence does anything to resolve. Worse, overcrowded prisons often function as training grounds for further criminality, exposing less experienced offenders to more hardened ones and making it harder, not easier, for them to reintegrate into society afterwards. Countries that have instead invested heavily in vocational training and addiction treatment within prisons report considerably lower rates of reoffending than those relying primarily on long sentences, suggesting that rehabilitation addresses the problem at its root rather than merely delaying it. This is also why many criminal justice systems now combine punishment with structured support programmes rather than treating a longer sentence as a solution in itself.',
            notes: [
              { c: 'TR', t: 'The essay’s central argument, developed with a cause-based explanation and a comparative real-world claim to extend the idea.' },
              { c: 'CC', t: '"However" and "Worse" mark two logical turns without overusing linking words; "none of which" refers back smoothly.' },
              { c: 'GRA', t: 'A non-defining relative clause, a participle phrase ("exposing…") and a comparative structure, all accurate.' },
              { c: 'LR', t: '"Training grounds for", "reoffending", "at its root" — natural, topic-specific collocations.' }
            ] },
          { label: 'Conclusion', text: 'In conclusion, while longer sentences may be justified for the most dangerous offenders, relying on them as the primary strategy against crime overlooks its underlying causes. Investment in education, addiction treatment and rehabilitation is likely to prove far more effective in the long run.',
            notes: [
              { c: 'TR', t: 'Restates the same nuanced position in fresh words, introducing no new argument.' },
              { c: 'LR', t: 'Hedging ("is likely to prove") keeps the prediction appropriately measured.' }
            ] }
        ],
        rationale: {
          TR: 'Maintains a graded position (largely disagree, with an acknowledged exception) from introduction to conclusion.',
          CC: 'Concession → rebuttal → conclusion gives a clear logical shape, with turns marked by "However" and "Worse" rather than overused linkers.',
          LR: 'Accurate topic vocabulary (reoffending, rehabilitation, incapacitation-style reasoning expressed in plain English) without memorised idioms.',
          GRA: 'A range of relative clauses, a participle phrase and a comparative structure, all error-free and all serving the meaning.'
        }
      },
      fresh: [
        { prompt: 'Some people think that homework does more harm than good and should be abolished in schools.\n\nTo what extent do you agree or disagree?' },
        { prompt: 'It is often said that the only way to achieve success in life is through hard work, and that talent is of little importance.\n\nTo what extent do you agree or disagree?' }
      ]
    },

    discussion: {
      example2: {
        prompt: 'Some people believe that children should begin learning a foreign language in primary school, while others think foreign languages should only be taught in secondary school.\n\nDiscuss both views and give your own opinion.',
        blueprint: [
          { para: 'Introduction (~40 words)', plan: ['Paraphrase both views.', 'Preview that you will discuss both before giving your opinion.'] },
          { para: 'Body 1 — primary-school view (~70 words)', plan: ['Explain the language-acquisition argument.', 'Add the confidence/exposure-time argument.'] },
          { para: 'Body 2 — secondary-school view + your opinion (~100 words)', plan: ['Explain the curriculum-pressure and cognitive-maturity argument fairly.', 'Pivot clearly to your own opinion with a reason.'] },
          { para: 'Conclusion (~40 words)', plan: ['Acknowledge both have merit.', 'State your final position clearly.'] }
        ],
        paragraphs: [
          { label: 'Introduction', text: 'There is ongoing debate about the best age to introduce foreign-language teaching: some argue it should begin in primary school, while others believe it is better left until secondary school. This essay will examine both positions before explaining why I favour an early start.',
            notes: [ { c: 'TR', t: 'Both views are previewed and the writer’s own opinion is forecast, exactly as "discuss both views and give your own opinion" requires.' }, { c: 'LR', t: 'A natural paraphrase of the two positions in the prompt.' } ] },
          { label: 'Body 1 — the primary-school view', text: 'Those in favour of starting early point out that young children’s brains are especially receptive to new sounds and grammatical patterns, allowing them to acquire pronunciation that older learners often struggle to master. Learning through songs, games and stories also means that young children absorb a language with little of the self-consciousness that often holds teenagers back, and an earlier start simply allows more total years of exposure before examinations begin.',
            notes: [ { c: 'CC', t: 'A clear topic sentence frames this as the first of two views being fairly presented.' }, { c: 'LR', t: '"Receptive to", "acquire pronunciation", "self-consciousness" are precise, topic-specific collocations.' }, { c: 'GRA', t: 'A relative clause ("that older learners often struggle to master") adds detail fluently.' } ] },
          { label: 'Body 2 — the secondary-school view and the writer’s opinion', text: 'Those who prefer to wait until secondary school counter that primary classrooms are already stretched covering literacy and numeracy, and that adding a new subject risks diluting these essential foundations. Older students, they argue, can also learn more efficiently because they are cognitively mature enough to understand grammatical explanations directly, rather than needing everything taught through play, which can make progress faster once formal study begins. I accept that curriculum time is genuinely limited, but on balance I side with an early start: provided that primary language lessons remain playful rather than formally grammar-based, the gains in natural pronunciation and sustained motivation are likely to outweigh the modest loss of curriculum time elsewhere.',
            notes: [ { c: 'TR', t: 'The second view is given a fair, developed hearing before the writer’s own opinion is stated clearly and justified — fulfilling both halves of the task.' }, { c: 'CC', t: '"Counter that" and "I accept that… but on balance" mark the pivot from the second view to the writer’s own position.' }, { c: 'GRA', t: 'A mid-sentence reporting clause ("they argue") and a conditional structure ("provided that…"), both accurate.' } ] },
          { label: 'Conclusion', text: 'In conclusion, both an early and a later start to foreign-language learning have genuine merits, but an early, low-pressure introduction is, in my view, more likely to produce confident, capable language users in the long term, provided that schools resist the temptation to formalise it too soon.',
            notes: [ { c: 'TR', t: 'A balanced restatement that still ends on a clear, unambiguous final position.' } ] }
        ],
        rationale: {
          TR: 'Both views are explained with real reasoning, and the writer’s own opinion is unambiguous and justified.',
          CC: 'A fair hearing for each side, signalled by "Those in favour…" / "Those who prefer…", followed by a clearly marked pivot to the writer’s own view.',
          LR: 'Education-topic collocations ("cognitively mature", "diluting foundations", "sustained motivation") used naturally.',
          GRA: 'A mid-sentence reporting clause, a conditional structure and a range of complex sentences, all accurate.'
        }
      },
      fresh: [
        { prompt: 'Some people think that the government should invest more in public transport rather than building new roads, while others believe building new roads is more important.\n\nDiscuss both views and give your own opinion.' },
        { prompt: 'Some people believe that unpaid community service should be a compulsory part of high school education, while others think students should be free to choose how they spend their free time.\n\nDiscuss both views and give your own opinion.' }
      ]
    },

    'adv-disadv': {
      example2: {
        prompt: 'In some countries, more people are choosing to shop online rather than in physical stores.\n\nDo the advantages of this trend outweigh the disadvantages?',
        blueprint: [
          { para: 'Introduction (~35 words)', plan: ['Paraphrase the trend.', 'State your overall verdict (advantages outweigh disadvantages).'] },
          { para: 'Body 1 — advantages (~80 words)', plan: ['Convenience and price comparison.', 'Wider product range and competitive pricing.'] },
          { para: 'Body 2 — disadvantages, then return to verdict (~100 words)', plan: ['High-street job losses.', 'Inability to inspect goods + packaging waste.', 'Explicitly return to your verdict at the end.'] },
          { para: 'Conclusion (~35 words)', plan: ['Restate the balanced verdict clearly.'] }
        ],
        paragraphs: [
          { label: 'Introduction', text: 'Online shopping has grown enormously in popularity in recent years, with many consumers now preferring it to visiting physical shops in person. Although this shift carries some real costs, I believe its advantages outweigh its disadvantages overall.',
            notes: [ { c: 'TR', t: 'States a clear overall verdict immediately, which this question type specifically requires.' } ] },
          { label: 'Body 1 — advantages', text: 'The clearest benefit of online shopping is convenience: customers can compare prices across multiple retailers within minutes, order from home at any hour, and have goods delivered directly to their door, all without having to travel anywhere. Online retailers also tend to offer a far wider range of products than any single physical store could stock, and increased competition between websites frequently drives prices down, benefiting consumers directly. For people with limited mobility or little free time, these advantages can be particularly significant.',
            notes: [ { c: 'TR', t: 'Develops the strongest advantage with explanation, then adds a second, related benefit rather than a vague list.' }, { c: 'LR', t: '"Compare prices across", "drives prices down" are natural, precise collocations.' }, { c: 'GRA', t: 'Parallel verb phrases ("compare… order… have… delivered") create rhythm and control.' } ] },
          { label: 'Body 2 — disadvantages and the return to the verdict', text: 'Nevertheless, this convenience comes at a cost. Many small, independent shops on local high streets have closed as customers migrate online, eroding the character of town centres and eliminating jobs that cannot easily be replaced. Shoppers also lose the ability to physically inspect items such as clothing or furniture before buying them, which can lead to frustrating returns, and the packaging used for home deliveries generates considerable additional waste that often ends up in landfill. Even so, none of these drawbacks is severe enough to outweigh the combined benefits of lower prices, wider choice and genuine convenience for the vast majority of everyday purchases.',
            notes: [ { c: 'TR', t: 'Gives the disadvantages genuine weight before the writer firmly returns to and justifies the verdict — exactly how a strong adv/disadv essay should close its argument, not just list pros then cons.' }, { c: 'CC', t: '"Nevertheless" and "Even so" mark the shift and the return clearly.' }, { c: 'GRA', t: 'Participle phrases ("eroding…", "eliminating…") and a relative clause ("which can lead to…") used naturally.' } ] },
          { label: 'Conclusion', text: 'In conclusion, while the decline of physical retail and the loss of a hands-on shopping experience are genuine concerns worth taking seriously, the convenience, choice and competitive prices that online shopping offers mean that, on balance, its advantages outweigh its disadvantages for most everyday consumers.',
            notes: [ { c: 'TR', t: 'Directly answers "do the advantages outweigh the disadvantages" with a clear final verdict, as the question specifically asks.' } ] }
        ],
        rationale: {
          TR: 'Directly answers whether advantages outweigh disadvantages, weighing both sides honestly before reaching a clear verdict, rather than simply listing points.',
          CC: '"Nevertheless" and "Even so" structure the argument’s turn and return without overusing linkers.',
          LR: 'Natural collocations throughout ("drives prices down", "eroding the character of", "hands-on shopping experience").',
          GRA: 'Parallel structures, participle phrases and a relative clause, all contributing to meaning rather than showing off.'
        }
      },
      fresh: [
        { prompt: 'Nowadays, many people choose to live in large, multicultural cities rather than smaller towns.\n\nDo the advantages of this outweigh the disadvantages?' },
        { prompt: 'An increasing number of people are relying on GPS navigation apps instead of reading maps.\n\nDo the advantages of this development outweigh the disadvantages?' }
      ]
    },

    'causes-solutions': {
      example2: {
        prompt: 'In many countries, obesity rates among children are rising.\n\nWhat are the causes of this problem, and what solutions can be suggested?',
        blueprint: [
          { para: 'Introduction (~35 words)', plan: ['Paraphrase the problem.', 'Preview: causes, then solutions.'] },
          { para: 'Body 1 — causes (~90 words)', plan: ['Cause 1: availability/marketing of unhealthy food.', 'Cause 2: decline in physical activity.'] },
          { para: 'Body 2 — solutions (~90 words)', plan: ['Match a solution to each cause named above.', 'Cover government, school and community levels.'] },
          { para: 'Conclusion (~35 words)', plan: ['Tie causes and solutions together in one sentence.'] }
        ],
        paragraphs: [
          { label: 'Introduction', text: 'Childhood obesity has become an increasingly common and serious health concern in many countries in recent years. This essay will examine the main causes of this worrying trend before suggesting some practical solutions that could help to reverse it.',
            notes: [ { c: 'TR', t: 'Clearly forecasts the two-part structure the question requires: causes, then solutions.' } ] },
          { label: 'Body 1 — causes', text: 'One major cause is the widespread availability and aggressive marketing of cheap, high-sugar and high-fat foods, which are often more affordable and convenient than healthier alternatives and are frequently advertised directly to children through television and social media. A second significant factor is the decline in children’s physical activity: many now spend hours each day on screens rather than playing outdoors, and fewer children walk or cycle to school than in previous generations, partly due to safety concerns among parents. Together, these two trends mean that many children now consume more calories than they burn on a daily basis.',
            notes: [ { c: 'TR', t: 'Two distinct, well-explained causes rather than a vague list, each extended with a reason.' }, { c: 'LR', t: '"Aggressive marketing", "high-sugar and high-fat foods" are precise, topic-specific collocations.' }, { c: 'GRA', t: 'A non-defining relative clause ("which are often more affordable…") adds detail without a new sentence.' } ] },
          { label: 'Body 2 — solutions', text: 'Several measures could help reverse this trend. Governments could restrict the advertising of unhealthy food to children, as some countries have already begun to do, while schools could be required to guarantee a minimum amount of physical activity every day rather than treating sport as optional. At a community level, redesigning urban areas to include safer cycling routes and pedestrian paths near schools would make active travel a realistic choice for more families, and public health campaigns aimed at parents could raise awareness of the long-term risks involved. Taken together, these measures address both sides of the problem: what children eat and how much they move.',
            notes: [ { c: 'TR', t: 'Solutions are matched directly to the causes named above, at three levels — government, school, community — showing range and organisation.' }, { c: 'GRA', t: 'The modal "could" is used consistently and appropriately for proposals; a passive construction ("could be required") adds variety.' }, { c: 'LR', t: '"Reverse this trend", "active travel", "public health campaigns" are natural, accurate collocations.' } ] },
          { label: 'Conclusion', text: 'In conclusion, rising childhood obesity results primarily from unhealthy diets and inactive lifestyles, but coordinated action by governments, schools and communities could meaningfully reduce the problem over time.',
            notes: [ { c: 'TR', t: 'Ties causes and solutions together in one summarising sentence, confirming both parts of the question were addressed.' } ] }
        ],
        rationale: {
          TR: 'Both parts of the question (causes AND solutions) receive equal, well-developed treatment, with solutions mapped directly onto the causes identified.',
          CC: 'A clear two-part structure signposted in the introduction and followed exactly; "At a community level" and "while" organise the solutions paragraph cleanly.',
          LR: 'Accurate topic vocabulary ("aggressive marketing", "active travel", "public health campaigns") without vague generalities.',
          GRA: 'Consistent, appropriate modal use for recommendations, a passive construction and a non-defining relative clause.'
        }
      },
      fresh: [
        { prompt: 'In many countries, the gap between the rich and the poor continues to widen.\n\nWhat are the causes of this problem, and what measures could be taken to reduce it?' },
        { prompt: 'Plastic pollution in oceans has become a serious global issue.\n\nWhat are the main causes of this problem, and what can be done to solve it?' }
      ]
    },

    'two-part': {
      example2: {
        prompt: 'In many countries, more people are choosing to work freelance rather than in permanent jobs.\n\nWhy is this trend occurring, and do you think this is a positive or negative development?',
        blueprint: [
          { para: 'Introduction (~35 words)', plan: ['Paraphrase the trend.', 'Preview both questions: why, and positive/negative.'] },
          { para: 'Body 1 — why (~70 words)', plan: ['Cause 1: technology/platforms.', 'Cause 2: desire for autonomy.'] },
          { para: 'Body 2 — evaluation (~110 words)', plan: ['Give your verdict with a reason.', 'Acknowledge the real costs.', 'Return to a clear final verdict, with a condition if useful.'] },
          { para: 'Conclusion (~35 words)', plan: ['Synthesise both parts in one sentence.'] }
        ],
        paragraphs: [
          { label: 'Introduction', text: 'An increasing number of workers across many industries are now opting for freelance work rather than permanent employment. This essay will consider why this shift is taking place and then assess whether, overall, it represents a positive or negative development for workers and the wider economy.',
            notes: [ { c: 'TR', t: 'Both questions in the prompt are previewed clearly and in order.' } ] },
          { label: 'Body 1 — why this is happening', text: 'This trend is occurring largely because of technology: online platforms now connect freelancers with clients anywhere in the world within minutes, something that was simply impossible a generation ago. At the same time, many workers have grown dissatisfied with rigid office hours and corporate hierarchies, and freelancing offers a tempting alternative: the freedom to choose one’s own hours, clients and workload.',
            notes: [ { c: 'TR', t: 'One external cause (technology) and one internal, motivational cause (desire for autonomy), giving a genuinely developed answer to "why".' }, { c: 'GRA', t: 'A colon introduces elaboration twice; an infinitive phrase ("to choose…") closes the paragraph fluently.' } ] },
          { label: 'Body 2 — positive or negative', text: 'In my view, this shift is, on balance, a positive development, since it grants individuals a degree of autonomy and flexibility that traditional employment rarely offers, allowing many to better balance work with family life or personal projects. However, this freedom comes with real costs: freelancers typically lack the job security, pension contributions and sick pay that permanent employees take for granted, and their income can fluctuate considerably from month to month, which can make long-term financial planning difficult. On balance, I believe the benefits to personal autonomy outweigh these risks for many workers, provided that governments update labour laws to extend some basic protections to freelance workers too.',
            notes: [ { c: 'TR', t: 'Directly answers the evaluative second question with a clear, nuanced verdict rather than hedging indefinitely, while still acknowledging genuine downsides.' }, { c: 'CC', t: '"However" marks the turn to the costs before "On balance" returns to the final verdict.' }, { c: 'GRA', t: 'A conditional structure ("provided that…") and a relative clause ("that permanent employees take for granted") used accurately.' } ] },
          { label: 'Conclusion', text: 'In conclusion, the rise of freelance work is driven mainly by new technology and a growing desire for greater autonomy, and while it brings real risks around security and income, it represents, on balance, a positive shift for many workers, provided that adequate legal protections are put in place to support them.',
            notes: [ { c: 'TR', t: 'Synthesises both parts of the question into one final sentence, confirming the essay answered the full two-part prompt.' } ] }
        ],
        rationale: {
          TR: 'Both parts of the question (cause + evaluation) are addressed in full, and the evaluative part reaches a clear, justified verdict rather than hedging indefinitely.',
          CC: '"However" and "On balance" structure the turn from benefits to costs and back to a final position clearly.',
          LR: 'Precise phrasing ("job security", "pension contributions", "labour laws") rather than vague synonyms.',
          GRA: 'A colon, an infinitive phrase, a conditional structure and a relative clause, all used accurately and for genuine reasons.'
        }
      },
      fresh: [
        { prompt: 'In many countries, young people are increasingly choosing to delay marriage and starting a family.\n\nWhy is this happening, and is this a positive or negative trend?' },
        { prompt: 'Many museums and historical sites around the world are losing visitors to online, virtual experiences.\n\nWhy is this happening, and what, if anything, should be done about it?' }
      ]
    }
  };

  /* =============================================================== merge onto TASK1 / TASK2 */
  (window.TASK1 || []).forEach(function (t) {
    var x = T1X[t.id]; if (!x) return;
    if (x.example2) t.example2 = x.example2;
    if (x.fresh) t.fresh = x.fresh;
  });
  (window.TASK2 || []).forEach(function (t) {
    var x = T2X[t.id]; if (!x) return;
    if (x.example2) t.example2 = x.example2;
    if (x.fresh) t.fresh = x.fresh;
  });
})();
