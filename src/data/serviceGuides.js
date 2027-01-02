// Full page content for service pages, keyed by service slug. ServiceLandingPage uses it in
// place of the short template sections. Section blocks have the same format as blogs.js.
export const serviceGuides = {
  'referencing-formatting': {
    heading: 'Referencing and formatting help for your own paper',
    intro:
      'Find out whether your citations, reference list and layout follow the style your university asks for, and learn how to fix the ones that do not. We cover APA, Harvard, MLA, Chicago and IEEE.',
    asideHeading: 'A check of the details that are easy to miss',
    asideText:
      'You chose the sources and wrote the paper. We check that readers can trace every source, and we explain each problem so you can avoid it in the next assignment.',
    highlights: [
      'Citations matched against your reference list',
      'Style rules explained, not just corrected',
      'Layout checked against your own brief',
    ],
    sections: [
      {
        id: 'what-is-included',
        heading: 'What does referencing and formatting help include?',
        blocks: [
          { p: 'Referencing help checks that every source in your paper is cited correctly in the text and listed correctly at the end. Formatting help checks the layout: headings, spacing, page numbers, tables and captions. We compare both with the style and instructions your university gave you, and explain what needs to change.' },
          {
            list: [
              '**In-text citations:** author names, years, page numbers, brackets and the use of “et al.”',
              '**Reference list:** order, punctuation, italics, capital letters, DOIs and links.',
              '**Matching:** every citation has an entry, and every entry in a reference list is cited.',
              '**Quotations:** short and long quotations set out in the way your style requires.',
              '**Layout:** title page, heading levels, margins, line spacing, page numbers, tables and figures.',
            ],
          },
          { p: 'We work on writing and sources that are already yours. We do not add sources you have not read, make up missing details or write new content. If an entry is incomplete, we tell you what to look for so you can get it from the original source.' },
        ],
      },
      {
        id: 'who-is-it-for',
        heading: 'Who is this service for?',
        blocks: [
          { p: 'It suits students who have a finished or nearly finished draft and are unsure about the references or layout. That includes first-year students using a citation style for the first time, students moving between departments with different styles, and postgraduates with a long source list built up over many months.' },
          { p: 'It also helps if a marker has written “check your referencing” on earlier work without saying what was wrong. Send that feedback with your draft. If you have not started writing yet, begin with our free [guide to citation styles](/blogs/citation-styles-explained), which shows the same source in four styles, or our [APA 7 guide with 30 examples](/blogs/apa-7-referencing-guide).' },
        ],
      },
      {
        id: 'styles-covered',
        heading: 'Which referencing styles do you cover?',
        blocks: [
          { p: 'We cover APA, Harvard, MLA, Chicago and IEEE. The right one is the style named in your assignment brief or department handbook, not the one that is most common in your subject. If your university publishes its own version, send us the link or file, because its rules come before any general guide.' },
          {
            table: {
              head: ['Style', 'How sources appear in the text', 'Order of the final list', 'Common slip'],
              rows: [
                ['APA 7', '(Khan & Reed, 2023)', 'Alphabetical, by author', 'Article titles written in title case'],
                ['Harvard', '(Khan and Reed, 2023)', 'Alphabetical, by author', 'Mixing two universities\' versions'],
                ['MLA 9', '(Khan and Reed 47)', 'Alphabetical, by author', 'Adding the year inside the brackets'],
                ['Chicago notes', 'Superscript number and a footnote', 'Alphabetical, by author', 'Using the same format for notes and bibliography'],
                ['IEEE', '[1]', 'Numbered, in order of first citation', 'Numbers left wrong after a paragraph is moved'],
              ],
            },
          },
        ],
      },
      {
        id: 'worked-example',
        heading: 'What does a referencing check look like?',
        blocks: [
          { p: 'A check looks at each source twice: once where you cite it and once in the list. Each problem gets a short explanation, so you learn the rule as well as the correction. The sample below is in APA 7. We made up the sources to show the method, so please do not cite them.' },
          {
            example: {
              title: 'Sample 1: a web page entry',
              lines: [
                '**Draft entry:** Northgate University Library, How To Plan A Literature Search, 2024, Available at www.example.com/search',
                '**Corrected entry:** Northgate University Library. (2024, March 5). *How to plan a literature search*. https://www.example.com/search',
                '**Why:** the date goes in brackets after the author, with the month and day if the page shows them. The page title is in italics and sentence case. APA gives the link without “Available at”, which is a Harvard habit.',
              ],
            },
          },
          {
            example: {
              title: 'Sample 2: a citation that does not match the list',
              lines: [
                '**In the text:** Group revision helped students remember more (Patel, 2021).',
                '**In the list:** Patel, R. (2020). *Learning in groups*. Northgate Press.',
                '**Comment to the student:** the years do not match. Open the book and check the copyright page, then correct whichever one is wrong. We do not guess, because only the source can settle it.',
              ],
            },
          },
        ],
      },
      {
        id: 'layout-rules',
        heading: 'What formatting rules do universities usually check?',
        blocks: [
          { p: 'Most briefs set the font, line spacing, margins, page numbers, heading style and the layout of the reference list. APA and MLA publish their own paper layouts, while Harvard only covers referencing, so the layout comes from your department. Where the brief and the style guide disagree, follow the brief.' },
          {
            table: {
              head: ['Item', 'APA 7 student paper', 'MLA 9', 'Harvard'],
              rows: [
                ['Line spacing', 'Double', 'Double', 'Set by your university'],
                ['Margins', '1 inch (2.54 cm)', '1 inch (2.54 cm)', 'Set by your university'],
                ['First page', 'Separate title page', 'Name and course details above the title', 'Set by your university'],
                ['Page number', 'Top right', 'Top right, after your surname', 'Set by your university'],
                ['Long quotation', 'Indented block from 40 words', 'Indented block when over four lines of prose', 'Check your guide'],
                ['List heading', 'References', 'Works Cited', 'Often Reference list'],
              ],
            },
          },
        ],
      },
      {
        id: 'how-it-works',
        heading: 'How does it work?',
        blocks: [
          { p: 'Send us your draft, the referencing style and your deadline through the contact form or WhatsApp. We confirm what can be checked, the price and the delivery time before anything starts. You then receive the corrections with explanations, go through them yourself and decide what to accept before you submit.' },
          {
            steps: [
              '**Share the details.** Include the brief, your department\'s referencing guide and any earlier feedback about references.',
              '**Agree the scope.** Tell us if your university limits what a proofreader or editor may change. We work within those limits.',
              '**Your paper is checked.** We go through the citations, the list and the layout, and mark anything that is missing or unclear.',
              '**Review and finish.** Fill in missing source details, check the corrections and ask about anything you do not understand.',
            ],
          },
          { p: 'The price is made for your paper, not copied from a public rate card. As a showcase, document support can start from PKR 3 per word. We confirm the amount after we see the length, deadline and referencing style. See the [pricing page](/pricing).' },
        ],
      },
      {
        id: 'referencing-or-proofreading',
        heading: 'Do you need referencing help or proofreading?',
        blocks: [
          { p: 'Choose referencing help if your writing is ready but you are not sure about the citations, source list or layout. Choose proofreading if the references are fine and you want grammar, spelling and punctuation checked. If both need attention, ask for them together so the final version is checked as one document.' },
          { p: 'Our [academic proofreading](/academic-proofreading) page explains the language check in detail. If your sentences or paragraphs are hard to follow, [academic editing](/academic-editing) is the better place to start, and the references can be checked after the text has settled.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can you create my reference list from a list of links?', a: 'We can show you how to turn a link into a full reference and check the entries you make. We do not choose sources for you or add ones you have not read. Building the list yourself also means you can answer questions about any source in it.' },
      { q: 'Do I still need a check if I used a citation generator?', a: 'It is worth checking. Generators depend on the information they are given, so a wrong author, date or capital letter on a web page goes straight into your list. Compare each entry with the original source, or ask us to go through the list with you.' },
      { q: 'Will correct referencing remove the risk of plagiarism?', a: 'No. Correct references show where ideas come from, but wording that stays too close to a source can still be a problem. Use quotation marks for exact words and paraphrase properly. We help you reference honestly and do not help anyone get around plagiarism checks.' },
      { q: 'What if my university uses its own Harvard version?', a: 'Send us the guide. Harvard has no single official manual, so brackets, commas and capital letters differ between universities. We check your work against the version your department uses, not a general one.' },
      { q: 'Is it allowed to get help with referencing?', a: 'Many universities allow proofreading and referencing advice, but the rules differ and some want you to declare it. Check your own policy first and tell us about any limits. Our academic integrity policy explains what we do and what we never do.' },
    ],
    related: ['academic-proofreading', 'academic-editing', 'research-paper-guidance'],
    cta: {
      heading: 'Not sure your references are right?',
      text: 'Send us your draft, your referencing style and your deadline. We will tell you what can be checked and what it would cost.',
    },
  },

  'online-tutoring': {
    heading: 'Online tutoring for university students',
    intro:
      'Work one-to-one with a tutor on the topic that is holding you back. You get clear explanations, guided practice and feedback, so that you can do the next question on your own.',
    asideHeading: 'Built around the topic you are stuck on',
    asideText:
      'You do not have to follow a fixed course. Bring your lecture slides, a problem sheet or a chapter that makes no sense, and the session starts there.',
    highlights: [
      'One-to-one support, online',
      'Step-by-step explanations and practice',
      'Exam preparation, never exam taking',
    ],
    sections: [
      {
        id: 'what-is-it',
        heading: 'What is online tutoring for university students?',
        blocks: [
          { p: 'Online tutoring is one-to-one teaching over the internet, focused on a subject you are studying. A tutor finds out what you already understand, explains the part you are missing, then watches you practise and gives feedback. The aim is that you can explain the idea and solve a similar problem without help.' },
          { p: 'It is different from a recorded course because the tutor responds to your answers. If one explanation does not work, you can stop and ask for another example. It is also different from proofreading, where someone reviews a document. In tutoring, the thing being improved is your understanding.' },
        ],
      },
      {
        id: 'who-is-it-for',
        heading: 'Who can online tutoring help?',
        blocks: [
          { p: 'It helps students who attend classes and do the reading but still get stuck on particular topics. It is also useful if you missed some teaching, are returning to study after a break, are learning in English as a second language, or have an exam coming up and need to find the gaps in your knowledge.' },
          {
            table: {
              head: ['If this sounds like you', 'A useful first session', 'What to bring'],
              rows: [
                ['I follow the lecture but cannot do the questions', 'Work through one question together, then try a similar one alone', 'Your problem sheet and your attempt, even if it is wrong'],
                ['I do not understand the assignment brief', 'Break down the task words and marking criteria', 'The brief and the marking criteria'],
                ['My exam is close and I do not know where to start', 'Check topics quickly, then plan revision by weakness', 'The topic list and any past papers you are allowed to use'],
                ['My marks are not improving', 'Find the patterns in earlier feedback', 'Marked work with the comments'],
              ],
            },
          },
        ],
      },
      {
        id: 'subjects',
        heading: 'Which subjects can you get tutoring in?',
        blocks: [
          { p: 'We cover a wide range of university subjects, including business, accounting, finance, economics, marketing, computer science, engineering, nursing, healthcare, law and psychology. Tell us the exact module and topic when you get in touch, because “statistics” can mean very different things in a nursing degree and an engineering degree.' },
          { p: 'We confirm whether a suitable tutor is available before you commit to anything. You can see the full list on our [subjects page](/subjects). If your topic is not there, ask us and we will tell you honestly whether we can help.' },
        ],
      },
      {
        id: 'example',
        heading: 'What happens in a tutoring session?',
        blocks: [
          { p: 'A good session has three parts: you show what you can do now, the tutor explains the missing step, and you try a new question yourself. Most of the time should go on your thinking, not on listening. The example below shows how this could work for a finance topic, net present value.' },
          {
            example: {
              title: 'Example: net present value (NPV)',
              lines: [
                '**The question:** a project costs $1,000 today and pays $600 after one year and $600 after two years. The discount rate is 10%. Is it worth doing?',
                '**The student\'s first answer:** “600 + 600 − 1,000 = 200, so yes.”',
                '**The missing step:** money received later is worth less than money today, so each payment has to be discounted before you add it up.',
                '**Working together:** 600 ÷ 1.10 = 545.45, and 600 ÷ 1.10² = 495.87. The total is 1,041.32, so the NPV is 1,041.32 − 1,000 = $41.32. It is still positive, but much smaller than 200.',
                '**The student tries alone:** the same project at 15%. The payments are now worth 521.74 and 453.69, so the NPV is −$24.57 and the answer changes to no.',
                '**Check of understanding:** “Why did a higher rate change the decision?” If the student can answer in their own words, the topic is ready to move on.',
              ],
            },
          },
          { p: 'This is an illustration, not a record of a real student. The practice question is not taken from anyone\'s assessed work. The same pattern works for a legal problem question, a piece of code or a statistics test.' },
        ],
      },
      {
        id: 'how-to-start',
        heading: 'How do you start online tutoring?',
        blocks: [
          { p: 'Message us on WhatsApp or use the contact form with your subject, study level, the topic you are stuck on and any exam date. We check whether we have a suitable tutor, then agree the times, the format and the price with you. Nothing starts until you are happy with the plan.' },
          {
            steps: [
              '**Name one goal.** “Understand hypothesis testing before my exam” is easier to teach than “help with statistics”.',
              '**Collect your material.** Slides, reading, problem sheets and marked work help the tutor match your course.',
              '**Agree the plan.** Decide what to cover first and how often you want to meet.',
              '**Practise between sessions.** Try a few questions alone and note where you stop. That is where the next session begins.',
            ],
          },
        ],
      },
      {
        id: 'cost',
        heading: 'How much does online tutoring cost?',
        blocks: [
          { p: 'Tutoring is quoted individually, because the price depends on the subject, your study level and how much support you want. Tutoring across a whole semester is priced as a package. Tell us your topic and budget and we will give you a price before you decide whether to go ahead.' },
          { p: 'Document support, such as proofreading, has a showcase starting point on the [pricing page](/pricing). Tutoring is always a separate quote. We can quote in US dollars, pounds, euros, dirhams, riyals or rupees.' },
        ],
      },
      {
        id: 'tutoring-and-integrity',
        heading: 'Can a tutor help with my assignment?',
        blocks: [
          { p: 'Yes, as long as the work stays yours. A tutor can explain the brief, teach the method, use separate practice questions and give feedback on a draft you wrote. A tutor cannot write your answer, complete assessed work, sit a quiz or exam, or log in to a university system for you.' },
          {
            table: {
              head: ['Topic', 'What a tutor can do', 'What we never do'],
              rows: [
                ['Assignment', 'Explain the brief and give feedback on your draft', 'Write or complete it'],
                ['Problem set', 'Teach the method with different numbers', 'Give answers to hand in'],
                ['Exam', 'Revision planning, practice questions and mock tests', 'Take any part of it'],
                ['Coding project', 'Explain concepts and help you read error messages', 'Build the project you submit'],
              ],
            },
          },
          { p: 'Rules differ between universities, so check yours if you are unsure. Our [academic integrity policy](/academic-integrity) has the full list. If you mainly need help understanding a brief, see [assignment help](/assignment-help).' },
        ],
      },
    ],
    faqs: [
      { q: 'Is the tutoring one-to-one or in a group?', a: 'It is one-to-one, so the pace and examples are based on what you need. You can stop at any point, ask for a second explanation or go back to an earlier topic.' },
      { q: 'What do I need for an online session?', a: 'You need a device with a stable internet connection, your course material and somewhere to write. The way you meet is agreed with you before the first session, so tell us if some apps do not work in your country or on your device.' },
      { q: 'Can I book help for just one topic?', a: 'Yes, you can ask for help with a single topic. If the topic depends on earlier material, we will tell you, so you can decide whether to cover that first. Support for a whole semester is priced as a package.' },
      { q: 'Can you help me prepare for an exam?', a: 'Yes. We offer revision sessions, practice questions, mock tests and explanations of difficult topics. We never take exams or quizzes for students and we do not help during a live assessment.' },
      { q: 'Do you tutor students outside Pakistan?', a: 'Yes. We welcome students in the UK, Ireland, Europe, Australia, the UAE, Saudi Arabia, Qatar, the USA, Canada and other countries. Include your time zone when you contact us so that we can suggest suitable times.' },
    ],
    related: ['assignment-help', 'coursework-guidance', 'research-paper-guidance'],
    cta: {
      heading: 'Which topic are you stuck on?',
      text: 'Send us your subject, study level and the topic. We will tell you whether we have a suitable tutor and what it would cost.',
    },
  },

  'assignment-help': {
    heading: 'Assignment guidance for work you write yourself',
    intro:
      'Bring the brief, the marking criteria and whatever you have already written. We explain the task, help you plan, and give feedback on your own draft. We do not write the assignment.',
    asideHeading: 'The brief comes first',
    asideText:
      'Most weak assignments start from a misunderstood instruction. We read the brief with you before we talk about the answer.',
    highlights: [
      'Brief and marking criteria explained',
      'A plan you can follow',
      'Feedback on a draft you wrote',
    ],
    sections: [
      {
        id: 'what-is-included',
        heading: 'What does assignment guidance include?',
        blocks: [
          { p: 'Assignment guidance helps you understand what the task is asking, choose a workable approach, and improve a draft that is already yours. It can cover the instruction words, the structure, the evidence you need, and the comments a marker has already made.' },
          {
            list: [
              '**The brief:** what “discuss”, “evaluate” or “compare” is asking you to do.',
              '**The plan:** a section order you can write from, matched to the marking criteria.',
              '**The draft:** comments on clarity, missing parts and whether the evidence supports the claim.',
              '**The limits:** we do not write the answer, add sources you have not read, or submit the work.',
            ],
          },
          { p: 'If the draft is finished and you only need language checked, [academic proofreading](/academic-proofreading) is the better fit. If the sentences are hard to follow, [academic editing](/academic-editing) goes further than a spelling check. The free guide [proofreading vs editing](/blogs/proofreading-vs-editing) explains the difference.' },
        ],
      },
      {
        id: 'who-is-it-for',
        heading: 'Who is assignment guidance for?',
        blocks: [
          { p: 'It suits students who have a brief and some time, but are unsure how to start or how to use feedback. That includes first assignments in a new subject, students returning after a gap, and students whose last marker said the structure was unclear.' },
        ],
      },
      {
        id: 'what-to-send',
        heading: 'What should you send?',
        blocks: [
          { p: 'Send the brief, the marking criteria, the word limit, the deadline, and any draft or notes you already have. If a marker commented on earlier work, send that too. We quote the job before any work starts. A showcase starting point is on the [pricing page](/pricing).' },
        ],
      },
    ],
    faqs: [
      { q: 'Will you write my assignment?', a: 'No. We explain the brief, help you plan, and comment on writing that is yours. We do not produce an assignment for you to submit.' },
      { q: 'Can you help if I have not started?', a: 'Yes. We can turn the brief into a plan and a section order. You still write the draft.' },
      { q: 'Do you cover every subject?', a: 'We cover the subjects listed on the subjects page, including business, computing, engineering, health, law and the social sciences. If a brief is outside what we can support, we say so before you pay.' },
      { q: 'How is the price set?', a: 'Each job is quoted from the subject, level, length and deadline. The price is confirmed before work starts.' },
      { q: 'Can I add proofreading at the end?', a: 'Yes, after the content has stopped changing. Proofreading a draft you are about to rewrite is wasted. See proofreading vs editing for the order.' },
    ],
    related: ['essay-guidance', 'academic-editing', 'online-tutoring'],
    cta: {
      heading: 'Send the brief',
      text: 'Send the assignment instructions, your level and the deadline. We will say what we can help with and what it would cost.',
    },
  },

  'thesis-dissertation-guidance': {
    heading: 'Thesis and dissertation guidance for your own project',
    intro:
      'Get help with the structure, the research question, the chapter order and feedback on chapters you have written. We do not write the thesis.',
    asideHeading: 'One chapter at a time',
    asideText:
      'A full thesis is too large to fix in one pass. We work from the question and the current chapter, then you revise before the next one.',
    highlights: [
      'Research question and chapter map',
      'Feedback on chapters you wrote',
      'No ghostwriting',
    ],
    sections: [
      {
        id: 'what-is-included',
        heading: 'What does thesis guidance include?',
        blocks: [
          { p: 'Thesis and dissertation guidance helps you keep a long project pointed at one question. We look at the proposal or the current chapter, the order of the argument, and whether the method matches the question. You keep the writing.' },
          {
            table: {
              head: ['Stage', 'What we look at', 'What you still do'],
              rows: [
                ['Before writing', 'Whether the question can be answered in the time and word limit', 'Choose the question and the sources'],
                ['Literature review', 'Whether sources are grouped, not listed one by one', 'Read the sources and write the synthesis'],
                ['Method', 'Whether the method can answer the question', 'Collect and record the data'],
                ['Draft chapter', 'Clarity, order and missing links to the question', 'Revise the chapter'],
              ],
            },
          },
          { p: 'For the review chapter, start with the free guide [how to structure a literature review](/blogs/how-to-structure-a-literature-review). For week-by-week pacing, see [time management for thesis season](/blogs/time-management-for-thesis-season).' },
        ],
      },
      {
        id: 'what-we-do-not-do',
        heading: 'What will you not do?',
        blocks: [
          { p: 'We do not write chapters, invent data, add sources you have not read, or contact your supervisor as if we were you. Universities differ on what outside help is allowed. Check your own rules. Our [academic integrity policy](/academic-integrity) states the limits we keep in every case.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can you write a dissertation chapter for me?', a: 'No. We can comment on a chapter you wrote and explain what to change. The sentences stay yours.' },
      { q: 'Can you help with the research question?', a: 'Yes. We can test whether a question is too wide for the word limit and suggest how to narrow it. You choose the final question.' },
      { q: 'Do you analyse my data?', a: 'We can explain a method and look at whether your write-up matches the method. We do not invent results or run analysis you then submit as your own without understanding it.' },
      { q: 'How long does feedback take?', a: 'It depends on the chapter length and the deadline. We confirm the time in the quote, before work starts.' },
      { q: 'Is tutoring included?', a: 'Thesis guidance is feedback on your project. If you need teaching on a method, [online tutoring](/online-tutoring) is quoted separately.' },
    ],
    related: ['research-proposal-guidance', 'research-paper-guidance', 'academic-editing'],
    cta: {
      heading: 'Which chapter are you on?',
      text: 'Send the question, the word limit and the chapter you are writing. We will say what feedback is possible and what it would cost.',
    },
  },

  'essay-guidance': {
    heading: 'Essay guidance for an essay you write yourself',
    intro:
      'Learn how to read the question, choose a thesis, plan the paragraphs and get feedback on a draft you wrote. We do not write the essay.',
    asideHeading: 'The question comes before the draft',
    asideText:
      'A fluent essay that answers a different question still misses the brief. We start from the instruction words and the marking criteria.',
    highlights: [
      'Question and thesis checked',
      'A paragraph plan you can write from',
      'Feedback on your own draft',
    ],
    sections: [
      {
        id: 'what-is-included',
        heading: 'What does essay guidance include?',
        blocks: [
          { p: 'Essay guidance helps you turn a question into a plan, then improve a draft that is already yours. Purdue OWL describes an essay as a short piece that tests or examines an idea, and that needs a clear purpose. We use that idea: the essay has to stay on the question, not wander through everything you know about the topic.' },
          {
            list: [
              '**The question:** what “discuss”, “evaluate”, “compare” or “to what extent” is asking.',
              '**The thesis:** one sentence that says what the essay will argue or explain.',
              '**The plan:** one idea per paragraph, with the evidence that belongs there.',
              '**The draft:** comments on order, missing links and whether the evidence supports the claim.',
            ],
          },
          { p: 'Purdue OWL lists four common essay types: description, narration, exposition and argument. An argumentative essay needs a clear thesis, evidence in the body, a look at a different view, and a conclusion that returns to the thesis in light of that evidence. If your brief names a type, that type comes first.' },
        ],
      },
      {
        id: 'how-to-plan',
        heading: 'How do you plan an essay before you write?',
        blocks: [
          { p: 'Purdue OWL’s thesis advice is simple: decide whether the paper is analytical, explanatory or argumentative, keep the thesis specific, and usually place it at the end of the first paragraph. The same lab’s outline advice is to group related ideas, then order them before you write full sentences.' },
          {
            steps: [
              '**Underline the instruction words** and any limits, such as a country, a date or a theory.',
              '**Write one thesis sentence.** If you cannot, the question is still too wide.',
              '**List the points** that support that sentence. Drop points that do not.',
              '**Give each point a paragraph** and note the source or example that belongs with it.',
            ],
          },
          {
            example: {
              title: 'Example: a thesis that is still a topic',
              lines: [
                '**The question:** “Evaluate whether remote work improves productivity.”',
                '**A weak start:** “This essay will discuss remote work.” That names the topic. It does not answer the question.',
                '**A usable thesis:** “Remote work can raise output for focused tasks, but it weakens the informal learning that new staff get in an office.” The essay now has two sides to test.',
                '**What we would not do:** write those paragraphs for you. We can say whether your own thesis answers the question.',
              ],
            },
          },
          { p: 'This example is made up for teaching. It is not a real student’s essay. Sources for the planning advice: [Purdue OWL essay writing](https://owl.purdue.edu/owl/general_writing/academic_writing/essay_writing/index.html), [argumentative essays](https://owl.purdue.edu/owl/general_writing/academic_writing/essay_writing/argumentative_essays.html) and [thesis statement tips](https://owl.purdue.edu/owl/general_writing/the_writing_process/thesis_statement_tips.html), read on 2 January 2027.' },
        ],
      },
      {
        id: 'what-we-do-not-do',
        heading: 'What will you not do?',
        blocks: [
          { p: 'We do not write the essay, add sources you have not read, or submit the work. If the draft is finished and you only need spelling and punctuation checked, see [academic proofreading](/academic-proofreading). If the sentences are hard to follow, see [academic editing](/academic-editing). The free guide [proofreading vs editing](/blogs/proofreading-vs-editing) explains the order. Our [academic integrity policy](/academic-integrity) states the limits.' },
        ],
      },
    ],
    faqs: [
      { q: 'Will you write my essay?', a: 'No. We explain the question, help you plan, and comment on an essay you wrote. The sentences stay yours.' },
      { q: 'Can you help if I only have the question?', a: 'Yes. We can turn the question into a thesis and a paragraph plan. You still write the draft.' },
      { q: 'Do you cover argumentative and reflective essays?', a: 'Yes, if the brief names the type. Reflective writing follows your course rules, which we ask you to send with the question.' },
      { q: 'How is the price set?', a: 'Each job is quoted from the level, length and deadline. The price is confirmed before work starts. A showcase starting point is on the pricing page.' },
      { q: 'What should I send?', a: 'Send the question, the marking criteria, the word limit, the deadline, and any plan or draft you already have.' },
    ],
    related: ['assignment-help', 'academic-editing', 'referencing-formatting'],
    cta: {
      heading: 'Send the essay question',
      text: 'Send the question, your level and the deadline. We will say what we can help with and what it would cost.',
    },
  },

  'coursework-guidance': {
    heading: 'Coursework guidance for work you complete yourself',
    intro:
      'Understand the brief, plan the tasks and get feedback on coursework you wrote. We do not complete the coursework for you.',
    asideHeading: 'Read the task before you research',
    asideText:
      'Coursework often mixes a report, a calculation, a reflection or a portfolio. The brief decides which parts you actually need.',
    highlights: [
      'Brief and deadline broken into tasks',
      'A plan matched to the marking criteria',
      'Feedback on work you produced',
    ],
    sections: [
      {
        id: 'what-is-included',
        heading: 'What does coursework guidance include?',
        blocks: [
          { p: 'Coursework guidance helps you see what the module is asking, in what order, and how the marks are split. The University of Southampton Library writing guide starts every assignment with understanding: read the description, note the verb, and note any required structure, evidence or theories. We use the same first step.' },
          {
            list: [
              '**The brief:** the tasks, the word or page limit, the files you must submit, and the deadline.',
              '**The criteria:** which parts carry the marks, so the plan spends time where the marks are.',
              '**The plan:** research, drafting, checking and a buffer before the deadline.',
              '**The draft:** comments on whether your own work answers the brief.',
            ],
          },
          { p: 'Southampton also describes writing as a process you return to: understand, gather ideas, research, plan, draft, revise, then proofread. Coursework often needs that loop more than once, especially when a calculation or a reflection has to match the written part.' },
        ],
      },
      {
        id: 'how-to-start',
        heading: 'How should you start a coursework brief?',
        blocks: [
          {
            steps: [
              '**Mark the real deadline** and set an earlier date for a full draft.',
              '**List every required part.** A missing appendix or reflection can lose marks even if the essay is strong.',
              '**Match each part to a criterion.** If a criterion asks for evaluation, description alone will not meet it.',
              '**Write down what you do not yet understand.** That is the first question to bring to a tutor or to us.',
            ],
          },
          { p: 'If a topic itself is unclear, [online tutoring](/online-tutoring) can teach the method with practice questions that are not your assessed task. If the brief is a single essay question, [essay guidance](/essay-guidance) is the closer fit. Source for the writing-process steps: [University of Southampton Library, Writing Process](https://library.soton.ac.uk/writing_process), read on 2 January 2027.' },
        ],
      },
      {
        id: 'what-to-send',
        heading: 'What should you send for coursework guidance?',
        blocks: [
          { p: 'Send the full brief, the marking criteria, the list of files you must submit, the deadline, and any draft, calculation notes or reflection you have already started. If a marker commented on earlier coursework, send that too. We quote the job before any work starts. A showcase starting point is on the [pricing page](/pricing).' },
          {
            table: {
              head: ['If the brief asks you to', 'The plan should include', 'A common slip'],
              rows: [
                ['Describe or explain', 'The facts and the concept, in the order the brief names', 'Evaluating before the facts are clear'],
                ['Analyse or evaluate', 'A judgement, with evidence for and against', 'A long description and no judgement'],
                ['Reflect', 'What happened, what you learned, and what you would change', 'A diary with no link to the module'],
                ['Submit several files', 'A checklist of every required file and name', 'A strong essay and a missing appendix'],
              ],
            },
          },
        ],
      },
      {
        id: 'what-we-do-not-do',
        heading: 'What will you not do?',
        blocks: [
          { p: 'We do not complete calculations for submission, write reflections, fill in a portfolio, or log in to a university system. We can explain a method and comment on work you produced. Check your module rules if you are unsure what outside help is allowed. Our [academic integrity policy](/academic-integrity) states the limits we keep in every case.' },
        ],
      },
    ],
    faqs: [
      { q: 'Will you do my coursework?', a: 'No. We help you understand the brief, plan the tasks and get feedback on work you produced.' },
      { q: 'Can you help with a group coursework brief?', a: 'We can help you understand your own part and comment on writing that is yours. We do not write another student’s section.' },
      { q: 'What if the brief has several files?', a: 'Send the full brief, the criteria and the list of files. We plan from the whole submission, not from one part.' },
      { q: 'How is the price set?', a: 'Each job is quoted from the subject, level, length and deadline. The price is confirmed before work starts.' },
      { q: 'Can I add proofreading at the end?', a: 'Yes, after the content has stopped changing. Proofreading a draft you are about to rewrite is wasted.' },
    ],
    related: ['assignment-help', 'essay-guidance', 'online-tutoring'],
    cta: {
      heading: 'Send the coursework brief',
      text: 'Send the brief, the criteria and the deadline. We will say what we can help with and what it would cost.',
    },
  },

  'case-study-guidance': {
    heading: 'Case study guidance for an analysis you write yourself',
    intro:
      'Learn how to read a case, pick the issues that matter, link them to theory and plan recommendations. We do not write the case study.',
    asideHeading: 'Describe less, analyse more',
    asideText:
      'Markers already have the case. Marks come from the issues you identify and the theory you use to explain them.',
    highlights: [
      'Facts, people and events listed',
      'Theory linked to the case',
      'Recommendations you can justify',
    ],
    sections: [
      {
        id: 'what-is-a-case-study',
        heading: 'What is a case study assignment?',
        blocks: [
          { p: 'The University of Hull Library describes a case study assignment as an analysis of a specific organisation, group, person, event or issue, showing how that case relates to theory. You may also need solutions or recommendations. The same guide says the brief decides the purpose: answer a question, explain what happened, recommend action, or write a plan.' },
          { p: 'Hull’s reading method is to go through the case more than once. First get a feel for the whole. Then list the facts you are sure about, what happened, and who was involved, by role. After that, read the extra material the case needs, such as accounts for a company or background on a treatment for a patient.' },
        ],
      },
      {
        id: 'how-to-analyse',
        heading: 'How do you analyse a case without retelling it?',
        blocks: [
          {
            steps: [
              '**Read the brief first.** Note whether you must recommend, or only explain.',
              '**List facts, events and people.** Keep opinion out of this list.',
              '**Choose the theory or model** your course has taught, or the one the brief names. Hull gives SWOT and Porter’s Five Forces as business examples.',
              '**Ask what the theory explains** and where the case does not fit the theory. Real cases are messy.',
              '**Write the point first,** then the case evidence, then the theory. Sheffield Hallam calls this Topic, Evidence, Discussion.',
            ],
          },
          {
            table: {
              head: ['If the brief asks you to', 'The write-up usually needs', 'A common slip'],
              rows: [
                ['Answer a question', 'A case study essay: short case summary, your position, themed paragraphs', 'Retelling the case in the introduction'],
                ['Diagnose and recommend', 'A report: issues, analysis, conclusion, recommendations', 'Recommendations that the analysis did not support'],
                ['Apply one model', 'A short method note that says why that model fits', 'Naming a model and never using it'],
              ],
            },
          },
          { p: 'Hull notes that a case study essay still has an introduction, a main body and a conclusion, and that each paragraph should return to the position in the introduction. A report may add a contents page, an optional executive summary, analysis and recommendations. Check your own handbook, because departments differ.' },
          { p: 'Sources, read on 2 January 2027: [University of Hull Library, case studies](https://libguides.hull.ac.uk/other/cases) and [Sheffield Hallam University, structuring your case study](https://libguides.shu.ac.uk/casestudies/structure).' },
        ],
      },
      {
        id: 'what-we-do-not-do',
        heading: 'What will you not do?',
        blocks: [
          { p: 'We do not write the analysis, invent case facts, or add theory you have not been taught or read. We can help you see which issues the brief is pointing at and comment on a draft you wrote. If the draft needs language work after the analysis is settled, see [academic editing](/academic-editing). Our [academic integrity policy](/academic-integrity) states the limits.' },
        ],
      },
    ],
    faqs: [
      { q: 'Will you write my case study?', a: 'No. We help you read the case, choose the issues and comment on an analysis you wrote.' },
      { q: 'Do I have to use SWOT?', a: 'Only if your brief or course asks for it. Use the model your module taught, and say why it fits this case.' },
      { q: 'Should I rewrite the case in the introduction?', a: 'No. Hull advises a short summary of the parts that matter for your question, not a second copy of the case.' },
      { q: 'Can you give me recommendations?', a: 'We can test whether your recommendations follow from your analysis. The recommendations themselves stay yours.' },
      { q: 'What should I send?', a: 'Send the case, the brief, the marking criteria, the word limit and any draft you have.' },
    ],
    related: ['assignment-help', 'essay-guidance', 'academic-editing'],
    cta: {
      heading: 'Send the case and the brief',
      text: 'Send the case, the question and the deadline. We will say what we can help with and what it would cost.',
    },
  },

  'research-paper-guidance': {
    heading: 'Research paper guidance for a paper you write yourself',
    intro:
      'Get help with the question, the source plan, the structure and feedback on a draft you wrote. We do not write the paper.',
    asideHeading: 'The question keeps the paper narrow',
    asideText:
      'A research paper answers one question. Extra reading that does not serve that question makes the paper longer, not stronger.',
    highlights: [
      'Research question tested',
      'Structure matched to the paper type',
      'Feedback on your own draft',
    ],
    sections: [
      {
        id: 'what-is-included',
        heading: 'What does research paper guidance include?',
        blocks: [
          { p: 'Research paper guidance helps you keep a paper pointed at one question. The University of Southampton Library says a good research question does not have a simple single answer, but it still stays focused. We use that test: if the question can be answered with yes or no and then stop, it is not ready.' },
          {
            list: [
              '**The question:** whether it is narrow enough for the word limit and the time.',
              '**The sources:** whether they are the right kind for your subject, and whether your notes can be found again.',
              '**The structure:** whether the paper is an argument essay, a literature-based paper, or a scientific report.',
              '**The draft:** whether each section does the job the brief asks.',
            ],
          },
          { p: 'Southampton also says good research is organised: name the files, keep notes you can search, and pause to plan before you draft. A pile of unread PDFs is not a paper.' },
        ],
      },
      {
        id: 'which-structure',
        heading: 'Which structure does a research paper need?',
        blocks: [
          { p: 'Not every research paper uses the same headings. A paper that argues from published sources often follows an essay shape: introduction, themed sections, conclusion. A paper that reports a study often follows a scientific report. The University of Exeter Library gives the usual scientific order as abstract, introduction, methods, results, discussion and conclusion, and notes that not every report needs an abstract. Exeter also describes an hourglass shape: wide background, narrow methods and results, then a wider discussion of what the findings mean.' },
          {
            table: {
              head: ['Paper type', 'The reader needs', 'Check before you draft'],
              rows: [
                ['Argument from sources', 'A claim, evidence and a reply to another view', 'Does every section serve the claim?'],
                ['Literature-based paper', 'Sources grouped by theme, not listed one by one', 'See the literature review guide'],
                ['Scientific report', 'What you did, how, what you found, what it means', 'Does the discussion answer the introduction?'],
              ],
            },
          },
          { p: 'For a review chapter, start with the free guide [how to structure a literature review](/blogs/how-to-structure-a-literature-review). For a longer project with several chapters, see [thesis and dissertation guidance](/thesis-dissertation-guidance). Sources, read on 2 January 2027: [University of Southampton Library, Writing Process](https://library.soton.ac.uk/writing_process) and [University of Exeter Library, scientific report structure](https://libguides.exeter.ac.uk/c.php?g=727004&p=5291084).' },
        ],
      },
      {
        id: 'what-we-do-not-do',
        heading: 'What will you not do?',
        blocks: [
          { p: 'We do not write the paper, invent results, collect data for you to submit as your own, or add sources you have not read. We can comment on whether your method, results and discussion match. Our [academic integrity policy](/academic-integrity) states the limits. If you still need the proposal stage, see [research proposal guidance](/research-proposal-guidance).' },
        ],
      },
    ],
    faqs: [
      { q: 'Will you write my research paper?', a: 'No. We help you test the question, plan the structure and comment on a draft you wrote.' },
      { q: 'Can you find sources for me?', a: 'We can explain how to search and how to judge a source. You choose and read the sources you cite.' },
      { q: 'Do you analyse my data?', a: 'We can explain a method and look at whether the write-up matches the method. We do not invent results.' },
      { q: 'How is the price set?', a: 'Each job is quoted from the level, length and deadline. The price is confirmed before work starts.' },
      { q: 'What should I send?', a: 'Send the brief, the question, the word limit, the deadline, and any outline or draft you have.' },
    ],
    related: ['research-proposal-guidance', 'thesis-dissertation-guidance', 'referencing-formatting'],
    cta: {
      heading: 'Send the research question',
      text: 'Send the question, the brief and the deadline. We will say what we can help with and what it would cost.',
    },
  },

  'research-proposal-guidance': {
    heading: 'Research proposal guidance for a plan you write yourself',
    intro:
      'Turn a wide topic into a question, a short literature review and a method you can defend. We do not write the proposal.',
    asideHeading: 'A proposal has to be doable',
    asideText:
      'A proposal is a plan. It has to show what you will study, why it matters, and how you will do it in the time you have.',
    highlights: [
      'Topic narrowed to a question',
      'Method matched to the question',
      'Feedback on your own draft',
    ],
    sections: [
      {
        id: 'what-is-a-proposal',
        heading: 'What is a research proposal for?',
        blocks: [
          { p: 'The University of Sheffield study skills guide says a research proposal describes what you will investigate, why it matters, and how you will do the research. It also has to persuade the reader that the project is worthwhile. Sheffield groups the job under relevance, context, approach and feasibility: the project must fit the time and the access you actually have.' },
          { p: 'The University of Hull Library adds that a proposal should say what the research is and what it is not, why it is needed, how it can be done, and the main details of the method. Hull notes that proposals often have a tight word count, so every section has to earn its place.' },
        ],
      },
      {
        id: 'what-to-include',
        heading: 'What should a research proposal include?',
        blocks: [
          { p: 'Sheffield says most proposals need at least an introduction, a literature review, a research design and a reference list, and that student proposals often sit between 500 and 1,500 words. Larger projects can be longer. Your handbook comes first if it names a different shape.' },
          {
            table: {
              head: ['Part', 'What it has to do', 'A common slip'],
              rows: [
                ['Introduction', 'Say what you will study and why the reader should care', 'A topic with no question'],
                ['Literature review', 'Show the main ideas and where your project fits', 'A list of summaries with no link to your question'],
                ['Research design', 'Name the method and defend why it can answer the question', 'A list of methods with no reason'],
                ['Feasibility', 'Show time, access and ethics can be handled', 'A plan that needs data you cannot get'],
              ],
            },
          },
          { p: 'Hull suggests a working title that names the topic, the focus, the context and, if useful, the method. The title can change later. The question should not stay wide while you write. For the review section, see [how to structure a literature review](/blogs/how-to-structure-a-literature-review). Sources, read on 2 January 2027: [University of Sheffield, how to write a research proposal](https://sheffield.ac.uk/study-skills/research/methods/proposal) and [University of Hull Library, research proposals](https://libguides.hull.ac.uk/other/proposals).' },
        ],
      },
      {
        id: 'what-we-do-not-do',
        heading: 'What will you not do?',
        blocks: [
          { p: 'We do not write the proposal, invent a gap in the literature, or choose a method you cannot carry out. We can test whether the question is too wide and comment on a draft you wrote. After the proposal is approved, [thesis and dissertation guidance](/thesis-dissertation-guidance) covers the later chapters. Our [academic integrity policy](/academic-integrity) states the limits.' },
        ],
      },
    ],
    faqs: [
      { q: 'Will you write my research proposal?', a: 'No. We help you narrow the topic and comment on a proposal you wrote.' },
      { q: 'Can you choose my research question?', a: 'We can test whether a question is too wide or too narrow. You choose the final question.' },
      { q: 'Do I need a full literature review in a proposal?', a: 'Usually not. Sheffield says you need an overview of the key research, not the full review you will write later.' },
      { q: 'How is the price set?', a: 'Each job is quoted from the level, length and deadline. The price is confirmed before work starts.' },
      { q: 'What should I send?', a: 'Send the brief, any topic ideas, the word limit, the deadline, and a draft if you have one.' },
    ],
    related: ['thesis-dissertation-guidance', 'research-paper-guidance', 'academic-editing'],
    cta: {
      heading: 'Send the proposal brief',
      text: 'Send the brief, your topic and the deadline. We will say what we can help with and what it would cost.',
    },
  },

  'personal-statement-cv-editing': {
    heading: 'Personal statement and CV editing for documents you wrote',
    intro:
      'Get feedback on the clarity, structure and language of a personal statement or CV that is already yours. We do not write the application.',
    asideHeading: 'The facts have to stay yours',
    asideText:
      'An editor can make your own experience easier to read. An editor cannot add jobs, grades or achievements you do not have.',
    highlights: [
      'Your own draft, edited for clarity',
      'UCAS questions checked as one statement',
      'CV layout checked against the role',
    ],
    sections: [
      {
        id: 'personal-statement',
        heading: 'What does personal statement editing include?',
        blocks: [
          { p: 'UCAS says a personal statement is your chance to talk about yourself beyond grades. The current UCAS format uses three questions, each with a minimum of 350 characters, and a 4,000 character limit across the whole statement, including spaces. Admissions staff still read the answers as one statement, so the same evidence should not be repeated in every answer.' },
          {
            list: [
              '**Question 1:** why you want to study the course or subject.',
              '**Question 2:** how your qualifications and studies have prepared you.',
              '**Question 3:** what else you have done outside education, and why those experiences are useful.',
            ],
          },
          { p: 'UCAS advice includes being specific, avoiding clichés and other people’s quotations, not exaggerating, and proofreading more than once. UCAS also says not to copy and paste, and not to share the statement widely. We edit a draft you wrote. We do not supply a statement for you to paste into UCAS.' },
          { p: 'UCAS currently tells applicants to submit by the 13 January deadline for equal consideration. Check the live UCAS page before you rely on that date, because deadlines can change. Source: [UCAS, how to write your personal statement](https://www.ucas.com/applying/applying-to-university/writing-your-personal-statement/how-to-write-your-personal-statement), read on 2 January 2027. The hub page is [Writing your personal statement](https://www.ucas.com/applying/applying-to-university/writing-your-personal-statement).' },
        ],
      },
      {
        id: 'cv-editing',
        heading: 'What does CV editing include?',
        blocks: [
          { p: 'CV editing checks whether a reader can find the relevant facts quickly. The University of Sheffield Careers service says a UK CV for most placement and graduate roles is usually two sides of A4, uses a clear typeface, keeps headings consistent, and puts the most relevant information first. Sheffield also says a UK CV should not include a photo, and that spelling mistakes can get a CV rejected.' },
          { p: 'The University of Edinburgh Careers Service likewise treats a two-page UK CV as standard, advises reverse chronological order, and says you do not need a picture, date of birth, gender or nationality. Edinburgh notes there is no single right CV, but a strong one is easy to read, clearly structured and tailored to the organisation.' },
          {
            table: {
              head: ['Check', 'What we look for', 'What we do not add'],
              rows: [
                ['Relevance', 'The first page matches the role or course', 'Jobs or grades you did not earn'],
                ['Evidence', 'Duties are turned into what you did and what changed', 'Achievements you cannot explain'],
                ['Layout', 'Headings, dates and bullets stay consistent', 'A copied template that hides your facts'],
                ['Language', 'Spelling, grammar and unclear lines', 'A new career story that is not yours'],
              ],
            },
          },
          { p: 'Sources, read on 2 January 2027: [University of Sheffield, writing a CV](https://sheffield.ac.uk/careers/support/apply/cv/writing) and [University of Edinburgh, building your CV](https://careers.ed.ac.uk/cvs-and-applications/building-your-cv). If the employer or university asks for a different length or format, that instruction comes first.' },
        ],
      },
      {
        id: 'what-we-do-not-do',
        heading: 'What will you not do?',
        blocks: [
          { p: 'We do not write a personal statement or CV from notes, invent experience, or submit an application. We comment on a draft you wrote and explain what to change. If you want language checked only, that is closer to [academic proofreading](/academic-proofreading). Our [academic integrity policy](/academic-integrity) still applies to application documents.' },
        ],
      },
    ],
    faqs: [
      { q: 'Will you write my personal statement?', a: 'No. We edit a statement you wrote, so the experiences and the wording stay yours.' },
      { q: 'Has the UCAS personal statement changed?', a: 'Yes. UCAS now uses three questions, each with at least 350 characters, and a 4,000 character limit for the whole statement, including spaces.' },
      { q: 'Can you add experience to my CV?', a: 'No. We can help you describe experience you have. We do not invent roles, dates or results.' },
      { q: 'Do you edit CVs for jobs outside the UK?', a: 'We can edit for clarity. Length and photo rules differ by country, so send the employer’s instructions if you have them.' },
      { q: 'How is the price set?', a: 'Each job is quoted from the document length and the deadline. The price is confirmed before work starts.' },
    ],
    related: ['academic-proofreading', 'academic-editing', 'assignment-help'],
    cta: {
      heading: 'Send the draft you wrote',
      text: 'Send the personal statement or CV, the course or role, and the deadline. We will say what editing is possible and what it would cost.',
    },
  },
}
