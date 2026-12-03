/* Task 2 content: prompts, planning blueprints, Band 9 model essays with analytical commentary. */
(function () {
  'use strict';

  window.TASK2 = [
    /* ------------------------------------------------------------- OPINION */
    {
      id: 'opinion',
      nav: 'Opinion (Agree/Disagree)',
      title: 'Opinion Essay — "To what extent do you agree or disagree?"',
      prompt: 'Some people believe that artificial intelligence will soon make classroom teachers unnecessary.\n\nTo what extent do you agree or disagree?',
      howToRecognise: 'The question asks for YOUR position on one statement: "To what extent do you agree or disagree?", "Do you agree or disagree?", "Is this a positive or negative development?" (when asked alone).',
      whatExaminerWants: [
        'A clear position stated in the introduction and maintained consistently to the conclusion. "To what extent" invites a nuanced position (e.g. "largely disagree"), but it must still be unmistakable.',
        'Every body paragraph supports or qualifies that position. A concession paragraph is fine, as long as it is clearly framed as a concession ("Admittedly…") and then answered.',
        'Ideas extended with explanation and specific examples, not just listed.'
      ],
      blueprint: [
        { para: 'Introduction (2 sentences, ~45 words)', plan: ['Sentence 1: paraphrase the statement in your own words (AI → teachers obsolete).', 'Sentence 2: your position + a short reason: "largely disagree, because the key functions of teaching are social and emotional".'] },
        { para: 'Body 1 — concession (~70 words)', plan: ['Topic sentence: admit what is true in the other view (AI outperforms teachers in some tasks).', 'Explain: instant diagnosis, unlimited practice, 24-hour feedback.', 'Example: drilling subjects (arithmetic, vocabulary).', 'Link back: "it would be naive to dismiss its potential" — shows balance without changing your position.'] },
        { para: 'Body 2 — main argument (~110 words)', plan: ['Topic sentence: conveying information is only one part of education.', 'Explain: motivation, pastoral care, modelling social skills.', 'Contrast: "A machine may mark an essay, but it cannot…".', 'Extend: moral accountability; consequence if the human element were removed (inversion: "were this element removed…").'] },
        { para: 'Conclusion (2 sentences, ~45 words)', plan: ['Restate position in new words ("reshape rather than eliminate").', 'Final forward-looking thought: AI + skilled teachers. No new arguments.'] }
      ],
      paragraphs: [
        { label: 'Introduction', text: 'Advances in artificial intelligence have led some to predict that human teachers will shortly become obsolete. Although AI is likely to transform the way pupils learn, I largely disagree with this view, as the most important functions of a teacher are social and emotional rather than purely informational.',
          notes: [
            { c: 'TR', t: 'The position ("I largely disagree") appears in the second sentence and is qualified precisely, which suits a "to what extent" question.' },
            { c: 'LR', t: 'The prompt is paraphrased, not copied: "make classroom teachers unnecessary" → "human teachers will shortly become obsolete".' },
            { c: 'GRA', t: 'A concessive clause ("Although AI is likely to…") followed by a main clause with a reason ("as…") — complex but natural. "Is likely to" is appropriate hedging.' }
          ] },
        { label: 'Body 1 — concession', text: 'Admittedly, AI tools already outperform teachers in certain respects. An adaptive learning platform can diagnose each student\'s weaknesses instantly, generate unlimited practice exercises and provide feedback at any hour, something no single teacher responsible for thirty children could realistically achieve. In subjects that rely heavily on repetition, such as arithmetic or vocabulary acquisition, such systems may well deliver faster progress than conventional lessons, and it would be naive to dismiss their potential.',
          notes: [
            { c: 'TR', t: 'Acknowledging the strongest opposing point makes the argument more convincing — but it is clearly labelled as a concession, so the position never wavers.' },
            { c: 'CC', t: '"Admittedly" signals a concession. "Such systems" refers back to "an adaptive learning platform" — referencing creates cohesion without repeating nouns.' },
            { c: 'LR', t: 'Precise collocations: "diagnose weaknesses", "adaptive learning platform", "vocabulary acquisition", "deliver faster progress".' }
          ] },
        { label: 'Body 2 — main argument', text: 'However, conveying information is only one part of education. Teachers motivate reluctant learners, notice when a child is anxious or being bullied, and model the cooperation and empathy that pupils need in adult life. A machine may be able to mark an essay, but it cannot inspire a disengaged teenager to care about history, nor can it be held morally accountable for the welfare of the children in its charge. Moreover, younger pupils in particular learn self-discipline through relationships with adults they respect; were this human element removed, schools would risk producing students who are well informed yet poorly equipped to collaborate.',
          notes: [
            { c: 'TR', t: 'This is the longest paragraph because it carries the writer\'s main argument. Each claim is explained and illustrated with a concrete situation.' },
            { c: 'CC', t: 'The topic sentence directly answers Body 1 ("However, conveying information is only one part…"), so the two paragraphs form a logical argument rather than two separate lists.' },
            { c: 'GRA', t: 'Range used naturally: negative inversion ("nor can it be held"), conditional inversion ("were this human element removed"), passive ("be held accountable"), relative clauses and a semicolon.' },
            { c: 'LR', t: '"Reluctant learners", "disengaged teenager", "morally accountable", "in its charge", "well informed yet poorly equipped" — natural, precise, not showy.' }
          ] },
        { label: 'Conclusion', text: 'In conclusion, while AI will undoubtedly take over many routine instructional tasks, it is far more likely to reshape the teacher\'s role than to eliminate it. The most effective classrooms of the future will probably combine intelligent software with skilled educators who focus on what only humans can provide.',
          notes: [
            { c: 'TR', t: 'Restates the same position in fresh words ("reshape … than to eliminate") and introduces no new argument.' },
            { c: 'LR', t: 'Hedging ("far more likely", "will probably") makes the prediction sound measured and academic rather than absolute.' }
          ] }
      ],
      rationale: {
        TR: 'Fully addresses the statement with a clear, nuanced position ("largely disagree") maintained from introduction to conclusion; the concession is answered, not left hanging.',
        CC: 'Concession → rebuttal → conclusion creates a logical argument. Cohesion comes from referencing ("such systems", "this human element") rather than heavy linkers.',
        LR: 'Topic-specific collocations used accurately; no memorised idioms or forced rare words.',
        GRA: 'Inversion, conditionals, relative and participle structures, semicolons — all error-free and used because the meaning needs them.'
      },
      phrases: [
        { p: 'I largely / partly / entirely agree that…', use: 'State a graded position for "to what extent".' },
        { p: 'Admittedly, … / It is true that …', use: 'Open a concession paragraph.' },
        { p: 'it would be naive to dismiss…', use: 'Acknowledge the other side respectfully.' },
        { p: 'However, X is only one part of…', use: 'Pivot from concession to your main argument.' },
        { p: 'A may …, but it cannot …', use: 'Contrast what something can and cannot do.' },
        { p: 'Were X to be removed / Were this to happen, …', use: 'Formal conditional inversion.' },
        { p: 'is far more likely to reshape than to eliminate', use: 'A balanced, hedged conclusion.' },
        { p: 'take over routine tasks', use: 'Technology/automation collocation.' }
      ],
      pitfalls: [
        'Sitting on the fence: "There are good points on both sides" with no clear position caps Task Response at around Band 5–6.',
        'Changing position between the introduction and conclusion.',
        'Writing a "discussion" essay (one paragraph each side) without making it clear which side you support.'
      ]
    },

    /* ---------------------------------------------------------- DISCUSSION */
    {
      id: 'discussion',
      nav: 'Discussion (Both Views)',
      title: 'Discussion Essay — "Discuss both views and give your own opinion"',
      prompt: 'Some people think that university education should be free for all students, while others believe that students should pay their own tuition fees.\n\nDiscuss both views and give your own opinion.',
      howToRecognise: 'Two opposing views are given, followed by "Discuss both views and give your own opinion". There are THREE tasks: view A, view B, and your opinion.',
      whatExaminerWants: [
        'Both views explained fairly and in reasonable depth — not one view developed and the other dismissed in a sentence.',
        'Your own opinion stated clearly (introduction and conclusion at minimum). Forgetting the opinion is one of the most common reasons for a capped Task Response score.',
        'A clear signal of which paragraph presents which view, and where your opinion sits.'
      ],
      blueprint: [
        { para: 'Introduction (~50 words)', plan: ['Paraphrase the debate (state funding vs students paying).', 'State your opinion clearly: "I believe tuition should be free, because the benefits extend beyond the individual".'] },
        { para: 'Body 1 — the view you disagree with (~75 words)', plan: ['Topic sentence: "Those who favour tuition fees argue that…".', 'Reason 1: unfair to taxpayers who never attended; graduates earn more.', 'Reason 2: fees encourage commitment and careful course choice.', 'Present it fairly — this shows balance (no "but this is wrong").'] },
        { para: 'Body 2 — the view you agree with + your opinion (~105 words)', plan: ['Topic sentence: "On the other hand, advocates of free education…".', 'Reason 1: social returns (doctors, engineers, taxes).', 'Your opinion signalled: "More importantly, in my view…" + reason: fees deter poorer students.', 'Concrete example: gifted student, low-income parents, medicine.', 'Result: places awarded on ability, not wealth.'] },
        { para: 'Conclusion (~45 words)', plan: ['Acknowledge the merit of the other view in one clause.', 'Restate your opinion and the main reason.'] }
      ],
      paragraphs: [
        { label: 'Introduction', text: 'Whether higher education should be funded by the state or by students themselves is a contentious question. While there are reasonable grounds for asking graduates to contribute, I believe that university tuition should be free, because the benefits of a degree extend far beyond the individual who earns it.',
          notes: [
            { c: 'TR', t: 'Both views are introduced in a single paraphrased sentence, and the writer\'s opinion is given immediately — all three parts of the question are signposted.' },
            { c: 'LR', t: '"Funded by the state" / "contentious question" / "reasonable grounds" are precise, neutral academic phrases — no memorised opener such as "This is a controversial issue nowadays".' }
          ] },
        { label: 'Body 1 — the case for tuition fees', text: 'Those who favour tuition fees argue that it is unfair for taxpayers, many of whom never attended university, to subsidise a qualification that primarily benefits the graduate. Since degree holders typically earn considerably more over their lifetimes, it seems reasonable for them to bear at least part of the cost. Supporters also contend that paying fees encourages students to choose their courses carefully and to take their studies seriously, rather than enrolling simply because it costs nothing.',
          notes: [
            { c: 'TR', t: 'The opposing view is presented fairly with two developed reasons. Presenting a view you disagree with well is a sign of a mature, Band 9 response.' },
            { c: 'CC', t: 'Reporting verbs ("argue", "contend") make it clear these are other people\'s views, not the writer\'s — essential cohesion in discussion essays.' },
            { c: 'GRA', t: '"Many of whom never attended university" (quantifier + relative clause), "it seems reasonable for them to…" (it + adjective + for + infinitive).' }
          ] },
        { label: 'Body 2 — the case for free education + the writer\'s view', text: 'On the other hand, advocates of free education point out that society as a whole gains from a highly educated population. Doctors, engineers and teachers trained at public expense go on to provide essential services and pay higher taxes, so the initial investment is effectively repaid. More importantly, in my view, fees deter talented young people from poorer backgrounds, who are often reluctant to take on substantial debt. A gifted student whose parents work in low-paid jobs, for instance, may abandon plans to study medicine rather than face years of repayments. Abolishing fees would therefore ensure that university places are awarded on the basis of ability rather than wealth.',
          notes: [
            { c: 'TR', t: '"More importantly, in my view" marks the point where the writer\'s own opinion enters, so the examiner can see that all three parts of the task are answered.' },
            { c: 'CC', t: '"On the other hand" introduces the second view; "therefore" introduces a genuine conclusion from the example. Linkers are few but each one does real logical work.' },
            { c: 'LR', t: '"Trained at public expense", "take on substantial debt", "awarded on the basis of ability rather than wealth" — strong, natural collocations.' },
            { c: 'GRA', t: 'Past participle clause ("trained at public expense"), "whose" relative clause, "rather than + bare infinitive", second conditional implied by "would".' }
          ] },
        { label: 'Conclusion', text: 'In conclusion, although the argument that graduates should pay for their own advantage has some merit, I am convinced that free tuition is the fairer and more productive approach, since it widens opportunity and ultimately benefits the entire economy.',
          notes: [
            { c: 'TR', t: 'Summarises both views in one sentence and restates the opinion with its reasons. A one-sentence conclusion is acceptable when it is this complete.' },
            { c: 'LR', t: '"Has some merit", "widens opportunity" — idiomatic but not clichéd.' }
          ] }
      ],
      rationale: {
        TR: 'Both views are fully developed, and the writer\'s opinion is clear in the introduction, in Body 2 and in the conclusion.',
        CC: 'One view per body paragraph, each with a clear topic sentence; reporting verbs separate other people\'s views from the writer\'s.',
        LR: 'Wide, precise vocabulary on education and finance with no forced idioms.',
        GRA: 'Varied complex sentences (relative, participle, conditional, comparative) with no errors.'
      },
      phrases: [
        { p: 'Whether X or Y is a contentious question.', use: 'Neutral introduction to a debate.' },
        { p: 'Those who favour X argue that…', use: 'Introduce view A.' },
        { p: 'Supporters also contend that…', use: 'Add a second reason for the same view.' },
        { p: 'Advocates of X point out that…', use: 'Introduce view B.' },
        { p: 'More importantly, in my view, …', use: 'Signal where your opinion enters.' },
        { p: 'at public expense / subsidise', use: 'Funding collocations.' },
        { p: 'on the basis of ability rather than wealth', use: 'Fairness/equality argument.' },
        { p: 'although the argument that … has some merit, I am convinced that…', use: 'Balanced conclusion with a clear opinion.' }
      ],
      pitfalls: [
        'Forgetting to give your own opinion — this is the classic "one-sided discussion" mistake and limits Task Response.',
        'Writing your opinion in the introduction but a different one in the conclusion.',
        'Spending 150 words on one view and 30 on the other.'
      ]
    },

    /* ------------------------------------------------------ ADV / DISADV */
    {
      id: 'adv-disadv',
      nav: 'Advantages & Disadvantages',
      title: 'Advantages & Disadvantages — "Do the advantages outweigh the disadvantages?"',
      prompt: 'In many countries, an increasing number of employees are working from home rather than in an office.\n\nDo the advantages of this development outweigh the disadvantages?',
      howToRecognise: '"Do the advantages outweigh the disadvantages?" requires a judgement (which side is stronger). "Discuss the advantages and disadvantages" alone requires balance, with no judgement needed unless asked.',
      whatExaminerWants: [
        'A clear answer to "outweigh": yes, no, or "on balance…" — stated in the introduction and conclusion.',
        'Both advantages and disadvantages discussed, with the stronger side developed more fully.',
        'An explanation of WHY one side outweighs the other (e.g. the drawbacks can be mitigated; the benefits affect more people).'
      ],
      blueprint: [
        { para: 'Introduction (~45 words)', plan: ['Paraphrase the trend (remote work rising).', 'Judgement: benefits more significant, provided it is managed sensibly.'] },
        { para: 'Body 1 — disadvantages (the weaker side) (~75 words)', plan: ['Topic sentence: main drawback = loss of spontaneous interaction.', 'Example: junior staff learn by observing; video calls are scheduled and narrow.', 'Second drawback: work–life boundary, longer hours, isolation.'] },
        { para: 'Body 2 — advantages (the stronger side) + why they outweigh (~115 words)', plan: ['Topic sentence: "Nevertheless, these problems are outweighed by…".', 'Employees: commute, money, stress, caring responsibilities.', 'Employers: office costs, wider recruitment.', 'Society: congestion, emissions.', 'Weighing: most disadvantages can be mitigated (hybrid working).'] },
        { para: 'Conclusion (~45 words)', plan: ['Summarise both sides briefly.', 'Restate the judgement ("on balance, a positive development").'] }
      ],
      paragraphs: [
        { label: 'Introduction', text: 'The proportion of employees who work remotely, at least for part of the week, has risen sharply in recent years. Although this shift poses genuine challenges for collaboration and well-being, I would argue that its benefits are considerably more significant, provided that it is managed sensibly.',
          notes: [
            { c: 'TR', t: 'Answers the exact question ("outweigh") in the introduction: the benefits are "more significant". The condition ("provided that…") adds nuance.' },
            { c: 'LR', t: '"Work remotely", "poses genuine challenges", "well-being" — a natural paraphrase of the prompt with no copying of "an increasing number of employees".' }
          ] },
        { label: 'Body 1 — disadvantages', text: 'The main drawback of home working is the loss of spontaneous interaction. In an office, colleagues exchange ideas informally, and junior staff learn a great deal simply by observing experienced professionals; video calls, by contrast, tend to be scheduled and narrowly focused. New employees, who have not yet built professional networks, are likely to feel this loss most acutely. Remote workers may also find it difficult to separate their professional and private lives, which can lead to longer hours and, in some cases, a sense of isolation.',
          notes: [
            { c: 'TR', t: 'Disadvantages are explained with a realistic mechanism (how junior staff learn), not just named.' },
            { c: 'CC', t: 'The semicolon and "by contrast" set office life against remote work within one sentence — sophisticated, unobtrusive cohesion.' },
            { c: 'LR', t: 'Hedging is precise and limited: "tend to", "may", "in some cases". It qualifies claims without weakening the argument.' }
          ] },
        { label: 'Body 2 — advantages and the weighing', text: 'Nevertheless, these problems are outweighed by the advantages. For employees, eliminating the daily commute saves time and money and reduces stress, while flexible schedules make it far easier to combine a career with caring responsibilities. Employers benefit too: they can cut spending on office space and recruit talented staff regardless of where they live. At a societal level, fewer commuters mean less traffic congestion and lower carbon emissions. Crucially, most of the disadvantages can be mitigated, for instance through hybrid arrangements in which teams meet in person once or twice a week, whereas the benefits are difficult to achieve in any other way.',
          notes: [
            { c: 'TR', t: 'The final two sentences do the "weighing" that the question demands: the drawbacks are fixable, the benefits are not available otherwise. This is what separates Band 9 from a simple list of pros and cons.' },
            { c: 'CC', t: 'The paragraph is organised by stakeholder (employees → employers → society), a clear and logical progression.' },
            { c: 'GRA', t: 'Gerund subject ("eliminating the daily commute saves…"), colon for explanation, "in which" relative clause, contrast with "whereas".' },
            { c: 'LR', t: '"Caring responsibilities", "cut spending on", "regardless of where they live", "mitigated", "hybrid arrangements" — accurate workplace vocabulary.' }
          ] },
        { label: 'Conclusion', text: 'In conclusion, while working from home can weaken teamwork and blur the boundary between work and leisure, these risks are largely manageable. The savings in time and cost, the greater flexibility and the environmental gains therefore make remote working, on balance, a positive development.',
          notes: [
            { c: 'TR', t: 'Restates the judgement ("on balance, a positive development") and summarises both sides without new ideas.' },
            { c: 'LR', t: '"Blur the boundary between work and leisure" is a natural collocation that paraphrases Body 1 instead of repeating it.' }
          ] }
      ],
      rationale: {
        TR: 'Directly answers "outweigh" in the introduction and conclusion, and explicitly weighs the two sides in Body 2.',
        CC: 'Weaker side first, stronger side second, then the weighing — a logical order that builds towards the judgement.',
        LR: 'Wide range of workplace collocations; hedging used precisely, not mechanically.',
        GRA: 'Gerund subjects, conditionals ("provided that"), relative and contrast clauses, all accurate.'
      },
      phrases: [
        { p: 'I would argue that its benefits are more significant, provided that…', use: 'Judgement with a condition.' },
        { p: 'The main drawback of X is…', use: 'Topic sentence for disadvantages.' },
        { p: 'poses genuine challenges for', use: 'Neutral way to introduce problems.' },
        { p: 'these problems are outweighed by', use: 'Pivot to the stronger side.' },
        { p: 'can be mitigated through', use: 'Explain why a disadvantage matters less.' },
        { p: 'at a societal level', use: 'Move from individuals to society.' },
        { p: 'blur the boundary between X and Y', use: 'Work–life collocation.' },
        { p: 'on balance, a positive development', use: 'Final judgement.' }
      ],
      pitfalls: [
        'Listing advantages and disadvantages without ever saying which outweighs the other.',
        'Giving equal weight to both sides and then claiming one "clearly outweighs" the other without explanation.',
        'Confusing this type with "Discuss the advantages and disadvantages" (which does not require a judgement unless asked).'
      ]
    },

    /* ------------------------------------------------- CAUSES & SOLUTIONS */
    {
      id: 'causes-solutions',
      nav: 'Causes / Problems & Solutions',
      title: 'Causes & Solutions / Problems & Solutions',
      prompt: 'Traffic congestion is becoming a serious problem in many major cities.\n\nWhat are the main causes of this problem, and what measures could be taken to address it?',
      howToRecognise: 'Questions such as "What are the causes/problems…? What solutions/measures can be taken?" There is no "opinion" question, so the essay is explanatory; a clear thesis is still essential.',
      whatExaminerWants: [
        'Both questions answered with roughly equal depth (causes AND solutions).',
        'Solutions that clearly match the causes you identified — this "problem → solution" link is a key cohesion feature.',
        'Specific, realistic measures (who does what, and how it works), not vague advice like "the government should solve this".'
      ],
      blueprint: [
        { para: 'Introduction (~50 words)', plan: ['Paraphrase the problem (gridlock, time, air quality).', 'Thesis: main causes (urban growth, reliance on cars) + main solutions (public transport, pricing).'] },
        { para: 'Body 1 — causes (~85 words)', plan: ['Primary cause: rapid urbanisation → vehicles grow faster than roads.', 'Compounding factor: urban sprawl → long commutes by car.', 'Further factor: poor public transport → people feel compelled to drive.'] },
        { para: 'Body 2 — solutions (~105 words)', plan: ['Match cause 3: invest in frequent, integrated transport + bus lanes.', 'Reduce demand: congestion charges (real example: London, Stockholm).', 'Match cause 2: mixed-use neighbourhoods (long-term planning).'] },
        { para: 'Conclusion (~35 words)', plan: ['Summarise causes and combined solution. No new ideas.'] }
      ],
      paragraphs: [
        { label: 'Introduction', text: 'Gridlock has become a daily reality in many of the world\'s largest cities, wasting time and polluting the air. In my view, the problem stems chiefly from rapid urban growth and an overreliance on private cars, and it can best be eased through better public transport combined with measures that discourage unnecessary driving.',
          notes: [
            { c: 'TR', t: 'The thesis previews both parts of the answer (causes and solutions), so the reader knows exactly how the essay will be organised.' },
            { c: 'LR', t: '"Gridlock", "stems chiefly from", "overreliance on private cars", "eased" — a precise paraphrase of "traffic congestion is becoming a serious problem".' }
          ] },
        { label: 'Body 1 — causes', text: 'The primary cause is rapid urbanisation. As people migrate to cities in search of work, the number of vehicles grows far more quickly than the road network can expand. This is compounded by urban sprawl: when affordable housing is located on the outskirts, residents often have no choice but to drive long distances to their workplaces. A further factor is that public transport in many cities is unreliable, overcrowded or poorly connected, so even those who would prefer not to drive feel compelled to do so.',
          notes: [
            { c: 'TR', t: 'Three causes, each with a clear mechanism explaining how it leads to congestion.' },
            { c: 'CC', t: 'Causes are ranked and sequenced: "The primary cause…", "This is compounded by…", "A further factor…" — natural progression without "Firstly, Secondly, Thirdly".' },
            { c: 'GRA', t: 'Comparative structure ("far more quickly than … can expand"), conditional "when" clause, "have no choice but to + infinitive", "feel compelled to do so" (substitution).' }
          ] },
        { label: 'Body 2 — solutions', text: 'The most effective solution is to make public transport a genuinely attractive alternative. Governments should invest in frequent, integrated metro and bus networks, including dedicated bus lanes that allow buses to bypass queues of cars. At the same time, demand for driving can be reduced through congestion charges, which require motorists to pay for entering the city centre at peak times; schemes of this kind have significantly reduced traffic in cities such as London and Stockholm. In the longer term, planners should also design mixed-use neighbourhoods in which homes, shops and offices are located close together, reducing the need to travel at all.',
          notes: [
            { c: 'TR', t: 'Each solution answers a cause from Body 1 (poor public transport → investment; car dependence → charges; sprawl → mixed-use planning). This matching is what makes the response "fully developed".' },
            { c: 'TR', t: 'A real-world example (congestion charging in London and Stockholm) supports the solution with evidence rather than assertion.' },
            { c: 'CC', t: '"At the same time" and "In the longer term" organise solutions by timescale.' },
            { c: 'LR', t: '"Integrated networks", "dedicated bus lanes", "bypass queues", "congestion charges", "mixed-use neighbourhoods" — precise urban-planning vocabulary.' }
          ] },
        { label: 'Conclusion', text: 'In conclusion, traffic congestion is largely a consequence of urban growth, sprawl and inadequate public transport. Only a combination of investment, pricing and smarter planning is likely to resolve it.',
          notes: [
            { c: 'TR', t: 'Briefly restates both answers. "Only a combination … is likely to" gives a clear final judgement with appropriate hedging.' },
            { c: 'GRA', t: '"Only + noun phrase + is likely to" is a concise, emphatic structure.' }
          ] }
      ],
      rationale: {
        TR: 'Both questions are answered in depth; every solution maps onto a stated cause; support includes a real example.',
        CC: 'Causes ranked by importance; solutions organised by timescale; cohesion through ideas rather than "Firstly/Secondly".',
        LR: 'Topic vocabulary (urbanisation, sprawl, congestion charges, mixed-use) used precisely and naturally.',
        GRA: 'Wide range of structures — comparatives, conditionals, relative and participle clauses — with full accuracy.'
      },
      phrases: [
        { p: 'X stems chiefly from…', use: 'State the root cause.' },
        { p: 'The primary cause is… / This is compounded by… / A further factor is…', use: 'Sequence causes without "Firstly".' },
        { p: 'have no choice but to…', use: 'Explain forced behaviour.' },
        { p: 'The most effective solution is to…', use: 'Lead with the strongest measure.' },
        { p: 'demand for X can be reduced through…', use: 'Describe a policy mechanism.' },
        { p: 'schemes of this kind have…', use: 'Refer back to a policy and give evidence.' },
        { p: 'In the longer term, …', use: 'Introduce a structural solution.' },
        { p: 'Only a combination of … is likely to resolve it.', use: 'Conclude a problem–solution essay.' }
      ],
      pitfalls: [
        'Solutions that do not match the causes (e.g. cause = sprawl, solution = "people should be more patient").',
        'Vague solutions: "The government should take action" — say WHO does WHAT and HOW it works.',
        'Answering only one of the two questions in depth.'
      ]
    },

    /* --------------------------------------------------------- TWO-PART */
    {
      id: 'two-part',
      nav: 'Two-Part / Direct Questions',
      title: 'Two-Part (Direct) Questions',
      prompt: 'In many countries, people are now living longer than ever before.\n\nWhy is this happening? Is this a positive or negative development?',
      howToRecognise: 'Two (sometimes more) direct questions follow the statement. They can be any combination: Why…? What…? Is this positive or negative? How can…? Each question must be answered explicitly.',
      whatExaminerWants: [
        'Each question answered directly and fully — usually one body paragraph per question.',
        'For the evaluative question ("positive or negative?"), a clear answer, which may acknowledge the other side.',
        'An introduction that previews the answer to BOTH questions.'
      ],
      blueprint: [
        { para: 'Introduction (~45 words)', plan: ['Paraphrase the trend (rising life expectancy).', 'Answer Q1 briefly (medicine, living standards) + Q2 (overwhelmingly positive, despite economic pressure).'] },
        { para: 'Body 1 — answer to Q1 "Why?" (~80 words)', plan: ['Main reason: healthcare advances — vaccines, antibiotics, early detection.', 'Second reason: living conditions — clean water, sanitation, nutrition.'] },
        { para: 'Body 2 — answer to Q2 "Positive or negative?" (~110 words)', plan: ['Concede the negative: pensions and healthcare costs, shrinking workforce.', 'Position: benefits outweigh — family time, passing on knowledge, continued contribution.', 'Rebut the negative: manageable via retirement age, healthy ageing.'] },
        { para: 'Conclusion (~40 words)', plan: ['Restate both answers in one or two sentences.'] }
      ],
      paragraphs: [
        { label: 'Introduction', text: 'Average life expectancy has risen steadily across much of the world over the past century. This is mainly the result of medical progress and improved living standards, and although it creates economic pressures, I consider it an overwhelmingly positive development.',
          notes: [
            { c: 'TR', t: 'Both questions are answered in miniature: the cause (medical progress, living standards) and the evaluation (overwhelmingly positive).' },
            { c: 'LR', t: '"People are living longer" → "average life expectancy has risen steadily" — a precise academic paraphrase.' }
          ] },
        { label: 'Body 1 — why it is happening', text: 'The most significant reason for greater longevity is the advance of healthcare. Vaccines and antibiotics have drastically reduced deaths from infectious diseases that once killed millions, while modern treatments allow conditions such as heart disease and many cancers to be detected early and managed effectively. Equally important are improvements in everyday living conditions: access to clean water, better sanitation and more nutritious food mean that people in many countries are healthier throughout their lives than previous generations were. Greater public awareness of the risks of smoking and poor diet has reinforced these gains.',
          notes: [
            { c: 'TR', t: 'Directly answers "Why?" with two developed reasons and specific supporting detail (vaccines, antibiotics, early detection, sanitation).' },
            { c: 'GRA', t: '"Equally important are improvements…" is a fronted inversion that adds emphasis and variety. Passive infinitive "to be detected early and managed effectively".' },
            { c: 'LR', t: '"Longevity", "drastically reduced", "infectious diseases", "detected early", "nutritious food" — accurate health collocations.' }
          ] },
        { label: 'Body 2 — positive or negative?', text: 'Admittedly, an ageing population places a heavy burden on public finances, as pension and healthcare costs rise while the proportion of working-age taxpayers shrinks. However, I believe these challenges are outweighed by the benefits. Longer lives give people more time to enjoy their families, pursue interests and pass on their knowledge and experience to younger generations. Many older people also remain economically active, either in paid employment or as volunteers and carers. Moreover, the financial pressures can be managed through policies such as gradually raising the retirement age and promoting healthy ageing, so they need not undermine the fundamental value of a longer life.',
          notes: [
            { c: 'TR', t: 'The evaluation is explicit ("these challenges are outweighed by the benefits") and the negative side is acknowledged and then answered.' },
            { c: 'CC', t: 'Concession ("Admittedly") → position ("However, I believe") → support → rebuttal ("Moreover, the financial pressures can be managed"). Each linker has a distinct logical purpose.' },
            { c: 'LR', t: '"Places a heavy burden on public finances", "working-age taxpayers", "economically active", "healthy ageing" — natural, topic-specific vocabulary.' },
            { c: 'GRA', t: '"Either … or …", "need not + infinitive" (a formal modal), gerunds after "such as".' }
          ] },
        { label: 'Conclusion', text: 'In conclusion, people are living longer chiefly because of medical breakthroughs and better living conditions. Despite the strain this places on public services, it is a highly positive trend, provided that governments plan carefully for its consequences.',
          notes: [
            { c: 'TR', t: 'One sentence per question — a clean, complete conclusion.' },
            { c: 'GRA', t: '"Despite + noun phrase" and "provided that" add concession and condition in one sentence.' }
          ] }
      ],
      rationale: {
        TR: 'Both questions are answered explicitly in the introduction, the body and the conclusion; the evaluation is clear and justified.',
        CC: 'One paragraph per question; inside Body 2, a concession–position–rebuttal structure that is easy to follow.',
        LR: 'Precise health and economic vocabulary; no clichés.',
        GRA: 'Inversion, passive infinitives, conditionals and concessive structures, all accurate and natural.'
      },
      phrases: [
        { p: 'This is mainly the result of…', use: 'Answer a "why" question concisely.' },
        { p: 'The most significant reason for X is…', use: 'Topic sentence for causes.' },
        { p: 'Equally important are…', use: 'Fronted structure to add a second reason.' },
        { p: 'places a heavy burden on', use: 'Describe a negative effect.' },
        { p: 'these challenges are outweighed by the benefits', use: 'Evaluate.' },
        { p: 'remain economically active', use: 'Ageing/work collocation.' },
        { p: 'need not undermine', use: 'Formal way to reduce a negative.' },
        { p: 'provided that governments plan carefully for…', use: 'Conditional conclusion.' }
      ],
      pitfalls: [
        'Answering one question in detail and the other in a single sentence.',
        'Treating "Is this positive or negative?" as a "discuss both" question and never stating which it is.',
        'Merging both answers into one long paragraph, which weakens Coherence & Cohesion.'
      ]
    }
  ];
})();
