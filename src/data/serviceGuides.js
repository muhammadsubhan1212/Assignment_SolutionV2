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
}
