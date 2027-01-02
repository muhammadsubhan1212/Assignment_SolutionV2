// Article bodies are lists of sections. Block types: p, list, steps, table, example.
// Text supports three inline marks: **bold**, *italic* and [label](/path or https://url).
export const blogPosts = [
  {
    slug: 'ai-tools-and-academic-integrity',
    title: 'How to Use AI Tools Without Breaking Academic Integrity Rules',
    seoTitle: 'How to Use AI Tools Without Breaking Academic Integrity Rules',
    seoDescription:
      'Check the assessment brief first, do not paste AI text into your work, declare permitted use, and keep the thinking yours. University guidance, with a checklist.',
    date: '2027-01-02',
    category: 'Academic Integrity',
    author: 'Assignment Solution Editorial',
    excerpt:
      'AI tools can help you plan or check spelling. They become misconduct when the submitted work is not yours, or when you hide a use the brief did not allow.',
    sections: [
      {
        id: 'check-the-brief-first',
        heading: 'What should you check before you use an AI tool?',
        blocks: [
          { p: 'Check the assessment brief and your department guidance before you open the tool. The University of Sheffield calls this the golden rule: use of generative AI may be banned on some modules, even if another module allowed it. If the brief is silent or unclear, ask the module tutor. Do not guess.' },
          { p: 'Oxford’s student guidance is stricter still: any use of AI in assessed work is unauthorised unless the faculty or department has said in writing, in advance, that it is allowed for that assessment. A use that was allowed last term does not carry over. UCL says that if no instructions are given, the default is to use the tool only to assist, and to keep the final submission substantially your own work.' },
          { p: 'Universities do not share one rule. This article uses published guidance from Sheffield, UCL and Oxford, read on 2 January 2027. Your own brief wins if it says something different.' },
        ],
      },
      {
        id: 'what-counts-as-misconduct',
        heading: 'When does AI use become academic misconduct?',
        blocks: [
          { p: 'Sheffield lists the usual risks. Plagiarism includes submitting a generative AI response as if it were your own work, or using an idea from that response without knowing where it came from. Fabrication includes made-up quotations, results or survey findings. Generative AI can write a confident answer when it has found nothing reliable. Collusion can arise if several students paste similar AI text into work that was meant to be individual.' },
          { p: 'UCL says it is not acceptable to use a generative AI tool to write the entire assessment and present it as your own. It also says an unfair advantage includes hiding how you worked, taking words or ideas without acknowledgement, and not following the assessment guidance.' },
          {
            table: {
              head: ['Use', 'Usually safer if the brief allows help', 'Usually unsafe'],
              rows: [
                ['Planning', 'Asking for a list of questions you might research', 'Submitting the AI outline as your essay plan without your own thinking'],
                ['Language', 'A spelling or grammar check that does not rewrite the argument', 'Letting the tool rewrite most of the draft'],
                ['Sources', 'Using the tool to suggest search terms, then reading the real sources', 'Citing the AI tool, or citing a paper you never opened'],
                ['Submission', 'Declaring a permitted use in the form the brief asks for', 'Pasting AI paragraphs into the file you hand in'],
              ],
            },
          },
        ],
      },
      {
        id: 'how-to-use-it',
        heading: 'How can you use an AI tool without handing in its words?',
        blocks: [
          { p: 'Sheffield says do not copy and paste generative AI output into your work. Use an output to inform further research and thinking. Do not use those outputs as sources, and do not cite the tool, because the content is not reliable and often cannot be retrieved later. Oxford says the same in different words: cross-check every AI output against established sources.' },
          {
            steps: [
              'Read the brief. Write down what AI use, if any, is allowed for this assessment.',
              'Do the thinking yourself first: the question, the claim, and the sources you will actually read.',
              'If a tool is allowed, use it for a narrow job, such as a spelling check or a list of search terms.',
              'Check every fact, quotation and reference against the original source. Throw away anything you cannot verify.',
              'Write the submission in your own words. If the brief asks you to declare AI use, declare it in that form.',
              'Keep a short note of what you asked and what you used, in case a marker asks how the work was made.',
            ],
          },
          {
            example: {
              title: 'Example: a literature search, not a literature review',
              lines: [
                '**The task:** find sources on recorded lectures and first-year attendance.',
                '**Unsafe:** paste “write my literature review” and submit the answer.',
                '**Safer, if the brief allows help:** ask for search terms, then search the library yourself, read the papers, and write the review from your notes.',
                '**Still required:** if the brief bans AI, do not use the tool even for search terms. Ask the tutor.',
              ],
            },
          },
          { p: 'This example is made up for teaching. It is not a real student’s work. For the writing itself, see our guide on [how to structure a literature review](/blogs/how-to-structure-a-literature-review).' },
        ],
      },
      {
        id: 'declare-and-privacy',
        heading: 'Do you have to declare AI use, and what should you not paste in?',
        blocks: [
          { p: 'If the brief allows AI and asks for a declaration, declare it. Sheffield says you will not be penalised for declaring a use that the guidance allows. Declaring a use that the brief did not allow does not make that use safe. Oxford asks for a formal declaration of any permitted use, in the format the assessment setter gives.' },
          { p: 'Sheffield also says not to put personal, private or confidential information into prompts. Oxford warns that third-party tools may not meet university security rules, and that unpublished or confidential material should not be uploaded. That includes other people’s data, interview recordings and draft exam answers.' },
          { p: 'Sheffield and UCL both say they do not use generative AI detectors when marking. A marker who asks how you wrote the work is not automatically accusing you. You should still be able to explain the argument in your own words.' },
        ],
      },
      {
        id: 'how-we-can-help',
        heading: 'How can Assignment Solution help without doing the assessed work?',
        blocks: [
          { p: 'We can explain a brief, help you plan, and give feedback on a draft you wrote. We do not write assessed work, rewrite a submission with AI, or help anyone hide AI use. Our [academic integrity policy](/academic-integrity) states those limits. If you need language checked after the argument is finished, see [academic proofreading](/academic-proofreading) and [proofreading vs editing](/blogs/proofreading-vs-editing).' },
        ],
      },
      {
        id: 'sources',
        heading: 'Sources',
        blocks: [
          { p: 'These pages were read on 2 January 2027. Rules change, and they differ by university and by assessment. Follow your own brief if it disagrees with this guide.' },
          { p: 'University of Sheffield, “Generative AI and academic integrity”: [sheffield.ac.uk](https://sheffield.ac.uk/study-skills/assessment/academic-integrity/ai-and-academic-integrity). UCL, “Engaging with Generative AI in your education and assessment”: [ucl.ac.uk](https://www.ucl.ac.uk/study/current-students/exams-and-assessments/assessment-success-guide/engaging-generative-ai-your-education-and-assessment). University of Oxford, “Guidance on safe and responsible use of GenAI”: [ox.ac.uk](https://www.ox.ac.uk/students/life/it/genai-tools/guidance-on-safe-and-responsible-use-of-genai).' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use ChatGPT to write my assignment if I rewrite it?', a: 'Only if your brief allows that use. Sheffield says do not copy and paste generative AI output into your work. UCL says the final submission must still be substantially your own. If the brief is silent, ask the module tutor.' },
      { q: 'Do I have to declare AI use?', a: 'If your university or brief asks for a declaration, yes. Oxford asks for a formal declaration of any permitted use. Declaring a banned use does not make it allowed.' },
      { q: 'Can I cite ChatGPT as a source?', a: 'Sheffield says generative AI outputs should not be used as sources and should not be cited, because they are not reliable and often cannot be retrieved later. Find and read the original source.' },
      { q: 'Is a grammar checker allowed?', a: 'UCL says using a tool to check grammar or spelling is usually appropriate if it is not rewriting a large part of the work. Your brief can still ban all AI tools. Check it.' },
      { q: 'Will the university run an AI detector?', a: 'Sheffield and UCL both say they do not use generative AI detectors when marking. A marker may still ask you to explain your work.' },
    ],
  },
  {
    slug: 'how-to-structure-a-research-argument',
    title: 'How to Structure a Research Argument Without Losing the Reader',
    seoTitle: 'How to Structure a Research Argument, With Examples',
    seoDescription:
      'Learn how to structure a research argument: turn a topic into a claim, build an evidence ladder, handle counterarguments and conclude. With worked examples.',
    date: '2025-11-12',
    updated: '2026-12-31',
    category: 'Writing Craft',
    author: 'Assignment Solution Editorial',
    excerpt:
      'A practical framework for moving from topic interest to a defensible claim, evidence ladder, and closing implication.',
    sections: [
      {
        id: 'what-is-the-structure',
        heading: 'What is the structure of a research argument?',
        blocks: [
          { p: 'A research argument has five parts: a claim that someone could disagree with, two to four reasons that support it, evidence for each reason, a fair response to the strongest objection, and a conclusion that says what follows if the claim is accepted. Everything in the paper should serve one of those five parts.' },
          { p: 'Many students begin with a topic and never arrive at an argument. The difference is simple: a topic names a field, while an argument stakes a claim within it. If your reader finishes the introduction and cannot say what you are trying to prove, the structure has already slipped.' },
          {
            table: {
              head: ['Part', 'The question it answers', 'Where it usually sits'],
              rows: [
                ['Claim', 'What are you arguing?', 'End of the introduction'],
                ['Reasons', 'Why should anyone believe it?', 'First sentence of each main section or paragraph'],
                ['Evidence', 'What shows that the reason holds?', 'Middle of the paragraph'],
                ['Counterargument', 'What would a careful critic say?', 'Before the conclusion, or next to the reason it challenges'],
                ['Implication', 'What changes if you are right?', 'Conclusion'],
              ],
            },
          },
        ],
      },
      {
        id: 'topic-to-claim',
        heading: 'How do you turn a topic into a claim?',
        blocks: [
          { p: 'Narrow the topic to one question, answer the question in a single sentence, then test whether a reasonable person could disagree with that answer. If nobody could, you have a fact or a description, not a claim. Add a limit, such as a group, place or period, so the claim is small enough to support.' },
          { p: 'Here is the same idea moving through each stage. The subject is only an illustration; use the pattern with your own material.' },
          {
            table: {
              head: ['Stage', 'Example', 'Problem or strength'],
              rows: [
                ['Topic', 'Remote learning at university', 'Names a field but says nothing about it'],
                ['Question', 'How do recorded lectures affect first-year students?', 'Focused, but not yet a position'],
                ['Weak claim', 'Recorded lectures have advantages and disadvantages.', 'Nobody would disagree, so there is nothing to prove'],
                ['Working claim', 'Recorded lectures help first-year students most when they are used for review rather than as a replacement for attending.', 'Specific, limited and open to challenge'],
              ],
            },
          },
          { p: 'Your claim can change as you read. Treat the first version as a working claim, and rewrite it when the evidence points somewhere else. Changing the claim to fit the evidence is good research; hiding the evidence that does not fit is not.' },
        ],
      },
      {
        id: 'evidence-ladder',
        heading: 'What is an evidence ladder?',
        blocks: [
          { p: 'An evidence ladder is a one-page plan that puts your claim at the top, the reasons that hold it up beneath, and the strongest source you have under each reason. It shows you gaps before you draft: a reason with no source needs more reading, and a source with no reason may not belong in the paper.' },
          {
            example: {
              title: 'Example ladder',
              lines: [
                '**Claim:** Recorded lectures help first-year students most when used for review.',
                '**Reason 1:** Review lets students return to the parts they did not follow. *Evidence needed:* a study of how students use recordings.',
                '**Reason 2:** Replacing attendance removes the chance to ask questions. *Evidence needed:* research on participation or attendance.',
                '**Reason 3:** First-year students are still learning how to take notes. *Evidence needed:* research on the move to university study.',
                '**Objection:** Some students cannot attend because of work, illness or caring duties. *Response:* limit the claim to students who have a real choice.',
              ],
            },
          },
          { p: 'Try reading only the claim and the reasons aloud, joined by the word "because". If the sentence makes sense, the structure is sound. If it does not, fix the plan now, while it is one page and not three thousand words.' },
        ],
      },
      {
        id: 'body-paragraph',
        heading: 'How should each body paragraph be built?',
        blocks: [
          { p: 'Open with the reason, present the evidence, explain how that evidence supports the claim, then link to the next step. The explanation matters most, because evidence does not speak for itself. A paragraph that ends on a quotation leaves the reader to do the work that you are being marked on.' },
          {
            steps: [
              '**Point.** State one reason in your own words. Avoid opening with "Smith says".',
              '**Evidence.** Give the finding, example or short quotation, with a citation.',
              '**Explanation.** Say what the evidence shows and why it matters for the claim.',
              '**Link.** Connect back to the claim, or forward to the next reason.',
            ],
          },
          {
            example: {
              title: 'Before and after (written for this guide)',
              lines: [
                '**Before:** Many students use recorded lectures. Recordings are useful. Some students stop attending. This is an important issue for universities.',
                '**After:** Recordings are most useful as a second look. A student who has already attended knows which ten minutes caused trouble and can return to them, while a student who starts with the recording has to find the difficulty alone. The value of the recording therefore depends on what came before it, which is why review and replacement should be judged separately.',
              ],
            },
          },
          { p: 'The first version lists four true statements. The second makes one point and explains it. In a real paper, the second version would also cite a source for how students use recordings.' },
        ],
      },
      {
        id: 'counterargument',
        heading: 'Where does the counterargument go?',
        blocks: [
          { p: 'Put the counterargument where the reader is most likely to think of it. If it challenges one reason, answer it beside that reason. If it challenges the whole claim, give it a section before the conclusion. State the objection in its strongest fair form, then show why your claim survives or where it needs a limit.' },
          { p: 'There are three honest ways to respond:' },
          {
            list: [
              '**Rebut it:** show that the objection rests on weak evidence or a mistaken assumption.',
              '**Limit your claim:** accept that the objection is right in some cases, and say which ones.',
              '**Outweigh it:** accept the point, then explain why your reasons matter more for this question.',
            ],
          },
          { p: 'Limiting the claim is not a defeat. A careful claim that holds is stronger than a broad one that a marker can break with a single example.' },
        ],
      },
      {
        id: 'introduction-and-conclusion',
        heading: 'What should the introduction and conclusion do?',
        blocks: [
          { p: 'The introduction gives just enough context to make the claim feel necessary, then states the claim and the route the paper will take. The conclusion says what changes if the claim is accepted. A good conclusion is a consequence, not a parade of summaries, and it should not introduce new evidence.' },
          {
            example: {
              title: 'Two ways to end the same paper',
              lines: [
                '**Summary only:** This essay has discussed recorded lectures, attendance and note-taking.',
                '**Consequence:** If recordings work best as review, then advice to first-year students should explain how to use them after a lecture, not simply announce that they exist.',
              ],
            },
          },
        ],
      },
      {
        id: 'check-your-draft',
        heading: 'How can you check the structure of a finished draft?',
        blocks: [
          { p: 'Make a reverse outline: write one short line beside every paragraph saying what it does for the claim. Then read only those lines. Paragraphs that share a line can be merged, paragraphs with no clear line can be cut, and a jump between two lines shows where a transition or a missing reason belongs.' },
          {
            list: [
              'Can you underline one sentence that states the claim?',
              'Does each paragraph open with a point and not a source?',
              'Does every piece of evidence have an explanation after it?',
              'Is the strongest objection answered fairly?',
              'Does the conclusion go further than the introduction?',
            ],
          },
          { p: 'If you want a second reader, our [research paper guidance](/research-paper-guidance) helps you plan and test your own argument, and [academic editing](/academic-editing) gives feedback on the clarity and flow of a draft you have already written. If the paper also needs a review of earlier studies, see our guide on [how to structure a literature review](/blogs/how-to-structure-a-literature-review).' },
        ],
      },
    ],
    faqs: [
      { q: 'How many reasons does a research argument need?', a: 'Two to four well-supported reasons are enough for most essays and short papers. If you have more, check whether some are really evidence for the same reason. A few reasons explained fully are more convincing than a long list that is only mentioned.' },
      { q: 'What is the difference between a thesis statement and a claim?', a: 'The claim is the position you are arguing for. The thesis statement is the sentence or two in the introduction where you state that claim, often with a hint of the reasons to come. In a short essay the two are nearly the same thing.' },
      { q: 'Can I use "I" in a research argument?', a: 'It depends on your subject and department. Some disciplines accept "I argue that", while others prefer "this paper argues that". Check your assignment brief or style guide, ask your tutor if it is unclear, and then stay consistent throughout.' },
      { q: 'What if my evidence does not support my claim?', a: 'Change the claim. You can narrow it, add a condition or reverse it. A paper that explains why the evidence was mixed is stronger than one that leaves out the results that do not fit.' },
    ],
  },
  {
    slug: 'time-management-for-thesis-season',
    title: 'Time Management for Thesis Season: A Calm Two-Week Cadence',
    seoDescription:
      'A calm two-week thesis schedule: separate drafting from feedback days, plan 90-minute blocks, keep a revision backlog and recover when you fall behind.',
    date: '2026-02-03',
    updated: '2026-12-31',
    category: 'Productivity',
    author: 'Assignment Solution Editorial',
    excerpt:
      'Protect deep work, schedule feedback loops, and keep revisions from swallowing your calendar during thesis season.',
    sections: [
      {
        id: 'how-to-manage-time',
        heading: 'How do you manage your time when writing a thesis?',
        blocks: [
          { p: 'Work in repeating two-week cycles. Spend most days in the first week drafting one section, then use the second week for feedback, revision and references. Give each work block a single goal, keep corrections in a backlog instead of fixing them mid-draft, and leave at least one empty slot each week for whatever slips.' },
          { p: 'Thesis season fails when everything feels equally urgent. A new paragraph, a supervisor comment and a broken reference all ask for attention at once, and the smallest job usually wins because it is the easiest to finish. A cadence decides in advance which kind of work belongs to which day.' },
        ],
      },
      {
        id: 'creation-and-response-days',
        heading: 'What are creation days and response days?',
        blocks: [
          { p: 'Creation days are for making new material: drafting, analysing and planning. Response days are for reacting to material that already exists: supervisor comments, citations, formatting and email. Keeping them apart protects your best hours, because drafting needs long attention while most response work can be done in short pieces.' },
          {
            table: {
              head: ['', 'Creation day', 'Response day'],
              rows: [
                ['Main work', 'Drafting, analysis, outlining', 'Comments, citations, captions, email'],
                ['Best block length', 'About 90 minutes', '25 to 45 minutes'],
                ['Good daily goal', 'One section in rough form', 'One batch of similar fixes finished'],
                ['What to avoid', 'Inbox, formatting, perfecting sentences', 'Starting a new chapter'],
              ],
            },
          },
          { p: 'If you work or have caring duties, use half days or single evenings instead. The rule is the same: decide which kind of session it is before you sit down.' },
        ],
      },
      {
        id: 'two-week-plan',
        heading: 'What does a two-week thesis schedule look like?',
        blocks: [
          { p: 'A two-week schedule has about five drafting days, one feedback point, three or four revision days and planned rest. The example below is for a student working on one chapter section. Treat it as a template, not a rule: move the days to fit your supervisor meetings, classes and job.' },
          {
            table: {
              head: ['Day', 'Focus', 'Finished when'],
              rows: [
                ['Week 1, Monday', 'Outline the section and collect sources', 'Each heading has one line saying what it must show'],
                ['Tuesday to Thursday', 'Draft, two blocks a day', 'A rough version exists from start to end'],
                ['Friday', 'Fill gaps and send for feedback', 'The draft is sent with two or three specific questions'],
                ['Weekend', 'Rest, plus one catch-up slot if needed', 'Nothing is carried over in your head'],
                ['Week 2, Monday', 'Draft the next small section while you wait', 'Rough notes or a first page exist'],
                ['Tuesday', 'Sort comments into the backlog', 'Every comment has a next action'],
                ['Wednesday to Thursday', 'Revise: argument first, sentences second', 'The large comments are answered'],
                ['Friday', 'References, captions, backup and planning', 'The next cycle has one named goal'],
              ],
            },
          },
          { p: 'Your supervisor may need longer than a weekend to reply. Ask at the start of term how much notice they need, then shift the feedback day to match. While you wait, draft something that does not depend on the answer.' },
        ],
      },
      {
        id: 'ninety-minute-blocks',
        heading: 'How do you use a 90-minute writing block?',
        blocks: [
          { p: 'Choose one goal you can see on the page, remove the obvious distractions, write for most of the block, and use the last five minutes to leave yourself a note. "Work on chapter two" is too vague to finish. "Draft three paragraphs on how the sample was chosen" tells you when to stop.' },
          {
            steps: [
              '**First 5 minutes:** read your last note and write the goal at the top of the page.',
              '**Next 75 minutes:** draft. When you hit a missing fact, type [CHECK] and keep going.',
              '**Next 5 minutes:** move any problems you noticed to the backlog.',
              '**Last 5 minutes:** write the first thing to do next time.',
            ],
          },
          { p: 'Some writers like to stop in the middle of a sentence, because an unfinished line is easier to restart than a blank page. If 90 minutes is too long at first, start with 45 and build up.' },
        ],
      },
      {
        id: 'revision-backlog',
        heading: 'What is a revision backlog?',
        blocks: [
          { p: 'A revision backlog is a single list of everything that needs fixing, kept outside the draft. You add to it while writing and work through it on response days, grouping similar jobs together. It stops small corrections from interrupting your drafting, and it means that no supervisor comment gets lost in an email thread.' },
          {
            table: {
              head: ['Issue', 'Where', 'Type', 'Priority'],
              rows: [
                ['Supervisor: explain why interviews were chosen', 'Chapter 3', 'Argument', 'High'],
                ['Two sections make the same point', 'Chapter 2', 'Structure', 'High'],
                ['Page number missing for a quotation', 'Chapter 2', 'Reference', 'Medium'],
                ['Table captions use two styles', 'Chapters 3 and 4', 'Format', 'Low'],
              ],
            },
          },
          { p: 'Work from the top. Argument and structure changes can delete whole paragraphs, so correcting commas in those paragraphs first is wasted effort. Leave [proofreading](/academic-proofreading) until the content has stopped moving.' },
        ],
      },
      {
        id: 'falling-behind',
        heading: 'What should you do when you fall behind?',
        blocks: [
          { p: 'Reduce the scope before you add hours. List what is left, mark what the thesis cannot pass without, and rebuild the next two weeks around those items only. Then tell your supervisor early, with a short plan attached. A new date with a plan is easier to support than silence followed by a missed deadline.' },
          {
            list: [
              '**Behind by a day or two:** use the catch-up slot and leave the plan alone.',
              '**Behind by a week:** drop one low-priority item and move the feedback date.',
              '**Behind by more than one cycle:** meet your supervisor and agree what can be cut or reordered.',
              '**Ill or facing a crisis:** ask your department about extensions or mitigating circumstances as soon as you can, because these usually have their own deadlines.',
            ],
          },
          {
            example: {
              title: 'Example message to a supervisor',
              lines: [
                'Dear Dr [name], I am about a week behind on Chapter 3. The method section is drafted, and the analysis is not. I plan to send the full chapter on [date] instead of [date], and I have moved the formatting work to the following week. Could we use our next meeting to check whether the analysis plan is realistic?',
              ],
            },
          },
        ],
      },
      {
        id: 'final-weeks',
        heading: 'What should you leave time for at the end?',
        blocks: [
          { p: 'Keep the final cycle free of new writing. Use it for a full read-through, reference checks, formatting, proofreading and the submission process itself. These jobs look small, but they depend on each other: page numbers change after formatting, the contents page changes after that, and printing or uploading can fail on the day.' },
          {
            list: [
              'Read the whole thesis once in order, without editing, and note only the large problems.',
              'Match every in-text citation to the reference list, and the reverse. Our guide to [citation styles](/blogs/citation-styles-explained) shows what to look for.',
              'Check your department\'s rules on margins, word count, file type and declaration pages.',
              'Keep dated backups in at least two places, and open one to make sure it works.',
              'Aim to submit at least a day before the deadline.',
            ],
          },
          { p: 'If you want regular support with your own project, our [thesis and dissertation guidance](/thesis-dissertation-guidance) can be timed around your response days, so that feedback arrives when you have room to use it. For the review chapter itself, see our guide on [how to structure a literature review](/blogs/how-to-structure-a-literature-review).' },
        ],
      },
    ],
    faqs: [
      { q: 'How many hours a day should I work on my thesis?', a: 'There is no single right number. Two focused 90-minute blocks on a drafting day are a realistic starting point for many students. Track what you finish for two weeks, then plan from your own record instead of an ideal.' },
      { q: 'Should I write the thesis chapters in order?', a: 'You do not have to. Many students draft the method or literature review first and write the introduction last, because the introduction is easier once the findings are known. Agree the order with your supervisor so that feedback stays useful.' },
      { q: 'How do I stop editing while I draft?', a: 'Give the corrections somewhere else to go. Type a marker such as [CHECK] in the text, add the issue to your revision backlog, and carry on. Knowing that a response day is already planned makes it easier to leave a rough sentence alone.' },
      { q: 'How often should I send work to my supervisor?', a: 'Follow whatever your department or supervisor has agreed with you. If nothing is fixed, suggest one section every two weeks and ask how much reading time they need. Shorter pieces with specific questions tend to get more useful comments than a whole chapter with none.' },
    ],
  },
  {
    slug: 'citation-styles-explained',
    title: 'APA, MLA, Harvard, Chicago: Choosing and Using Citation Styles',
    seoTitle: 'APA vs MLA vs Harvard vs Chicago: Styles Compared',
    seoDescription:
      'Compare APA, MLA, Harvard and Chicago citation styles with side-by-side book and journal examples, et al. rules, common mistakes and a final checklist.',
    date: '2026-04-18',
    updated: '2026-12-27',
    category: 'Referencing',
    author: 'Assignment Solution Editorial',
    excerpt:
      'A student-friendly comparison of the major citation styles, with the same source shown in each and tips for staying consistent.',
    sections: [
      {
        id: 'which-style',
        heading: 'Which citation style should you use?',
        blocks: [
          { p: 'Use the style named in your assignment brief or department handbook, even if another one is common in your field. If nothing is specified, ask your tutor. As a general guide, APA is common in psychology, education and the social sciences, MLA in literature and languages, Chicago in history, and Harvard across many UK and Australian universities.' },
          { p: 'Citation styles are not arbitrary. Each one puts forward the detail its readers care about most. Author and date styles show how recent the research is. MLA points to the exact page, because close reading depends on it. Chicago notes leave room for archives and unusual sources without crowding the sentence.' },
          {
            table: {
              head: ['Style', 'Often used in', 'In-text form', 'List is called'],
              rows: [
                ['APA (7th edition)', 'Psychology, education, social sciences', 'Author and year', 'References'],
                ['MLA (9th edition)', 'Literature, languages, humanities', 'Author and page', 'Works Cited'],
                ['Harvard', 'Many subjects, especially in the UK and Australia', 'Author and year', 'Usually Reference list'],
                ['Chicago notes and bibliography', 'History and the arts', 'Numbered footnote or endnote', 'Bibliography'],
                ['Chicago author-date', 'Sciences and social sciences', 'Author and year', 'References'],
              ],
            },
          },
        ],
      },
      {
        id: 'journal-article-example',
        heading: 'How does the same journal article look in each style?',
        blocks: [
          { p: 'The facts stay the same in every style: author, year, article title, journal, volume, issue, pages and DOI. What changes is the order, the punctuation, the capital letters and the use of italics or quotation marks. The article below is invented so that you can compare the patterns. Do not cite it.' },
          {
            table: {
              head: ['Style', 'Reference list entry', 'In the text'],
              rows: [
                ['APA 7', 'Khan, S., & Reed, D. (2023). Sleep and exam revision in first-year students. *Journal of Study Skills*, *12*(3), 45–60. https://doi.org/xxxxx', '(Khan & Reed, 2023, p. 47)'],
                ['MLA 9', 'Khan, Sara, and Daniel Reed. “Sleep and Exam Revision in First-Year Students.” *Journal of Study Skills*, vol. 12, no. 3, 2023, pp. 45-60, https://doi.org/xxxxx.', '(Khan and Reed 47)'],
                ['Harvard', 'Khan, S. and Reed, D. (2023) ‘Sleep and exam revision in first-year students’, *Journal of Study Skills*, 12(3), pp. 45–60. Available at: https://doi.org/xxxxx.', '(Khan and Reed, 2023, p. 47)'],
                ['Chicago bibliography', 'Khan, Sara, and Daniel Reed. “Sleep and Exam Revision in First-Year Students.” *Journal of Study Skills* 12, no. 3 (2023): 45–60. https://doi.org/xxxxx.', 'Footnote number'],
              ],
            },
          },
          { p: 'The matching Chicago footnote would read: 1. Sara Khan and Daniel Reed, “Sleep and Exam Revision in First-Year Students,” *Journal of Study Skills* 12, no. 3 (2023): 47, https://doi.org/xxxxx. Notice that the first name comes first, commas replace full stops, and the note gives the page you used instead of the full range.' },
        ],
      },
      {
        id: 'book-example',
        heading: 'How do you reference a book in each style?',
        blocks: [
          { p: 'A book entry needs the author, year, title, edition if it is not the first, and publisher. Titles are in italics in all four styles. APA and most Harvard versions use sentence case, while MLA and Chicago capitalise the main words. This book is also invented for comparison.' },
          {
            table: {
              head: ['Style', 'Reference list entry'],
              rows: [
                ['APA 7', 'Malik, O. (2021). *Writing for university* (2nd ed.). Northgate Press.'],
                ['MLA 9', 'Malik, Omar. *Writing for University*. 2nd ed., Northgate Press, 2021.'],
                ['Harvard', 'Malik, O. (2021) *Writing for university*. 2nd edn. Northgate Press.'],
                ['Chicago bibliography', 'Malik, Omar. *Writing for University*. 2nd ed. Northgate Press, 2021.'],
              ],
            },
          },
          { p: 'Older guides include the place of publication, as in “London: Northgate Press”. The 18th edition of the Chicago Manual no longer requires it for most modern books, and recent Harvard guidance has dropped it too. Some departments still ask for it, so check your own handbook.' },
        ],
      },
      {
        id: 'why-harvard-varies',
        heading: 'Why do Harvard references look different at each university?',
        blocks: [
          { p: 'Harvard is a family of author and date styles, not one official manual. Universities publish their own versions, so brackets, commas and capital letters can differ between two correct guides. Many UK universities follow *Cite Them Right*, but you should use the version your department links to and not mix it with examples from another website.' },
          { p: 'This also affects reference software. “Harvard” in a citation tool may not be your university\'s Harvard. Choose the closest option, format one book and one article, and compare both with your department\'s guide before you cite fifty sources.' },
        ],
      },
      {
        id: 'et-al',
        heading: 'When do you use “et al.”?',
        blocks: [
          { p: '“Et al.” means “and others” and shortens a long list of authors. In the text, APA, MLA and Chicago use it for three or more authors, while many Harvard guides start at four. The full list at the end follows different rules, so shortening an in-text citation does not mean shortening the reference entry.' },
          {
            table: {
              head: ['Style', 'In the text or note', 'In the final list'],
              rows: [
                ['APA 7', 'Three or more authors', 'Name up to 20 authors'],
                ['MLA 9', 'Three or more authors', 'Three or more: first author, then et al.'],
                ['Harvard', 'Often four or more; check your guide', 'Varies by university'],
                ['Chicago 18', 'Three or more authors', 'Name up to six; for more, list three, then et al.'],
              ],
            },
          },
          { p: 'There is a full stop after “al” because it is an abbreviation. There is no full stop after “et”, which is a complete Latin word.' },
        ],
      },
      {
        id: 'common-mistakes',
        heading: 'What are the most common referencing mistakes?',
        blocks: [
          { p: 'The most common problem is inconsistency: two entries of the same type formatted in different ways. After that come sources cited in the text but missing from the list, quotations without page numbers, and details copied from a citation generator without checking. All of these can be found with one slow pass through the finished paper.' },
          {
            example: {
              title: 'Before and after in APA 7',
              lines: [
                '**Before:** Khan, Sara and Reed D. 2023, Sleep And Exam Revision In First-Year Students. Journal of Study Skills. Vol 12 (3) p.45-60',
                '**After:** Khan, S., & Reed, D. (2023). Sleep and exam revision in first-year students. *Journal of Study Skills*, *12*(3), 45–60. https://doi.org/xxxxx',
                '**What changed:** initials instead of first names, an ampersand, the year in brackets, sentence case for the article title, italics for the journal and volume, no “Vol” or “p.”, and the DOI added.',
              ],
            },
          },
          {
            list: [
              '**Paraphrasing without a citation.** Ideas need a source even when the words are your own.',
              '**Citing a source you have not read.** If you found it quoted elsewhere, cite the work you read and make that clear.',
              '**Trusting generated references.** Citation tools and AI tools can get details wrong, and AI tools can invent sources. Open every source and check it.',
              '**Mixing two styles.** An MLA page number inside an APA citation is easy to miss when notes come from different places.',
            ],
          },
        ],
      },
      {
        id: 'stay-consistent',
        heading: 'How do you keep references consistent in a long paper?',
        blocks: [
          { p: 'Build the reference list as you write, not at the end. Each time you cite a source, add its full entry immediately, using one reference manager or one master list. Create a correct model entry for each source type, copy its pattern every time, and leave a separate session for checking before you submit.' },
          {
            steps: [
              'Find your department\'s guide and note the style, edition or version it uses.',
              'Make one checked model for each type: book, chapter, journal article and web page.',
              'Save the DOI, page numbers and access date while the source is still open.',
              'Search the finished paper for each author in the list. Remove entries you never cite.',
              'Go through the text the other way, and confirm that every citation has an entry.',
              'Read the list once for punctuation only, one source type at a time.',
            ],
          },
          { p: 'For more APA patterns, see our [APA 7 referencing guide](/blogs/apa-7-referencing-guide), which has 30 examples. For other styles and source types, go to the publishers of the styles: [APA Style](https://apastyle.apa.org/style-grammar-guidelines/references/examples/journal-article-references), the [MLA Style Center](https://style.mla.org/works-cited/citations-by-format/), the [Chicago citation guide](https://www.chicagomanualofstyle.org/tools_citationguide.html) and [Cite Them Right](https://www.citethemrightonline.com/).' },
          { p: 'If you would like someone to check your own reference list, see our [referencing and formatting](/referencing-formatting) support. For a final language check at the same time, see [academic proofreading](/academic-proofreading).' },
        ],
      },
    ],
    faqs: [
      { q: 'Is Harvard the same as APA?', a: 'No. Both use the author and year in the text, so they look alike, but the punctuation and reference list rules are different. APA has one official manual, while Harvard varies between universities. Follow whichever one your department names.' },
      { q: 'What is the difference between a reference list and a bibliography?', a: 'A reference list contains only the sources you cited in the text. A bibliography can also include works you read but did not cite. Usage varies, and Chicago calls its list a bibliography, so check what your brief asks for.' },
      { q: 'Do I need a page number when I paraphrase?', a: 'It depends on the style. APA requires a page number for direct quotations and treats it as optional for paraphrases. MLA normally gives the page for both when the source has page numbers. Many Harvard guides recommend one when you refer to a specific passage.' },
      { q: 'How do I cite a source with no date?', a: 'APA uses "n.d." in place of the year, and many Harvard guides write "no date". In MLA you can leave the date out and add the date you accessed the page. Check first that the date is not simply at the bottom of the page.' },
    ],
  },
  {
    slug: 'apa-7-referencing-guide',
    title: 'APA 7 Referencing Guide With 30 Examples',
    seoTitle: 'APA 7 Referencing Guide With 30 Examples',
    seoDescription:
      'See 30 APA 7 examples: in-text citations, journal articles, books, web pages, reports, theses, videos and AI chats, plus what to do when details are missing.',
    date: '2026-12-30',
    category: 'Referencing',
    author: 'Assignment Solution Editorial',
    excerpt:
      'Thirty numbered APA 7 patterns for citations and reference list entries, with rules for missing authors, dates and DOIs.',
    sections: [
      {
        id: 'how-apa-7-works',
        heading: 'How does APA 7 referencing work?',
        blocks: [
          { p: 'APA 7 uses two linked parts. A short citation in the text gives the author and year, such as (Malik, 2021), and a full entry in the reference list tells the reader how to find that source. Every work you cite needs both parts, except personal communications such as private emails, which appear only in the text.' },
          { p: 'Almost every entry answers four questions in the same order: who made it, when, what it is called and where it can be found. Once you can see those four parts, you can build an entry for a source that no guide lists.' },
          {
            table: {
              head: ['Part', 'What to write', 'Example'],
              rows: [
                ['Author', 'Surname, then initials, or the name of the organisation', 'Malik, O.'],
                ['Date', 'Year in brackets, with the month and day for web pages, news, videos and posts', '(2021).'],
                ['Title', 'Sentence case: capitals for the first word, the first word after a colon, and names', '*Writing for university*.'],
                ['Source', 'Publisher, journal or website, then the DOI or URL', 'Northgate Press.'],
              ],
            },
          },
          { p: 'We made up all the sources in this guide so that the patterns are easy to compare. Copy the pattern, not the source. The letters “xxxxx” stand for the rest of a real DOI, and example.com stands for a real web address.' },
        ],
      },
      {
        id: 'in-text-citations',
        heading: 'How do you write in-text citations in APA 7?',
        blocks: [
          { p: 'Put the author\'s surname and the year in brackets, separated by a comma, or name the author in your sentence and put only the year in brackets. Use both names for two authors and “et al.” for three or more. Add a page number whenever you quote the exact words of a source.' },
          {
            table: {
              head: ['Example', 'In brackets', 'In your sentence'],
              rows: [
                ['1. One author', '(Malik, 2021)', 'Malik (2021) argued that…'],
                ['2. Two authors', '(Khan & Reed, 2023)', 'Khan and Reed (2023) found that…'],
                ['3. Three or more authors', '(Osei et al., 2024)', 'Osei et al. (2024) reported that…'],
                ['4. Organisation with a short name', 'First time: (Northgate Study Council [NSC], 2022). After that: (NSC, 2022)', 'First time: The Northgate Study Council (NSC, 2022) advised that…'],
                ['5. Direct quotation', '“Plan the paragraph before the sentence” (Malik, 2021, p. 14)', 'Malik (2021) told students to “plan the paragraph before the sentence” (p. 14)'],
                ['6. Source quoted in another source', '(Reed, 1998, as cited in Khan, 2022)', 'Reed (1998, as cited in Khan, 2022) suggested that…'],
              ],
            },
          },
          { p: 'Notice the small change in example 2. APA uses “&” inside brackets and “and” in your own sentence. In example 6, only Khan goes in the reference list, because that is the work you read. If you can get hold of the original, read it and cite it directly.' },
          { p: 'A quotation of 40 words or more goes in an indented block without quotation marks. To cite several works at once, put them in alphabetical order with semicolons between them: (Khan & Reed, 2023; Malik, 2021).' },
        ],
      },
      {
        id: 'articles',
        heading: 'How do you reference journal, magazine and newspaper articles?',
        blocks: [
          { p: 'Give the authors, date, article title, publication name, volume, issue, pages and DOI. The article title is in plain text and sentence case. The name of the journal, magazine or newspaper is in italics and keeps its capitals. The volume number is in italics too, but the issue number in brackets is not.' },
          {
            table: {
              head: ['Example', 'Reference list entry', 'In the text'],
              rows: [
                ['7. Journal article with a DOI', 'Khan, S., & Reed, D. (2023). Sleep and exam revision in first-year students. *Journal of Study Skills*, *12*(3), 45–60. https://doi.org/xxxxx', '(Khan & Reed, 2023)'],
                ['8. Journal article with an article number', 'Osei, K., Lind, M., & Farooq, A. (2024). Peer feedback in large classes. *Learning Research Online*, *8*(1), Article 104. https://doi.org/xxxxx', '(Osei et al., 2024)'],
                ['9. Journal article without a DOI', 'Grant, P. (2015). Note-taking by hand. *Classroom Review*, *31*(2), 12–19.', '(Grant, 2015)'],
                ['10. Magazine article', 'Lind, M. (2022, April). The return of the study group. *Campus Monthly*, *40*(4), 22–25.', '(Lind, 2022)'],
                ['11. Newspaper article online', 'Byrne, L. (2024, May 9). Libraries open later for exam season. *The Northgate Times*. https://www.example.com/libraries-exam-season', '(Byrne, 2024)'],
              ],
            },
          },
          { p: 'If you read example 9 in a library database, end the entry after the page numbers. Database names and links are normally left out, because other readers may not be able to open them. When an article has up to 20 authors, list every one in the entry, even though the citation in the text uses “et al.”' },
        ],
      },
      {
        id: 'books',
        heading: 'How do you reference books and chapters?',
        blocks: [
          { p: 'For a whole book, give the author, year, title in italics and publisher. Add the edition in brackets if it is not the first, and a DOI if there is one. For a chapter in an edited book, start with the person who wrote the chapter, then name the editors, the book and the chapter\'s pages.' },
          {
            table: {
              head: ['Example', 'Reference list entry', 'In the text'],
              rows: [
                ['12. Book', 'Farooq, A. (2019). *Reading research with confidence*. Northgate Press.', '(Farooq, 2019)'],
                ['13. Later edition', 'Malik, O. (2021). *Writing for university* (2nd ed.). Northgate Press.', '(Malik, 2021)'],
                ['14. Edited book', 'Grant, P., & Osei, K. (Eds.). (2020). *Teaching first-year students*. Harbour Academic.', '(Grant & Osei, 2020)'],
                ['15. Chapter in an edited book', 'Lind, M. (2020). Feedback that students use. In P. Grant & K. Osei (Eds.), *Teaching first-year students* (pp. 88–104). Harbour Academic.', '(Lind, 2020)'],
                ['16. Translated book', 'Rossi, E. (2018). *The quiet classroom* (L. Byrne, Trans.). Northgate Press. (Original work published 1962)', '(Rossi, 1962/2018)'],
              ],
            },
          },
          { p: 'APA 7 does not ask for the place of publication, so “London: Northgate Press” is a habit from older guides. In example 15 the editors\' initials come before their surnames, which is the opposite of the author position. That switch is easy to miss.' },
        ],
      },
      {
        id: 'web-pages',
        heading: 'How do you reference a website in APA 7?',
        blocks: [
          { p: 'Reference the page you used, not the whole website. Give the author, the full date, the page title in italics, the site name and the URL. Leave out the site name when it is the same as the author. Do not write “Available at”, and do not put a full stop after the link.' },
          {
            table: {
              head: ['Example', 'Reference list entry', 'In the text'],
              rows: [
                ['17. Page with a named author', 'Patel, R. (2023, September 14). *How to read a marking rubric*. Study Desk. https://www.example.com/marking-rubric', '(Patel, 2023)'],
                ['18. Page by an organisation', 'Northgate University Library. (2024, March 5). *How to plan a literature search*. https://www.example.com/literature-search', '(Northgate University Library, 2024)'],
                ['19. Page with no date', 'Northgate Study Council. (n.d.). *Preparing for a viva*. https://www.example.com/viva', '(Northgate Study Council, n.d.)'],
                ['20. Page with no author', '*How revision timetables work*. (2022, January 10). Study Desk. https://www.example.com/timetables', '(*How Revision Timetables Work*, 2022)'],
              ],
            },
          },
          { p: 'In example 20 the title moves into the author\'s place. It is in sentence case in the list and title case in the text. Before you decide that a page has no author, check whether the organisation that runs the site is responsible for it. If so, the organisation is the author.' },
          { p: 'You only need a retrieval date when a page is meant to change and is not archived, such as a live statistics page. In that case write “Retrieved December 30, 2026, from” before the URL.' },
        ],
      },
      {
        id: 'reports-theses-data',
        heading: 'How do you reference reports, theses, conference papers and data?',
        blocks: [
          { p: 'Treat these as works that stand alone, so the title is in italics. For theses, conference papers and data sets, add a short description in square brackets after the title to say what the source is. Then give the publisher, university, database or conference, followed by a DOI or URL if there is one.' },
          {
            table: {
              head: ['Example', 'Reference list entry', 'In the text'],
              rows: [
                ['21. Report by an organisation', 'Northgate Study Council. (2022). *Student study habits: Annual report 2022*. https://www.example.com/annual-report-2022', '(Northgate Study Council, 2022)'],
                ['22. Doctoral thesis from a database', 'Osei, K. (2021). *Group work in online degrees* (Publication No. 0000000) [Doctoral dissertation, Northgate University]. ProQuest Dissertations and Theses Global.', '(Osei, 2021)'],
                ['23. Unpublished master\'s thesis', 'Byrne, L. (2020). *Reading habits of part-time students* [Unpublished master\'s thesis]. Northgate University.', '(Byrne, 2020)'],
                ['24. Conference paper presented', 'Farooq, A., & Grant, P. (2023, June 14–16). *Teaching statistics without fear* [Paper presentation]. Northgate Teaching Conference, Leeds, United Kingdom.', '(Farooq & Grant, 2023)'],
                ['25. Data set', 'Northgate Study Council. (2023). *Library visits by month, 2018–2022* (Version 2) [Data set]. https://doi.org/xxxxx', '(Northgate Study Council, 2023)'],
              ],
            },
          },
          { p: 'If a report names individual people as its authors, put them first and give the organisation as the publisher. Example 24 is for a talk or paper presented at an event. A conference paper published in a journal follows the article pattern, and one published as a chapter in a book follows example 15.' },
        ],
      },
      {
        id: 'video-social-ai',
        heading: 'How do you reference videos, podcasts, social media and AI tools?',
        blocks: [
          { p: 'Start with the person or account responsible, add the full date, then say what the source is in square brackets, such as [Video] or [Film]. The platform or production company follows. For a video, the author is whoever uploaded it, even if someone else is speaking.' },
          {
            table: {
              head: ['Example', 'Reference list entry', 'In the text'],
              rows: [
                ['26. YouTube video', 'Study Desk. (2024, February 2). *Five ways to start an essay* [Video]. YouTube. https://www.example.com/video', '(Study Desk, 2024)'],
                ['27. Podcast episode', 'Patel, R. (Host). (2023, October 3). Beating exam nerves (No. 12) [Audio podcast episode]. In *The study hour*. Study Desk. https://www.example.com/podcast', '(Patel, 2023)'],
                ['28. Film', 'Rossi, E. (Director). (2017). *The last lecture hall* [Film]. Harbour Pictures.', '(Rossi, 2017)'],
                ['29. Social media post', 'Northgate University Library [@northgatelib]. (2024, May 1). *We are open until midnight during exams* [Post]. X. https://www.example.com/post', '(Northgate University Library, 2024)'],
                ['30. AI chat', 'OpenAI. (2026, October 8). *Revision plan for statistics* [Generative AI chat]. ChatGPT. https://www.example.com/shared-chat', '(OpenAI, 2026)'],
              ],
            },
          },
          { p: 'For a social media post, use up to the first 20 words as the title. For a quotation from a video or podcast, give a time instead of a page number: (Study Desk, 2024, 1:35).' },
          { p: 'Example 30 follows the format APA published in 2025. Many older guides show an earlier version with “[Large language model]”. A correct reference does not mean that you were allowed to use the tool, so check your university\'s AI policy first. Do not use an AI answer as proof of a fact. Find the original source, read it and cite that.' },
        ],
      },
      {
        id: 'missing-details',
        heading: 'What do you do when author, date or page details are missing?',
        blocks: [
          { p: 'Look again before you leave anything out, because the detail is often in the page footer, the “About” page or the PDF version. If it really is missing, APA has a set replacement for each part. Never guess a date or invent an author to make an entry look complete.' },
          {
            table: {
              head: ['What is missing', 'In the reference list', 'In the text'],
              rows: [
                ['Author', 'Move the title to the author\'s place', 'Use the title and the year'],
                ['Date', 'Write (n.d.)', '(Patel, n.d.)'],
                ['Title', 'Describe the work in square brackets', 'Author and year as usual'],
                ['DOI', 'Use a working URL, or stop after the pages if you used a library database', 'No change'],
                ['Page numbers for a quotation', 'No change', 'Give the paragraph or section: (Patel, 2023, para. 4)'],
              ],
            },
          },
          { p: 'Sometimes two works look the same in the text. If one author has two works from the same year, add letters: (Patel, 2023a) and (Patel, 2023b). Use the same letters after the year in the list.' },
        ],
      },
      {
        id: 'reference-list-format',
        heading: 'How do you format an APA 7 reference list?',
        blocks: [
          { p: 'Start the list on a new page after your text, with the word “References” in bold and centred at the top. Put entries in alphabetical order by the first author\'s surname, use double spacing, and give each entry a hanging indent of 0.5 inches (1.27 cm). Do not number the entries or group them by type.' },
          {
            example: {
              title: 'Correcting a chapter entry',
              lines: [
                '**Before:** Lind, Maria. “Feedback That Students Use” in Teaching First-Year Students, Grant, P. and Osei, K. (2020) London: Harbour Academic, 88-104',
                '**After:** Lind, M. (2020). Feedback that students use. In P. Grant & K. Osei (Eds.), *Teaching first-year students* (pp. 88–104). Harbour Academic.',
                '**What changed:** an initial replaces the first name, the year follows the author, the quotation marks and place of publication are gone, both titles are in sentence case, only the book title is in italics, and the editors are labelled “Eds.”',
              ],
            },
          },
          { p: 'Use this order for a final check. It is quicker than reading each entry from start to finish, because you look for one kind of mistake at a time.' },
          {
            steps: [
              'Match every citation in the text to an entry, and every entry to a citation.',
              'Compare the spelling of names and the years in both places.',
              'Check the titles for sentence case, then check the italics.',
              'Click every DOI and link to make sure it opens the right source.',
              'Check the alphabetical order and the hanging indent last.',
            ],
          },
          { p: 'For source types not shown here, use the official [APA Style reference examples](https://apastyle.apa.org/style-grammar-guidelines/references/examples) or the free [Purdue OWL APA guide](https://owl.purdue.edu/owl/research_and_citation/apa_style/apa_formatting_and_style_guide/index.html). If your department\'s guide says something different, follow your department.' },
          { p: 'Not sure that APA is the style you need? Our guide to [citation styles](/blogs/citation-styles-explained) compares it with MLA, Harvard and Chicago. If you want someone to check the entries in your own paper and explain the mistakes, see [referencing and formatting](/referencing-formatting) support.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is APA 7 still the current edition?', a: 'Yes. The seventh edition of the APA Publication Manual came out in 2019 and is still the current one as of December 2026. APA adds guidance for newer source types on its website, so check there for things like AI chats.' },
      { q: 'Do I need a page number when I paraphrase in APA 7?', a: 'No, it is optional. APA requires a page number, or another locator such as a paragraph number, for direct quotations. For a paraphrase you can add one to help the reader find the passage in a long work, and some lecturers ask for it.' },
      { q: 'How do I cite lecture slides in APA 7?', a: 'If your readers can open the slides, give the lecturer, the date, the title in italics, [PowerPoint slides], the site name and the URL. If only you have access, for example to your own notes, cite them in the text as a personal communication. It is usually better to find and cite the source that the lecturer used.' },
      { q: 'What is the difference between APA 6 and APA 7?', a: 'APA 7 drops the place of publication, uses “et al.” from the first citation for three or more authors, lists up to 20 authors in an entry, and writes DOIs as full links. It also has a simpler title page for student papers.' },
      { q: 'Can I use a citation generator for APA 7?', a: 'Yes, as a first draft, unless your university says otherwise. Check each entry against the source, especially capital letters, italics, missing authors and dates. The generator can only work with the details it is given.' },
    ],
  },
  {
    slug: 'how-to-structure-a-literature-review',
    title: 'How to Structure a Literature Review',
    seoTitle: 'How to Structure a Literature Review',
    seoDescription:
      'Learn how to structure a literature review: choose a thematic, funnel or chronological order, synthesise sources, and close on the research gap.',
    date: '2026-12-31',
    category: 'Writing Craft',
    author: 'Assignment Solution Editorial',
    excerpt:
      'A practical plan for ordering a literature review: introduction, body and conclusion, synthesis instead of a source list, and a clear research gap.',
    sections: [
      {
        id: 'what-is-the-structure',
        heading: 'What is the structure of a literature review?',
        blocks: [
          { p: 'Most literature reviews use three parts: an introduction that sets the topic and the route, a body that groups sources and compares them, and a conclusion that says what the literature now shows. If the review sits inside a dissertation or research paper, the ending usually names the gap your own study will address. If the review is the whole assignment, the ending says what is known, where studies disagree, and what is still unclear.' },
          { p: 'The body is where most drafts go wrong. A list of summaries, one source after another, is not a review. The reader needs to see how the studies relate: who agrees, who disagrees, and which question is still open. University library guides describe this as synthesis, meaning that sources are discussed in conversation with each other rather than in isolation.' },
          {
            table: {
              head: ['Part', 'The question it answers', 'What to keep short'],
              rows: [
                ['Introduction', 'What is this review about, and how is it organised?', 'A long history of the whole field'],
                ['Body', 'What do the studies show when they are grouped and compared?', 'A paragraph that only reports one paper'],
                ['Conclusion', 'What can we now say, and what is still missing?', 'New sources that were not discussed above'],
              ],
            },
          },
          { p: 'There is no single required order. [Newcastle University\'s Academic Skills Kit](https://www.ncl.ac.uk/academic-skills-kit/assessment/dissertations-and-theses/structuring-a-literature-review/) says the structure depends on the aim of the review and on the literature that exists. Your department handbook and assignment brief come before any general guide, including this one.' },
        ],
      },
      {
        id: 'review-or-essay',
        heading: 'How is a literature review different from an essay?',
        blocks: [
          { p: 'An essay answers a question with an argument and uses sources as support. A literature review takes the literature itself as the subject: what it shows, how reliable it is, and where it is thin. You still make a judgement, but the judgement is about the state of the research, not only about the topic in the world.' },
          { p: 'The [University of Hull library](https://libguides.hull.ac.uk/literaturereviews/standalone) draws the same distinction for a stand-alone review. An essay can choose sources that support the claim. A review is expected to represent the main sides of the topic, including findings that do not fit the story you hoped to tell.' },
          {
            table: {
              head: ['', 'Essay', 'Literature review'],
              rows: [
                ['Main job', 'Answer a question with a claim', 'Show what the research currently says'],
                ['Use of sources', 'Evidence for your reasons', 'The material you compare and judge'],
                ['Disagreement', 'A counterargument to your claim', 'A finding about the field itself'],
                ['Ending', 'What follows if the claim holds', 'What is known, disputed or still open'],
              ],
            },
          },
          { p: 'If your paper needs both, keep them in their places. Our guide on [how to structure a research argument](/blogs/how-to-structure-a-research-argument) covers the claim, reasons and counterargument. The review supplies the map of earlier work that makes that claim necessary.' },
        ],
      },
      {
        id: 'choose-a-pattern',
        heading: 'Which organising pattern should you choose?',
        blocks: [
          { p: 'Choose the pattern that matches the job of the review. A thematic or funnel order suits most student reviews, because it groups studies by idea and then narrows towards your question. A chronological order suits a review whose main point is how a field changed. A methods or theory order suits a review that must justify how you will study the topic.' },
          {
            table: {
              head: ['Pattern', 'When it helps', 'Main risk'],
              rows: [
                ['Thematic', 'Several ideas run through the reading', 'Themes that overlap and repeat the same studies'],
                ['Funnel', 'You need to move from context to a specific gap', 'Opening so widely that the real topic arrives too late'],
                ['Chronological', 'The point is how the field developed', 'A dated list with little comparison'],
                ['By method or theory', 'You must justify an approach', 'Describing methods without saying what they found'],
                ['Mixed', 'The review has more than one job', 'Changing the organising rule without telling the reader'],
              ],
            },
          },
          { p: '[Purdue OWL](https://owl.purdue.edu/owl/research_and_citation/conducting_research/writing_a_literature_review.html) lists chronological, thematic, methodological and theoretical patterns. Newcastle adds a funnel, from broad to specific, and a mixed approach when the review has more than one aim. You can use one pattern for the whole review and another inside a section, for example themes overall and dates inside one theme.' },
          { p: 'Ask three questions before you lock the plan. What should the reader take away? Which studies need to sit together? Which order lets you do that without circling back? If a draft later becomes descriptive or repetitive, [Newcastle](https://www.ncl.ac.uk/academic-skills-kit/assessment/dissertations-and-theses/structuring-a-literature-review/) advises checking whether another pattern would carry the same material more clearly.' },
        ],
      },
      {
        id: 'funnel-order',
        heading: 'How does a funnel structure work?',
        blocks: [
          { p: 'A funnel starts with the widest useful context and narrows to the studies closest to your question. The [University of Southampton library](https://library.soton.ac.uk/writing_the_dissertation/literature_review) notes that the top of the funnel is widest in theme, but the discussion should grow longer as you move down, because the literature nearest the gap needs the most attention. Cover the broad background quickly. Spend the words where the reader needs to see the open question.' },
          { p: '[Sheffield Hallam University](https://libguides.shu.ac.uk/literaturereviews/Structure) describes a similar three-tier move: studies that give context for the title, studies that show key themes, theories or methods, and studies directly related to the topic. If you can name a gap, introduce it towards the end, after the reader has followed the evidence.' },
          {
            example: {
              title: 'Example funnel (topic written for this guide)',
              lines: [
                '**Question:** How do recorded lectures affect first-year students who already attend class?',
                '**Wide:** Research on the move from school to university study.',
                '**Narrower:** Research on lecture attendance and note-taking.',
                '**Narrower still:** Studies of recorded lectures as review, not as a replacement for class.',
                '**Gap to test:** Few of those studies separate students who attend from students who skip the live lecture.',
                'The sources named in a real review would be papers you have read. This outline only shows the order.',
              ],
            },
          },
          { p: 'Southampton also warns about scope. Opening on the whole history of a huge field wastes the word count. Starting on the narrowest study, with no context, leaves the reader without a map. Pick the first step that a student on your course still needs.' },
        ],
      },
      {
        id: 'plan-before-writing',
        heading: 'How do you plan the review before you write?',
        blocks: [
          { p: 'Plan from a table, not from a pile of PDFs. Give each source one row: the question it asked, the method, the main finding, a limit you noticed, and the theme it belongs to. Then sort the rows by theme. The groups that appear are the first draft of your headings. A source that fits nowhere may be background, or it may not belong in this review.' },
          {
            table: {
              head: ['Theme', 'What the sources share', 'Where they disagree', 'What is still thin'],
              rows: [
                ['Attendance', 'Several studies link attendance with later results', 'Some find the link only in first year', 'Part-time students are rarely separated out'],
                ['Recordings as review', 'Students report returning to difficult sections', 'Lab studies and classroom studies differ', 'Few papers follow the same students across a term'],
                ['Recordings as replacement', 'Some papers report lower live attendance', 'Others find no change once workload is counted', 'The reason for missing class is often unmeasured'],
              ],
            },
          },
          { p: 'The table above is an illustration of the planning grid, not a report of real studies. Fill your own grid from papers you have read. Sheffield Hallam offers similar note templates, including an appraisal grid and tables organised by theme, theory and perspective, on its [literature review structure page](https://libguides.shu.ac.uk/literaturereviews/Structure).' },
          { p: 'Southampton advises against writing the review before you have read enough to compare sources. If you sit down and have nothing to say, read more. If you have too much to say, stop and outline. You are not expected to read everything ever published on the topic. Read what the question needs, and keep a record so you can find each paper again.' },
        ],
      },
      {
        id: 'introduction',
        heading: 'What should the introduction do?',
        blocks: [
          { p: 'The introduction names the topic, says why a review of this literature is needed, and tells the reader how the body is organised. Purdue OWL also allows a short note on how sources were found, especially in a stand-alone review. In a chapter inside a longer paper, a few sentences can be enough, because the main introduction of the paper has already set the scene.' },
          {
            example: {
              title: 'Two openings for the same review',
              lines: [
                '**Weak:** This literature review will discuss recorded lectures. Many studies have been done. The topic is important for universities.',
                '**Stronger:** Recorded lectures are now common in first-year courses, but studies disagree on whether they support students who attend class or mainly replace attendance. This review groups the research by how the recording was used, then asks which student groups the studies actually measured.',
              ],
            },
          },
          { p: 'The weaker opening names a topic and stops. The stronger one states the problem in the literature and forecasts the order. Hull suggests that a stand-alone introduction also place the topic in the wider field and summarise the main findings, with the detail saved for the body and the conclusion.' },
        ],
      },
      {
        id: 'body-sections',
        heading: 'How should each body section be built?',
        blocks: [
          { p: 'Open each section with the theme, not with an author\'s name. Then bring in the studies that speak to that theme, compare them, and close by saying what this group of papers adds to your question. A heading such as "Smith (2019)" pulls the review back into a list. A heading such as "Recordings used after the lecture" tells the reader what the next pages will decide.' },
          {
            steps: [
              '**Theme.** Name the idea this section will test.',
              '**Studies.** Bring in the papers that address it, with citations.',
              '**Comparison.** Say where they agree, differ, or use unlike methods.',
              '**Judgement.** Note a strength, a limit, or a group the studies left out.',
              '**Link.** Connect the section to the next theme or to the gap.',
            ],
          },
          { p: 'Southampton asks writers to signpost and to keep relating the discussion to the research topic. After a dense comparison, one sentence that says why the comparison matters is enough. Without that sentence, the reader has to guess why these papers were placed together.' },
          { p: 'Subheadings help while you draft. Sheffield Hallam suggests adding a subheading whenever you move to a new theme, then deleting the ones that are no longer useful. The finished review can keep the headings that still guide the reader.' },
        ],
      },
      {
        id: 'synthesise',
        heading: 'How do you synthesise sources instead of listing them?',
        blocks: [
          { p: 'Synthesis means putting sources in the same paragraph and saying how they relate. Purdue OWL suggests looking at the citations in each paragraph: a paragraph that cites only one source is often summary, while a paragraph that cites several is more likely to be comparing them. That is a useful check, not a rule that every paragraph must hold three names.' },
          {
            example: {
              title: 'From a source list to a comparison (written for this guide)',
              lines: [
                '**List:** Khan (2021) studied recorded lectures. Reed (2022) studied attendance. Osei (2023) studied first-year note-taking.',
                '**Comparison:** Studies of recorded lectures do not all measure the same behaviour. Khan (2021) asked whether recordings changed exam marks, Reed (2022) asked whether live attendance fell, and Osei (2023) asked how first-year students took notes when a recording was available. Read together, the papers show that "using a recording" can mean review, replacement or a change in note-taking, so a review that treats those uses as one activity will blur the findings.',
                'The author names and years are invented so the pattern is easy to see. In your review, cite papers you have read.',
              ],
            },
          },
          { p: 'Southampton calls the list pattern an "islands" structure: each source sits alone, as it would in an annotated bibliography. An annotated bibliography is a useful planning tool. It is not the finished review. If you are stuck, take one subtopic, write one sentence from one source, then add a second source that supports, extends or contradicts the first.' },
          { p: 'Include studies that disagree with the pattern you expected. Leaving them out makes the review look tidy and incomplete. A disagreement is often the clearest reason a further study is needed.' },
        ],
      },
      {
        id: 'research-gap',
        heading: 'Where does the research gap go?',
        blocks: [
          { p: 'In a dissertation or research paper, the gap usually sits at the end of the review, after the reader has seen what the literature already covers. Sheffield Hallam says you do not always need a gap, but naming one is a clear way to show that you have compared the sources. Southampton stresses that a gap does not have to be a completely new topic. It can be a new group of people, a new place, a different method, a theory used less often, a finding that has been tested only a few times, or a question that needs updating because the setting has changed.' },
          {
            table: {
              head: ['Kind of gap', 'What you would be adding', 'What you still need to show'],
              rows: [
                ['People or place', 'A group or location earlier studies rarely included', 'Why that group or place might change the finding'],
                ['Method', 'A way of studying the question that earlier papers used less', 'What the new method can see that the old one missed'],
                ['Theory', 'A lens that the main debate has not used', 'How that lens changes the question, not only the vocabulary'],
                ['Too few tests', 'Another careful test of a finding that rests on little work', 'What was weak or narrow in the earlier tests'],
                ['Time', 'An update after a change in technology, policy or practice', 'What has changed since the older studies'],
              ],
            },
          },
          { p: 'The examples of gap types follow the categories in Southampton\'s dissertation guide. Your gap still has to come from your own reading. Do not invent a hole in the literature because the assignment asked for one. If the reading shows that the question is already well covered, narrow the question or change the angle, and discuss that with your supervisor.' },
        ],
      },
      {
        id: 'conclusion',
        heading: 'What should the conclusion do?',
        blocks: [
          { p: 'The conclusion restates what the literature shows, how the themes relate, and what remains open. Hull asks for the main findings in a little more detail than the introduction, plus any implication for the wider field. Purdue asks you to connect those findings back to the research question. Do not add a new study here. If a paper matters, it belongs in the body.' },
          {
            example: {
              title: 'Two ways to end the same review',
              lines: [
                '**Summary only:** This review has discussed attendance, recordings and note-taking.',
                '**Finding and gap:** Taken together, the studies suggest that recordings used after attendance and recordings used instead of attendance should not be treated as the same practice. What they do not yet show clearly is how first-year students who already attend class use the recording in the week after the lecture.',
              ],
            },
          },
          { p: 'If the review is a chapter, the last lines can lead into your method: the gap is the reason the next chapter exists. If the review is the whole assignment, stop at the state of knowledge. Do not pretend you collected new data unless the brief asked for a study as well.' },
        ],
      },
      {
        id: 'check-your-draft',
        heading: 'How can you check the structure of a finished draft?',
        blocks: [
          { p: 'Read the draft once for order only. Ignore style on that pass. Sheffield Hallam suggests writing the theme of each paragraph on a note and lining the notes up: if you cannot explain the move from one note to the next, the join is missing or the paragraphs are in the wrong place. Then check synthesis, coverage and the ending.' },
          {
            list: [
              'Can you say, in one sentence, what the review concludes about the literature?',
              'Does each body section open with a theme rather than an author?',
              'Does more than one source appear in the paragraphs that compare findings?',
              'Are studies that disagree included and explained?',
              'Is the broad background shorter than the discussion nearest your question?',
              'Does the ending follow from the body, without new sources?',
              'Does every citation match the reference list? See our [APA 7 referencing guide](/blogs/apa-7-referencing-guide) if that is the style you need.',
            ],
          },
          { p: 'If you want help planning the review of your own reading, [research paper guidance](/research-paper-guidance) and [thesis and dissertation guidance](/thesis-dissertation-guidance) are there for structure and feedback. We do not write the review for you or add sources you have not read. For a language check after the structure has settled, see [academic editing](/academic-editing).' },
        ],
      },
    ],
    faqs: [
      { q: 'How long should a literature review be?', a: 'Use the length in your assignment brief or ask your supervisor. A section inside a short paper may be a few paragraphs. A dissertation chapter is longer because it has to map the field and lead to a gap. Word count is a limit, not a target to fill with extra summaries.' },
      { q: 'Do I need a chapter called Literature Review?', a: 'Not always. Southampton notes that some disciplines give the review its own chapter, while others weave the literature into the introduction and later chapters. Follow your department. You still need to show that you know the relevant research, even if the heading is different.' },
      { q: 'How many sources should I include?', a: 'There is no universal number. Include the sources needed to cover the main themes, methods and disagreements for your question, and leave out papers that do not help the reader follow that path. Your supervisor can tell you what is usual in your subject.' },
      { q: 'Can I organise the review by author?', a: 'Only if the brief asks for that, which is uncommon. Author-by-author order usually becomes a list of summaries. Group by theme, date, method or theory, and bring each author in where their work helps that comparison.' },
      { q: 'What if I cannot find a research gap?', a: 'Narrow the question. A crowded field can still have a smaller opening: a group, place, method or time period that the main studies did not cover. If the brief is a stand-alone review, you may not need a gap at all. You still need a conclusion about what the literature shows.' },
    ],
  },
  {
    slug: 'proofreading-vs-editing',
    title: 'Proofreading vs Editing: What Is the Difference?',
    seoTitle: 'Proofreading vs Editing: What Is the Difference?',
    seoDescription:
      'Proofreading checks grammar, spelling and punctuation after the draft is finished. Editing checks structure, clarity and evidence first. See which one you need.',
    date: '2027-01-02',
    category: 'Writing Craft',
    author: 'Assignment Solution Editorial',
    excerpt:
      'Editing and proofreading are different stages. Editing looks at structure, clarity and evidence. Proofreading looks at surface errors, and it comes last.',
    sections: [
      {
        id: 'what-is-the-difference',
        heading: 'What is the difference between proofreading and editing?',
        blocks: [
          { p: 'Editing and proofreading are not the same job. The [UNC Writing Center](https://writingcenter.unc.edu/tips-and-tools/editing-and-proofreading/) says they are two stages of revision: both need careful reading, but they look at different things. Editing starts when the first draft is done and asks whether the paper is organised, whether the evidence supports the claim, and whether each sentence is clear. Proofreading is the last stage. It looks for surface errors such as spelling, grammar and punctuation, after the other revisions are finished.' },
          { p: '[Purdue OWL](https://owl.purdue.edu/owl/general_writing/the_writing_process/proofreading/index.html) describes proofreading as a search for inconsistencies, grammatical errors, style problems and spelling. It also says to leave time after you finish writing, even twenty minutes, so you can see the page instead of the version in your head. Your assignment brief and department handbook come before this guide if they disagree with it.' },
          {
            table: {
              head: ['', 'Editing', 'Proofreading'],
              rows: [
                ['When it happens', 'After a draft exists, while the argument can still move', 'After the content has stopped changing'],
                ['Main question', 'Does the paper do what the brief asks, and can a reader follow it?', 'Are the sentences correct on the page?'],
                ['Typical changes', 'Order, missing evidence, unclear sentences, tone, paragraph focus', 'Spelling, punctuation, grammar, capital letters, repeated words'],
                ['What it does not do', 'Write the paper or add sources you have not read', 'Rebuild the argument'],
                ['A useful sign you need it', 'A marker said the structure or clarity was weak', 'A marker said the ideas were fine but the language was careless'],
              ],
            },
          },
        ],
      },
      {
        id: 'what-editing-covers',
        heading: 'What does editing cover?',
        blocks: [
          { p: 'UNC groups editing into content, overall structure, paragraph structure, clarity, style and citations. In plain terms: check that the paper answers the brief, that the claim is stated, that each section supports that claim, that each paragraph has one main point, and that a reader can tell what each sentence means. Citations are part of editing when a source is missing or a paraphrase is too close to the original.' },
          { p: 'Editing can change wording. It should not replace your argument with someone else\'s. If a sentence is hard to follow, the editor should show a clearer version of the same point, or mark the problem and explain it, so you can rewrite it. If the research itself is missing, editing cannot invent it.' },
          {
            example: {
              title: 'A labelled example, not a real student paper',
              lines: [
                'Draft: “Many studies show social media is bad and also the method was interviews with students and the results were mixed but it is important.”',
                'Editing note: This sentence holds three jobs. Split them. First, state the claim. Second, say what the studies actually found, including the mixed results. Third, move the method to the paragraph that describes how the studies were done.',
                'Proofreading note: There is nothing to correct for spelling until that sentence has been rewritten. Fixing the comma would not fix the problem.',
              ],
            },
          },
        ],
      },
      {
        id: 'what-proofreading-covers',
        heading: 'What does proofreading cover?',
        blocks: [
          { p: 'Proofreading looks at the finished sentences. UNC says to do it only after the other editing is done, and not to rely only on a spell checker. A checker misses real words in the wrong place, such as “their” and “there”. Purdue and UNC both suggest reading slowly, reading aloud, and reading from the end so the argument does not hide the mistakes.' },
          { p: 'A practical proofreading pass checks one kind of error at a time: spelling, then punctuation, then agreement, then capital letters, then names and numbers. Doing all of them in one fast read is how errors survive. References can be checked in the same late stage if the text is no longer moving. Our [APA 7 guide](/blogs/apa-7-referencing-guide) is the place for that style.' },
        ],
      },
      {
        id: 'which-one-you-need',
        heading: 'Which one do you need?',
        blocks: [
          { p: 'If the draft still has gaps, a weak order, or sentences a reader has to guess at, start with editing. If the argument is settled and you want a last check of language before you submit, proofreading is enough. Paying for proofreading on a draft you are about to rewrite wastes the work, because the sentences will change.' },
          {
            table: {
              head: ['Your situation', 'Start with', 'Why'],
              rows: [
                ['The marker said “unclear” or “structure”', 'Editing', 'The problem is how the ideas are arranged'],
                ['The marker circled spelling and commas', 'Proofreading', 'The ideas were accepted'],
                ['You finished the draft this morning and the deadline is tonight', 'A short proofreading pass on the conclusion and the first page', 'There is no time for a full edit; those pages are read first'],
                ['You are still adding sources', 'Neither, yet', 'Finish the draft, then edit, then proofread'],
                ['You are not sure which problem you have', 'Ask for a look at one chapter', 'A short sample shows whether the issue is structure or surface errors'],
              ],
            },
          },
          { p: 'We offer both as separate support. [Academic editing](/academic-editing) looks at clarity, flow and tone in a draft you wrote. [Academic proofreading](/academic-proofreading) checks grammar, spelling, punctuation and consistency. Neither service writes the assignment or adds sources you have not read. The price is quoted for the work. A showcase starting point is on the [pricing page](/pricing).' },
        ],
      },
      {
        id: 'how-to-do-it-yourself',
        heading: 'How can you edit and proofread your own draft?',
        blocks: [
          { p: 'Leave a gap between writing and checking, as Purdue and UNC both recommend. Then edit first. Make a reverse outline: write the job of each paragraph in the margin. If two paragraphs do the same job, combine them. If a paragraph has no job, cut it or move the useful sentence. Read one sentence at a time from the end when you are checking clarity.' },
          {
            steps: [
              'Compare the draft with the brief and the marking criteria. Mark anything the brief asked for that is missing.',
              'Check the claim, then the order of sections. Move paragraphs before you polish sentences.',
              'Read aloud. Mark sentences you stumble on. Those are editing problems, not proofreading problems.',
              'Only then proofread. Use one pass for spelling, one for punctuation, and one for names, dates and numbers.',
              'Check citations last, when you know which sentences will stay.',
            ],
          },
          { p: 'If English is not your first language, the same order still applies. A grammar checker can point at possible problems. You still have to decide whether the suggestion keeps your meaning. UNC notes that grammar checkers miss errors and sometimes suggest the wrong fix.' },
        ],
      },
      {
        id: 'sources',
        heading: 'Sources',
        blocks: [
          { p: 'These two pages were read on 2 January 2027. The UNC handout is written with a few deliberate errors so readers can practise; this article does not copy those errors. If your department guide says something different, follow the department.' },
          { p: 'University of North Carolina Writing Center, “Editing and Proofreading”: [writingcenter.unc.edu/tips-and-tools/editing-and-proofreading](https://writingcenter.unc.edu/tips-and-tools/editing-and-proofreading/). Purdue OWL, “Proofreading”: [owl.purdue.edu](https://owl.purdue.edu/owl/general_writing/the_writing_process/proofreading/index.html).' },
        ],
      },
    ],
    faqs: [
      { q: 'Should I proofread before I edit?', a: 'No. Proofreading comes after the content has stopped changing. If you fix commas in a paragraph you later delete, the time is wasted. The UNC Writing Center says to keep the two stages separate.' },
      { q: 'Can a spell checker replace proofreading?', a: 'No. It misses real words used in the wrong place, and it cannot tell whether a sentence answers the brief. Use it as one tool, then read the page yourself.' },
      { q: 'Is editing the same as rewriting my assignment?', a: 'No. Editing improves a draft you wrote. It can suggest clearer wording and a better order. It does not produce a new paper, add sources you have not read, or submit the work for you.' },
      { q: 'What if I only have a few hours?', a: 'Edit the introduction and the conclusion first, because those are read closely, then proofread the first page and the reference list. Say in your notes what you did not have time to check.' },
      { q: 'Which service should I ask for?', a: 'Ask for editing if the structure or clarity is the problem. Ask for proofreading if the argument is finished and you want a language check. If you are unsure, send one chapter and the marker’s comments. We will say which one fits before any work starts.' },
    ],
  },
]

const stripMarks = (text) =>
  text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*+/g, '')

function blockText(block) {
  if (block.p) return [block.p]
  if (block.list) return block.list
  if (block.steps) return block.steps
  if (block.table) return [...block.table.head, ...block.table.rows.flat()]
  if (block.example) return [block.example.title, ...block.example.lines]
  return []
}

// Read time from real word count (about 200 words a minute) so labels stay honest.
for (const post of blogPosts) {
  const text = [
    ...post.sections.flatMap((s) => [s.heading, ...s.blocks.flatMap(blockText)]),
    ...post.faqs.flatMap((f) => [f.q, f.a]),
  ].join(' ')
  post.wordCount = stripMarks(text).split(/\s+/).filter(Boolean).length
  post.readTime = `${Math.max(1, Math.round(post.wordCount / 200))} min read`
}

export function getPostBySlug(slug) {
  return blogPosts.find((p) => p.slug === slug) || null;
}
