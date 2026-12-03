/* Shared guide content: scoring blueprint, rules, vocabulary & grammar bank, errors, banned phrases, quick reference. */
(function () {
  'use strict';

  window.GUIDE = {
    /* ================================================== SCORING BLUEPRINT */
    scoringFacts: [
      'Each task is marked on four criteria of equal weight (25% each). The four scores are averaged to give the task score.',
      'Task 2 carries twice the weight of Task 1 in your Writing band, so Task 2 matters more — but a weak Task 1 still pulls you down.',
      'Task 1 criteria: Task Achievement (TA), Coherence & Cohesion (CC), Lexical Resource (LR), Grammatical Range & Accuracy (GRA). Task 2 replaces TA with Task Response (TR).',
      'The minimum is 150 words (Task 1) and 250 words (Task 2). Writing less is penalised under TA/TR because a short answer almost never covers the task adequately. Writing far more does not earn extra credit and increases error risk.',
      'Examiners judge the whole response against public band descriptors; they do not count "advanced words" or tick off linkers. A natural, accurate, well-organised answer beats a showy one.',
      'Content copied directly from the question is not counted towards your word total and gives no credit for vocabulary.'
    ],
    criteria: [
      {
        key: 'TA', name: 'Task Achievement (Task 1)',
        bands: {
          7: 'Covers the requirements. Presents a clear overview of the main trends, differences or stages. Clearly presents and highlights key features, but some could be more fully extended or illustrated.',
          8: 'Covers all requirements sufficiently. Presents, highlights and illustrates key features clearly and appropriately. Occasional minor omissions or lapses in content.',
          9: 'Fully satisfies all requirements. A fully developed response: key features are skilfully selected, clearly presented and accurately illustrated with data. Nothing irrelevant or inaccurate.'
        },
        moveUp: [
          'Write a separate overview paragraph starting with "Overall," that contains NO numbers and states the 2–3 biggest features.',
          'Select: use roughly 6–12 data points chosen because they prove a feature — highest, lowest, start, end, peak, crossover, outlier.',
          'Compare in every body sentence ("twice as high as", "compared with", "whereas"). Description without comparison stays at Band 6–7.',
          'Accuracy matters: check every number, unit (%, thousands, tonnes) and year against the visual. One wrong figure or wrong unit is a lapse.'
        ]
      },
      {
        key: 'TR', name: 'Task Response (Task 2)',
        bands: {
          7: 'Addresses all parts of the prompt. Presents a clear position throughout. Main ideas are extended and supported, but there may be a tendency to over-generalise or a lack of focus and precision in support.',
          8: 'Sufficiently addresses all parts. Presents a well-developed response with relevant, extended and supported ideas. Occasional omissions or lapses.',
          9: 'Fully addresses all parts of the prompt. Presents a fully developed position in direct answer to the question, with relevant, fully extended and well-supported ideas. Any lapses are extremely rare.'
        },
        moveUp: [
          'Underline every part of the question (e.g. "Why?" AND "positive or negative?") and answer each one explicitly.',
          'State your position in the introduction and keep it identical in the conclusion.',
          'Develop each idea: claim → explanation (why/how) → specific example → link back to the question. Two well-developed ideas beat four undeveloped ones.',
          'Avoid over-generalising ("Everyone knows…", "always", "never"); qualify claims precisely ("in many cases", "particularly for…").'
        ]
      },
      {
        key: 'CC', name: 'Coherence & Cohesion (both tasks)',
        bands: {
          7: 'Logically organises information and ideas with clear progression throughout. Uses a range of cohesive devices appropriately, although there may be some under- or over-use. Paragraphs have a clear central topic (Task 2).',
          8: 'Sequences information and ideas logically. Manages all aspects of cohesion well. Uses paragraphing sufficiently and appropriately.',
          9: 'Cohesion is used so naturally that it attracts no attention. Paragraphing is skilfully managed.'
        },
        moveUp: [
          'Use four paragraphs with one clear purpose each (Task 1: intro, overview, body, body; Task 2: intro, body, body, conclusion).',
          'Create cohesion with referencing ("this trend", "such schemes", "the latter", "its share") rather than stacking "Moreover / Furthermore / In addition".',
          'Every linker must express a real logical relationship. If you can delete it without losing meaning, delete it.',
          'Start body paragraphs with a topic sentence that tells the reader what the paragraph is about.'
        ]
      },
      {
        key: 'LR', name: 'Lexical Resource (both tasks)',
        bands: {
          7: 'Uses a sufficient range of vocabulary to allow some flexibility and precision. Uses less common items with some awareness of style and collocation. May produce occasional errors in word choice, spelling or word formation.',
          8: 'Uses a wide range of vocabulary fluently and flexibly to convey precise meanings. Skilfully uses less common items, with only occasional inaccuracies in word choice and collocation. Rare spelling or word-formation errors.',
          9: 'Uses a wide range of vocabulary with very natural and sophisticated control of lexical features. Rare minor errors occur only as "slips".'
        },
        moveUp: [
          'Precision beats rarity: "plummeted" for a dramatic fall, "edged down" for a tiny one. Choose the word that fits the data or idea exactly.',
          'Learn collocations, not single words: "pose a challenge", "place a burden on", "widen access to", "account for a third of".',
          'Paraphrase the question; never copy whole phrases from it.',
          'Avoid memorised idioms and clichés ("a double-edged sword", "every coin has two sides") — they signal template writing.'
        ]
      },
      {
        key: 'GRA', name: 'Grammatical Range & Accuracy (both tasks)',
        bands: {
          7: 'Uses a variety of complex structures with some flexibility. Produces frequent error-free sentences. Has good control of grammar and punctuation but may make a few errors.',
          8: 'Uses a wide range of structures flexibly. The majority of sentences are error-free. Makes only very occasional errors or inappropriate usages.',
          9: 'Uses a wide range of structures with full flexibility and accuracy. Rare minor errors occur only as "slips".'
        },
        moveUp: [
          'Accuracy first: at Band 8+, the majority of sentences must be completely error-free. Check articles, plurals, subject–verb agreement and tense.',
          'Use complex structures where the meaning needs them: relative clauses, participle clauses, conditionals, concessions, passives, occasional inversion.',
          'Vary sentence length: one short sentence after two long ones adds emphasis and shows control.',
          'Punctuation counts: commas around non-defining clauses, semicolons between closely related independent clauses, no comma splices.'
        ]
      }
    ],
    bandSummary: [
      { band: '7', t1: 'Clear overview; key features covered but not always well selected or fully illustrated; some listing.', t2: 'All parts addressed; clear position; ideas supported but some over-generalisation.', lang: 'Good range with some errors; linkers sometimes mechanical; some less common words used with awareness.' },
      { band: '8', t1: 'All key features well selected and illustrated; logical grouping; occasional minor slip.', t2: 'Well-developed, relevant, extended ideas; occasional lapse in development.', lang: 'Wide, flexible, precise vocabulary; majority of sentences error-free; cohesion well managed.' },
      { band: '9', t1: 'Key features skilfully selected; analytical overview; every figure accurate and compared.', t2: 'Fully developed position answering every part; every idea extended and supported.', lang: 'Natural, sophisticated control; cohesion invisible; only rare slips.' }
    ],

    /* ====================================================== GENERAL RULES */
    rules: [
      {
        title: 'Time management (60 minutes total)',
        points: [
          'Task 1 — 20 minutes: 3 min analysing and grouping (decide the overview first), 14 min writing, 3 min self-editing.',
          'Task 2 — 40 minutes: 5–7 min planning (position + two body ideas + examples), 28–30 min writing, 3–5 min self-editing.',
          'Many high scorers write Task 2 first because it is worth twice as much. Whatever order you choose, decide it in advance and keep to it.',
          'Do not let Task 1 run over: every extra minute there is a minute taken from the higher-weighted Task 2.'
        ]
      },
      {
        title: 'Word-count targets',
        points: [
          'Task 1: aim for 165–190 words. This is enough to cover all key features while leaving time to check accuracy.',
          'Task 2: aim for 270–300 words. This allows two fully developed body paragraphs without rushing.',
          'Under the minimum (150 / 250) = penalty under Task Achievement/Response. Far over the target = more time, more errors, and usually more irrelevant detail.',
          'Know your handwriting: count how many words you write per line in practice, so you can estimate length in the exam without counting every word.'
        ]
      },
      {
        title: 'Why the Task 1 overview is mandatory',
        points: [
          'The band descriptors make a clear overview a requirement for Band 7+ in Task Achievement. Without one, TA is usually limited to Band 5–6, however good your English is.',
          'An overview summarises the main trends, differences or stages — the things a reader should remember after 10 seconds.',
          'Put it in its own paragraph straight after the introduction, start with "Overall," and include NO numbers. Numbers turn a summary into a detail.',
          'Do not write a "conclusion" in Task 1. The overview does that job; a conclusion that repeats details wastes words.'
        ]
      },
      {
        title: 'Avoid memorised filler openings',
        points: [
          'Examiners are trained to recognise memorised language. Memorised phrases are not counted as evidence of your vocabulary, and they make an answer sound generic.',
          'Start with the topic itself: "Remote working has expanded rapidly…" instead of "In today\'s modern world, technology plays a vital role…".',
          'Your first sentence should paraphrase the specific question, not the general theme.',
          'If a sentence could be pasted into any essay, it is filler — delete it.'
        ]
      },
      {
        title: 'Vary sentence structures naturally (without forced "big words")',
        points: [
          'Range means variety of structures used correctly: relative clauses, participle clauses, conditionals, passives, concessions, comparatives.',
          'Use a complex structure only when it expresses your meaning better. "Were this element removed, schools would…" works because it expresses a hypothetical consequence.',
          'Rare words used wrongly lower your LR score. "The figure skyrocketed" for a rise from 10% to 12% is inaccurate; "edged up" is precise and scores higher.',
          'Mix sentence lengths: a short sentence ("The year 2020 marked a turning point.") after long ones adds clarity and emphasis.',
          'Plain words in precise collocations beat obscure vocabulary: "a sharp rise", "widen access", "pose a risk".'
        ]
      },
      {
        title: 'The last 2–3 minutes: the self-edit routine',
        points: [
          'Articles: a/an/the before every singular countable noun ("the number of", "a sharp rise", "the United States").',
          'Plurals and countability: "people", "children", "percentage points", "a number of students" (countable) vs "the amount of money" (uncountable).',
          'Subject–verb agreement: "The number of cars WAS…", "A number of students WERE…", "The proportion of employees WAS…", "data are/is" (both accepted, be consistent).',
          'Tense: Task 1 past data → past simple; future projections → "is expected/projected to"; processes → present simple (passive for man-made); maps to the present → present perfect.',
          'Prepositions with numbers: "rose BY 10%" (the change) vs "rose TO 40%" (the new level); "at 20%"; "from X to Y".',
          'Spelling of words you used often (environment, government, accommodation, which, their).',
          'Task 1: overview present and number-free? Task 2: position clear in intro and conclusion?'
        ]
      }
    ],

    /* ================================================= VOCABULARY & GRAMMAR */
    vocab: [
      {
        id: 'trends', title: 'Trend verbs, nouns and adverbs',
        intro: 'Match the strength of the word to the size of the change. Verb + adverb ("rose sharply") and adjective + noun ("a sharp rise") give you two structures for every trend.',
        groups: [
          { title: 'Upward movement', items: [
            { p: 'rise / increase / grow / climb', ex: 'The number of visitors rose steadily.', note: 'Neutral, use for most rises.' },
            { p: 'surge / soar / rocket', ex: 'Online sales surged in 2020.', note: 'Only for very large, fast rises.' },
            { p: 'edge up / inch up', ex: 'Viewing edged up to 20 hours.', note: 'Small, gradual rise.' },
            { p: 'double / triple / quadruple', ex: 'Enrolment doubled between 2016 and 2019.' },
            { p: 'a sharp/steady/modest increase in', ex: 'There was a modest increase in rail use.' }
          ] },
          { title: 'Downward movement', items: [
            { p: 'fall / decline / decrease / drop', ex: 'Coal use declined throughout the period.' },
            { p: 'plummet / plunge / slump', ex: 'The completion rate plummeted to 51%.', note: 'Dramatic, sudden falls only.' },
            { p: 'dip / edge down / slip', ex: 'Gas slipped slightly to 34%.', note: 'Small falls.' },
            { p: 'halve / fall by half', ex: 'The share spent on food halved.' },
            { p: 'a dramatic/gradual/slight decline in', ex: 'a gradual decline in newspaper sales' }
          ] },
          { title: 'Stability, peaks and fluctuation', items: [
            { p: 'remain stable / remain virtually unchanged', ex: 'Nuclear power remained virtually unchanged.' },
            { p: 'level off / plateau / stabilise at', ex: 'Enrolment levelled off at around 20,000.' },
            { p: 'hover around / hover between', ex: 'Reading hovered between 5 and 6 hours.' },
            { p: 'fluctuate (narrowly/wildly) between', ex: 'Prices fluctuated wildly between $3 and $9.' },
            { p: 'peak at / reach a peak of / hit a high of', ex: 'Gas peaked at 38% in 2010.' },
            { p: 'bottom out at / hit a low of', ex: 'Sales bottomed out at 2 million in 2009.' }
          ] },
          { title: 'Adverbs by strength', items: [
            { p: 'dramatically, sharply, steeply, significantly, substantially', ex: 'rose sharply', note: 'Large change.' },
            { p: 'steadily, gradually, consistently', ex: 'fell steadily', note: 'Regular change over time.' },
            { p: 'moderately, modestly', ex: 'grew modestly', note: 'Medium change.' },
            { p: 'slightly, marginally, fractionally', ex: 'dipped marginally', note: 'Very small change.' }
          ] }
        ]
      },
      {
        id: 'approx', title: 'Approximation, proportion and quantity',
        intro: 'Interpreting numbers ("almost a third") shows understanding; repeating them ("32%") only shows reading. Use both: the interpretation, then the figure in brackets.',
        groups: [
          { title: 'Approximation', items: [
            { p: 'just over / just under', ex: 'just over a third (34%)' },
            { p: 'approximately / roughly / around / about', ex: 'roughly 20,000 students' },
            { p: 'almost / nearly', ex: 'almost tripled (13% → 37%)' },
            { p: 'in the region of', ex: 'costs in the region of $2 million' },
            { p: 'well over / well below', ex: 'well over half of respondents' }
          ] },
          { title: 'Fractions and proportions', items: [
            { p: 'a quarter / a third / half / two-thirds / three-quarters', ex: 'Food absorbed almost a third of income.' },
            { p: 'the (vast) majority / a small minority', ex: 'The vast majority (89%) owned a phone.' },
            { p: 'one in five / one in ten', ex: 'One in five adults read daily.' },
            { p: 'accounted for / made up / constituted / represented', ex: 'Coal accounted for 55% of generation.' },
            { p: 'X percentage points (not "percent") for differences between percentages', ex: 'The rate fell by 15 percentage points (66% → 51%).' }
          ] },
          { title: 'Multiples and comparisons of size', items: [
            { p: 'twice / three times as many/much as', ex: 'Men were twice as likely as women to…' },
            { p: 'a twofold / threefold / eightfold increase', ex: 'an eightfold increase in internet use' },
            { p: 'X times higher than / the figure for', ex: 'six times the figure for internet use' },
            { p: 'the number of (countable) / the amount of (uncountable)', ex: 'the number of cars / the amount of energy' },
            { p: 'the proportion / share / percentage of', ex: 'the share of electricity from coal' }
          ] }
        ]
      },
      {
        id: 'compare', title: 'Comparison and contrast connectors',
        intro: 'Task 1 asks you to "make comparisons where relevant". These structures let you compare inside a sentence instead of listing numbers.',
        groups: [
          { title: 'Contrast within a sentence', items: [
            { p: 'whereas / while', ex: 'Coal fell, whereas renewables surged.' },
            { p: 'compared with / in comparison with', ex: '62% of men, compared with 48% of women' },
            { p: 'X versus Y', ex: 'at 40% versus 38%' },
            { p: 'despite / in spite of + noun/-ing', ex: 'despite a fairly typical 38-hour week' },
            { p: 'although / even though + clause', ex: 'although the eastern half remains intact' }
          ] },
          { title: 'Contrast between sentences', items: [
            { p: 'By contrast, / In contrast,', ex: 'By contrast, nuclear power remained stable.' },
            { p: 'However, (also mid-sentence: ", however,")', ex: 'In the oldest group, however, …' },
            { p: 'X followed the opposite trajectory/pattern.', ex: 'Internet use followed the opposite trajectory.' },
            { p: 'Conversely,', ex: 'Conversely, clothing fell sharply.' }
          ] },
          { title: 'Similarity and ranking', items: [
            { p: 'similarly / likewise / a similar pattern', ex: 'Japan followed a similar pattern.' },
            { p: 'the highest / the lowest / the second-largest', ex: 'Leisure became the second-largest outlay.' },
            { p: 'exceeded / outnumbered / overtook / lagged behind', ex: 'Women slightly outnumbered men.' },
            { p: 'respectively', ex: '31 and 34 hours respectively' },
            { p: 'the former / the latter', ex: 'The former rose, while the latter fell.' }
          ] }
        ]
      },
      {
        id: 'process-map', title: 'Process and map language',
        intro: 'Processes use sequencing and the present simple (passive for man-made); maps use location language and the present perfect passive for change up to now.',
        groups: [
          { title: 'Sequencing (processes)', items: [
            { p: 'First, / To begin with, / The process begins when…', ex: 'The cycle begins when the queen lays an egg.' },
            { p: 'Next, / Following this, / Subsequently, / At this point,', ex: 'Following this, the oil is filtered.' },
            { p: 'Once + past participle / After being + past participle', ex: 'Once mixed, the paste is fed into a centrifuge.' },
            { p: 'before / after which / during this stage', ex: '…, after which they are taken to a mill.' },
            { p: 'Finally, / In the final stage, / …so the cycle begins again.', ex: 'Finally, it is poured into bottles.' }
          ] },
          { title: 'Process verbs (passive)', items: [
            { p: 'is fed into / is conveyed to / is transported to', ex: 'The paste is fed into a centrifuge.' },
            { p: 'is heated to / is cooled / is dried', ex: 'The mixture is heated to 200°C.' },
            { p: 'is crushed / ground / mixed / filtered / separated from', ex: 'The oil is separated from the water.' },
            { p: 'is packaged / bottled / distributed to', ex: 'The bottles are distributed to shops.' },
            { p: 'produces / yields a by-product', ex: 'The process yields a useful by-product.' }
          ] },
          { title: 'Location (maps)', items: [
            { p: 'in the north-west / in the south-eastern corner', ex: 'in the north-west of the village' },
            { p: 'to the north of / immediately to the east of', ex: 'a school immediately to the east of the estate' },
            { p: 'adjacent to / next to / alongside / opposite', ex: 'a café alongside the marina' },
            { p: 'along the shoreline / on the outskirts / in the centre', ex: 'A footpath runs along the shoreline.' },
            { p: 'branches off / runs parallel to / leads to', ex: 'A new road branches off the main road.' }
          ] },
          { title: 'Change verbs (maps)', items: [
            { p: 'has been replaced by / has given way to', ex: 'The farmland has been replaced by housing.' },
            { p: 'has been demolished / cleared / removed', ex: 'Part of the forest has been cleared.' },
            { p: 'has been converted into / redeveloped as', ex: 'The harbour has been converted into a marina.' },
            { p: 'has been constructed / built / added / erected', ex: 'A car park has been built.' },
            { p: 'has been extended / expanded / enlarged / relocated', ex: 'The school has been extended to the west.' },
            { p: 'remains intact / has been preserved / is unchanged', ex: 'The beach remains unchanged.' }
          ] }
        ]
      },
      {
        id: 'themes', title: 'Academic collocations by IELTS theme',
        intro: 'Task 2 rewards precise topic vocabulary. Learn these as complete phrases and practise them in your own sentences.',
        groups: [
          { title: 'Technology & AI', items: [
            { p: 'automate routine tasks', ex: 'AI is likely to automate routine administrative tasks.' },
            { p: 'raise ethical concerns', ex: 'Facial recognition raises ethical concerns about privacy.' },
            { p: 'algorithmic bias', ex: 'Algorithmic bias may inadvertently disadvantage minorities.' },
            { p: 'bridge the digital divide', ex: 'Free broadband could bridge the digital divide.' },
            { p: 'be held accountable for', ex: 'Who should be held accountable for a machine\'s errors?' },
            { p: 'displace workers / job displacement', ex: 'Automation may displace low-skilled workers.' }
          ] },
          { title: 'Environment & energy', items: [
            { p: 'curb carbon emissions', ex: 'Carbon taxes help curb emissions.' },
            { p: 'transition to renewable energy', ex: 'The transition to renewable energy requires investment.' },
            { p: 'reliance on fossil fuels', ex: 'Reducing reliance on fossil fuels is urgent.' },
            { p: 'mitigate the effects of climate change', ex: 'Coastal defences mitigate the effects of rising seas.' },
            { p: 'impose a levy / tax on', ex: 'Governments could impose a levy on plastic packaging.' },
            { p: 'sustainable consumption', ex: 'Education encourages more sustainable consumption.' }
          ] },
          { title: 'Education', items: [
            { p: 'widen access to higher education', ex: 'Scholarships widen access to higher education.' },
            { p: 'foster critical thinking', ex: 'Debate fosters critical thinking.' },
            { p: 'rote learning / memorisation', ex: 'Rote learning rarely develops creativity.' },
            { p: 'acquire practical skills', ex: 'Apprenticeships allow students to acquire practical skills.' },
            { p: 'tailor teaching to individual needs', ex: 'Small classes let teachers tailor teaching to individual needs.' },
            { p: 'lifelong learning', ex: 'Rapid change makes lifelong learning essential.' }
          ] },
          { title: 'Health', items: [
            { p: 'sedentary lifestyle', ex: 'Desk jobs encourage a sedentary lifestyle.' },
            { p: 'preventive healthcare', ex: 'Preventive healthcare reduces long-term costs.' },
            { p: 'place a strain/burden on health services', ex: 'Obesity places a strain on health services.' },
            { p: 'life expectancy has risen', ex: 'Life expectancy has risen steadily.' },
            { p: 'promote healthy eating habits', ex: 'Schools can promote healthy eating habits.' },
            { p: 'mental well-being', ex: 'Long hours can damage mental well-being.' }
          ] },
          { title: 'Work & economy', items: [
            { p: 'boost productivity', ex: 'Flexible hours can boost productivity.' },
            { p: 'job security / precarious employment', ex: 'The gig economy offers little job security.' },
            { p: 'strike a work–life balance', ex: 'Remote work helps parents strike a work–life balance.' },
            { p: 'stimulate economic growth', ex: 'Infrastructure spending can stimulate growth.' },
            { p: 'widen income inequality', ex: 'Automation risks widening income inequality.' },
            { p: 'a skilled workforce', ex: 'Investors seek a skilled workforce.' }
          ] },
          { title: 'Urbanisation & transport', items: [
            { p: 'ease/alleviate traffic congestion', ex: 'Bus lanes help alleviate congestion.' },
            { p: 'urban sprawl', ex: 'Urban sprawl increases commuting distances.' },
            { p: 'affordable housing', ex: 'Cities face a shortage of affordable housing.' },
            { p: 'integrated public transport network', ex: 'An integrated network reduces car use.' },
            { p: 'congestion charge', ex: 'A congestion charge discourages driving at peak times.' },
            { p: 'mixed-use development', ex: 'Mixed-use developments shorten journeys.' }
          ] }
        ]
      },
      {
        id: 'hedging', title: 'Hedging (cautious, academic claims)',
        intro: 'Hedging makes claims precise and defensible. Use it where a claim is genuinely uncertain — not in every sentence (over-hedging makes an argument sound weak).',
        groups: [
          { title: 'Hedging phrases', items: [
            { p: 'is likely to / is unlikely to', ex: 'AI is likely to transform how pupils learn.' },
            { p: 'tends to / there is a tendency for', ex: 'Video calls tend to be narrowly focused.' },
            { p: 'may / might / could (inadvertently)', ex: 'Such policies may inadvertently harm small businesses.' },
            { p: 'arguably', ex: 'This is arguably the most effective solution.' },
            { p: 'to some extent / to a large extent', ex: 'I agree to a large extent.' },
            { p: 'in many cases / in some cases', ex: 'In some cases, this leads to isolation.' },
            { p: 'appears to / seems to', ex: 'The policy appears to have reduced traffic.' },
            { p: 'there is evidence that / it is widely accepted that', ex: 'There is evidence that exercise improves memory.' }
          ] },
          { title: 'Boosters (when you are certain)', items: [
            { p: 'undoubtedly / clearly', ex: 'AI will undoubtedly take over routine tasks.' },
            { p: 'crucially', ex: 'Crucially, most drawbacks can be mitigated.' },
            { p: 'I am convinced that', ex: 'I am convinced that free tuition is fairer.' }
          ] }
        ]
      },
      {
        id: 'grammar', title: 'Complex grammar patterns (with models)',
        intro: 'Use each pattern where it fits the meaning. One or two well-placed advanced structures per paragraph is plenty.',
        groups: [
          { title: 'Inversion (formal emphasis)', items: [
            { p: 'Not only … but also …', ex: 'Not only does remote work save time, but it also reduces emissions.' },
            { p: 'Rarely / Seldom + auxiliary + subject', ex: 'Rarely do such schemes succeed without public support.' },
            { p: 'Were + subject + to-infinitive / past participle (= if)', ex: 'Were this human element removed, schools would suffer.' },
            { p: 'Should + subject + verb (= if)', ex: 'Should fees be abolished, demand would rise.' },
            { p: 'Only by/when … + auxiliary + subject', ex: 'Only by investing in transit can cities reduce congestion.' },
            { p: 'Equally important is/are …', ex: 'Equally important are improvements in sanitation.' }
          ] },
          { title: 'Conditionals', items: [
            { p: 'Second conditional (hypothetical)', ex: 'If tuition were free, more students would apply.' },
            { p: 'Third conditional (past hypothetical)', ex: 'Had the city invested earlier, congestion would have been avoided.' },
            { p: 'Mixed conditional', ex: 'If governments had acted sooner, emissions would be lower today.' },
            { p: 'provided that / as long as / unless', ex: 'Remote work is positive, provided that it is managed sensibly.' }
          ] },
          { title: 'Relative clauses', items: [
            { p: 'Non-defining (with commas)', ex: 'Internet use, which stood at 3 hours, rose eightfold.' },
            { p: 'Prepositional relative (in which, inside which)', ex: 'neighbourhoods in which homes and offices are close together' },
            { p: 'whose', ex: 'a student whose parents work in low-paid jobs' },
            { p: 'Quantifier + of whom/which', ex: 'taxpayers, many of whom never attended university' },
            { p: 'Sentence relative (which refers to the whole clause)', ex: 'They work longer hours, which can lead to isolation.' }
          ] },
          { title: 'Participle clauses', items: [
            { p: 'Present participle (result/simultaneous action)', ex: 'It climbed steeply, overtaking television after 2012.' },
            { p: 'Past participle (passive meaning)', ex: 'Doctors trained at public expense provide essential services.' },
            { p: 'Perfect participle (earlier action)', ex: 'Having peaked in 2008, viewing declined steadily.' },
            { p: 'Reduced time clause', ex: 'Once mixed, the paste is fed into a centrifuge.' },
            { p: 'Absolute construction', ex: 'Clothing fell, its share dropping from 12% to 5%.' }
          ] },
          { title: 'Concession and contrast', items: [
            { p: 'Although / Even though + clause', ex: 'Although AI is powerful, it cannot replace empathy.' },
            { p: 'Despite / In spite of + noun / -ing', ex: 'Despite rising costs, enrolment grew.' },
            { p: 'While + clause (contrast)', ex: 'While some benefit, many others lose out.' },
            { p: 'Admittedly, … However, …', ex: 'Admittedly, fees encourage commitment. However, …' },
            { p: 'Much as + clause (formal)', ex: 'Much as I value tradition, change is necessary.' }
          ] },
          { title: 'Other high-value structures', items: [
            { p: 'Cleft sentence (What … is …)', ex: 'What matters most is the quality of teaching.' },
            { p: 'It-cleft (It is … that …)', ex: 'It is the cost of housing that drives sprawl.' },
            { p: 'Nominalisation', ex: '"Prices rose" → "The rise in prices…"' },
            { p: 'Passive with reporting verb', ex: 'It is widely believed that… / X is thought to…' },
            { p: 'have no choice but to', ex: 'Residents have no choice but to drive.' }
          ] }
        ]
      }
    ],

    /* ===================================================== COMMON ERRORS */
    errors: [
      {
        title: 'Memorised / generic opening sentences',
        why: 'Examiners recognise template openings. They contribute nothing to Task Response, are not credited as your own vocabulary, and signal that the writer may not be engaging with the specific question.',
        before: 'In today\'s modern world, technology is a double-edged sword which has both advantages and disadvantages. This essay will discuss both sides of this controversial issue.',
        after: 'The proportion of employees who work remotely, at least for part of the week, has risen sharply in recent years.',
        fix: 'Begin with a paraphrase of the specific question. Your first sentence should only make sense for THIS essay.'
      },
      {
        title: 'Copying the question wording instead of paraphrasing',
        why: 'Copied phrases are not counted towards your word total and show no lexical range. A Task 1 introduction copied from the prompt is a missed opportunity for LR.',
        before: 'The line graph below shows the average number of hours per week that adults in the UK spent on three leisure activities between 2000 and 2020.',
        after: 'The line graph compares the average weekly time that adults in the UK devoted to three leisure pursuits over the two decades from 2000 to 2020.',
        fix: 'Change at least three elements: the verb (shows → compares), key nouns (activities → pursuits), and grammar/time phrase (between → over the two decades from).'
      },
      {
        title: 'Numbers in the Task 1 overview',
        why: 'An overview is a summary of the main features. Specific figures are details, so an overview full of numbers is not recognised as a clear overview — limiting Task Achievement.',
        before: 'Overall, coal fell from 55% to 9%, while renewables rose from 10% to 37%.',
        after: 'Overall, the country\'s energy mix shifted decisively away from coal, while renewables expanded rapidly to become the leading source.',
        fix: 'Describe direction, ranking and change in words only (rose, fell, the largest, overtook). Save every number for the body.'
      },
      {
        title: 'Listing every data point instead of grouping and selecting',
        why: 'Band 9 requires key features to be "skilfully selected". Listing every value shows reading, not analysis, and pushes word count far over the target.',
        before: 'In 2016 enrolment was 4,000. In 2017 it was 5,000. In 2018 it was 6,000. In 2019 it was 8,000. In 2020 it was 19,000.',
        after: 'Between 2016 and 2019, enrolment doubled from 4,000 to 8,000, before more than doubling again in a single year to 19,000 in 2020.',
        fix: 'Use start/end points, peaks, ranges ("ranged from…to…"), totals and multiples ("doubled") to cover many values in one sentence.'
      },
      {
        title: 'Tense inconsistency in process diagrams (and maps)',
        why: 'Processes describe general truths, so they need the present simple throughout. Switching tenses reduces GRA and confuses the sequence.',
        before: 'First the olives were picked by machines and then they will be washed. After that the oil is separating from the water.',
        after: 'First, the olives are shaken from the trees by mechanical shakers. They are then washed, and the oil is later separated from the water in a centrifuge.',
        fix: 'Man-made process → present simple passive. Natural cycle → present simple (mostly active). Map up to today → present perfect passive; map in the past → past simple.'
      },
      {
        title: 'Mechanical overuse of linking words',
        why: 'The descriptors penalise "over-use" of cohesive devices. Starting every sentence with a linker makes writing sound robotic; Band 9 cohesion "attracts no attention".',
        before: 'Firstly, remote work saves time. Moreover, it saves money. Furthermore, it reduces stress. In addition, it helps parents. Moreover, it is good for the environment.',
        after: 'For employees, eliminating the daily commute saves time and money and reduces stress, while flexible schedules make it easier to combine a career with caring responsibilities. At a societal level, fewer commuters mean less congestion.',
        fix: 'Combine related points into one sentence, organise by idea (employees → employers → society) and use referencing words (this, such, these problems).'
      },
      {
        title: 'Over-hedging (or no hedging at all)',
        why: 'Too much hedging makes a position unclear; none at all leads to over-generalisation (a Band 7 limitation in Task Response).',
        before: 'It might possibly be argued that perhaps AI could maybe replace some teachers in some cases.  /  AI will always be better than teachers at everything.',
        after: 'AI is likely to take over many routine instructional tasks, but it cannot replace the social and emotional role of a teacher.',
        fix: 'One hedge per claim at most. Hedge predictions and generalisations; state your position and your evidence confidently.'
      },
      {
        title: 'One-sided "discussion" essays / missing opinion',
        why: '"Discuss both views and give your own opinion" has three parts. Missing your opinion, or discussing only one view, means not all parts are addressed — capping Task Response.',
        before: 'Some people think university should be free. … Other people think students should pay. … In conclusion, both views have advantages and disadvantages.',
        after: 'In conclusion, although the argument that graduates should pay for their own advantage has some merit, I am convinced that free tuition is the fairer and more productive approach.',
        fix: 'State your opinion in the introduction, signal it in the relevant body paragraph ("More importantly, in my view…"), and restate it in the conclusion.'
      },
      {
        title: 'Under-length or over-length responses',
        why: 'Under 150/250 words is penalised in TA/TR. Far over the target (e.g. 260 words for Task 1, 400 for Task 2) usually means irrelevant detail, more errors and less time to check.',
        before: 'A 140-word Task 1 with no overview, or a 410-word Task 2 with four undeveloped body paragraphs.',
        after: 'A 175-word Task 1 (4 paragraphs, clear overview) and a 285-word Task 2 (2 fully developed body paragraphs).',
        fix: 'Plan to the targets: Task 1 165–190, Task 2 270–300. Use the practice workspace to learn how this looks on your page.'
      },
      {
        title: 'Unnatural "big words" and wrong collocations',
        why: 'Rare words used imprecisely are errors in Lexical Resource. Precision is valued over rarity.',
        before: 'The percentage of renewables skyrocketed tremendously from 10% to 13%, and coal underwent a humongous diminishment.',
        after: 'Renewables rose only modestly from 10% to 13%, while coal fell steeply.',
        fix: 'Match intensity to the data. Use standard academic collocations (rise modestly, fall steeply, a sharp increase).'
      },
      {
        title: 'Task 1 grammar slips with numbers',
        why: 'Small, repeated errors with data language lower GRA and can cause misreporting (a TA problem).',
        before: 'The number of student increased 15% to 19,000. The amount of people who was using internet rised.',
        after: 'The number of students increased by 11,000 to 19,000. The number of people who were using the internet rose.',
        fix: '"number of + plural countable", "amount of + uncountable", "rose/risen" (not "rised"), "by" for the change and "to" for the new level.'
      },
      {
        title: 'Conclusions that introduce new ideas (Task 2) / Task 1 "conclusions"',
        why: 'A Task 2 conclusion with a new argument is undeveloped content. A Task 1 conclusion repeats the overview and wastes words.',
        before: 'In conclusion, remote work is good. Also, the government should give tax cuts to companies that build offices.',
        after: 'In conclusion, while working from home can weaken teamwork, these risks are largely manageable, making it, on balance, a positive development.',
        fix: 'Task 2: restate your position and summarise main reasons only. Task 1: no conclusion — the overview is your summary.'
      }
    ],

    banned: [
      { phrase: 'In today\'s modern world / In this day and age', why: 'Memorised and redundant ("today" and "modern" mean the same).', alt: 'Start with the topic: "Remote working has expanded rapidly over the past decade."' },
      { phrase: 'It is a double-edged sword', why: 'Overused idiom; says nothing specific.', alt: '"This trend brings clear benefits but also poses genuine risks."' },
      { phrase: 'Every coin has two sides', why: 'Cliché; sounds memorised.', alt: '"There are persuasive arguments on both sides."' },
      { phrase: 'Nowadays, … is a hot/controversial topic', why: 'Generic; "hot topic" is informal.', alt: '"Whether X or Y is a contentious question."' },
      { phrase: 'This essay will discuss…', why: 'Announces instead of answering.', alt: 'State your position directly: "I largely disagree, because…"' },
      { phrase: 'From my point of view / As far as I am concerned (repeated)', why: 'Fine once; repeated, it is template language.', alt: '"I believe…", "In my view…", or simply state the argument.' },
      { phrase: 'Last but not least', why: 'Informal cliché.', alt: '"Finally," / "A further consideration is…"' },
      { phrase: 'In a nutshell / To sum up all the above-mentioned points', why: 'Informal or wordy.', alt: '"In conclusion,"' },
      { phrase: 'plays a vital/pivotal/crucial role (in every paragraph)', why: 'Overused and vague.', alt: 'Use a precise verb: "underpins", "directly affects", "is essential for".' },
      { phrase: 'a lot of / lots of / huge amount', why: 'Informal for academic writing.', alt: '"a large number of", "a considerable amount of", "substantial".' },
      { phrase: 'With the advent of technology', why: 'Generic opener used in thousands of essays.', alt: 'Name the technology: "Since the spread of smartphones…"' },
      { phrase: 'Pros and cons', why: 'Informal.', alt: '"Advantages and drawbacks", "benefits and risks".' },
      { phrase: 'Since time immemorial / From the dawn of civilisation', why: 'Inaccurate exaggeration.', alt: 'Give a real timeframe: "Over the past century,"' },
      { phrase: 'kids / stuff / things / guys', why: 'Informal register.', alt: '"children", "possessions/items", "factors/aspects", "people".' },
      { phrase: 'The given graph / The graph shows that…', why: 'Unnatural ("given") or copied.', alt: '"The line graph compares/illustrates…"' },
      { phrase: 'Moreover, … Furthermore, … In addition, … (in a chain)', why: 'Mechanical over-use of linkers.', alt: 'Combine ideas; use referencing ("This", "Such measures").' },
      { phrase: 'It can be clearly seen that…', why: 'Filler; adds no information.', alt: 'State the feature directly: "Coal fell steeply."' },
      { phrase: 'To conclude, it is my firm belief that…', why: 'Template phrase.', alt: '"In conclusion, I believe…" / restate the position in new words.' }
    ],

    /* ============================================ PRACTICE SELF-CHECK RUBRIC */
    rubric: {
    t1: [
      { title: 'Overview check', items: ['My overview is a separate paragraph beginning "Overall," (or similar).', 'The overview contains no numbers.', 'It states the 2–3 most important features (main trends, biggest differences, stages or changes).'] },
      { title: 'Prompt coverage check', items: ['The introduction paraphrases the prompt (no long copied phrases).', 'All key features are covered: highest/lowest, biggest changes, start/end points, outliers.', 'Every figure, unit and year is accurate.', 'I compared data (twice as, whereas, compared with) instead of listing numbers.'] },
      { title: 'Cohesion check', items: ['Four paragraphs: introduction, overview, body 1, body 2.', 'Body paragraphs are grouped logically (by trend, category, area or phase).', 'Linkers are varied, purposeful and not at the start of every sentence.', 'No conclusion paragraph and no personal opinion or invented causes.'] },
      { title: 'Vocabulary & grammar check', items: ['Tense fits the visual (past data / present process / present perfect for maps).', 'Articles, plurals and subject–verb agreement checked.', 'Prepositions with numbers checked (by / to / at / from…to).', 'Trend and comparison vocabulary is varied and precise (no verb repeated 3+ times).'] }
    ],
    t2: [
      { title: 'Position / thesis check', items: ['My introduction paraphrases the question and states a clear position or answer.', 'My conclusion repeats the same position in different words.', 'No memorised opening (e.g. "In today\'s modern world").'] },
      { title: 'Prompt coverage check', items: ['I answered every part of the question (both views + opinion / both questions / which outweighs).', 'Each body paragraph develops one main idea: claim → explanation → example → link.', 'Examples are specific and relevant, not vague generalisations.', 'No new ideas in the conclusion.'] },
      { title: 'Cohesion check', items: ['Four paragraphs with a clear topic sentence in each body paragraph.', 'Ideas progress logically; linkers express real relationships (not a chain of "Moreover").', 'I used referencing (this, such, these measures) to avoid repetition.'] },
      { title: 'Vocabulary & grammar check', items: ['Topic-specific collocations used accurately; no forced "big words".', 'A range of structures (relative, conditional, participle, concession) used naturally.', 'Articles, plurals, agreement, tense and punctuation checked.', 'Word count is in the target range (270–300).'] }
    ]
  },

    /* =================================================== QUICK REFERENCE */
    quickref: {
      targets: [
        { label: 'Task 1', value: '20 min · 165–190 words · 4 paragraphs' },
        { label: 'Task 2', value: '40 min · 270–300 words · 4 paragraphs' },
        { label: 'Weighting', value: 'Task 2 = 2 × Task 1' },
        { label: 'Self-edit', value: 'Last 2–3 min of each task' }
      ],
      t1Structure: [
        'P1 Introduction — paraphrase the prompt (1 sentence).',
        'P2 Overview — "Overall, …" 2–3 main features, NO numbers.',
        'P3 Body 1 — first group of features + data + comparisons.',
        'P4 Body 2 — second group + data + comparisons (outliers here).',
        'No conclusion. No opinion. No causes that the visual does not show.'
      ],
      t1ByType: [
        'Line / dynamic bar: group by trend shape; peaks, crossovers, start/end.',
        'Static bar / table: group by ranking & profiles; highest, lowest, outlier.',
        'Pie: compare the same category across charts; swaps at the top.',
        'Mixed: synthesise — discuss both visuals in the same paragraph.',
        'Process: present simple (passive for man-made); stages → phases.',
        'Map: present perfect passive; organise by area; mention unchanged features.'
      ],
      t2Structure: [
        'P1 Introduction — paraphrase + clear answer/position (2 sentences).',
        'P2 Body 1 — topic sentence → explanation → example → link.',
        'P3 Body 2 — topic sentence → explanation → example → link (strongest point).',
        'P4 Conclusion — restate position + main reasons, no new ideas.',
        'Opinion: position throughout · Discussion: both views + YOUR opinion · Adv/Dis: say which outweighs · Problem/Solution: match solutions to causes · Two-part: answer every question.'
      ],
      selfEdit: [
        'Articles: a/an/the in front of singular countable nouns.',
        'Plurals: students, countries, percentage points; people (not peoples).',
        'Agreement: "The number of … was" / "A number of … were".',
        'Tense: past data = past simple; process = present; map to now = present perfect.',
        'Prepositions: rose BY (change) / TO (level) / AT (point) / FROM … TO.',
        'Task 1: overview present and number-free? Units correct?',
        'Task 2: every part of the question answered? Position identical in intro and conclusion?',
        'Delete any memorised filler sentence.'
      ],
      topCollocations: [
        'accounted for almost a third of',
        'followed the opposite trajectory',
        'peaked at … before slipping slightly to',
        'remained virtually unchanged',
        'a clear outlier / a notable anomaly',
        'an eightfold increase / almost tripled',
        'by X percentage points',
        'has been converted into / cleared to make way for',
        'Once mixed, … is fed into …',
        'places a heavy burden on',
        'widen access to',
        'can be mitigated through',
        'stems chiefly from',
        'on the basis of ability rather than wealth',
        'is likely to reshape rather than eliminate'
      ]
    }
  };
})();
