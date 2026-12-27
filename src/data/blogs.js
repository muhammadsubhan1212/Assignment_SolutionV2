// Article bodies are lists of sections. Block types: p, list, steps, table, example.
// Text supports three inline marks: **bold**, *italic* and [label](/path or https://url).
export const blogPosts = [
  {
    slug: 'how-to-structure-a-research-argument',
    title: 'How to Structure a Research Argument Without Losing the Reader',
    seoTitle: 'How to Structure a Research Argument, With Examples',
    seoDescription:
      'Learn how to structure a research argument: turn a topic into a claim, build an evidence ladder, handle counterarguments and conclude. With worked examples.',
    date: '2025-11-12',
    updated: '2026-12-27',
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
          { p: 'If you want a second reader, our [research paper guidance](/research-paper-guidance) helps you plan and test your own argument, and [academic editing](/academic-editing) gives feedback on the clarity and flow of a draft you have already written.' },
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
    updated: '2026-12-27',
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
          { p: 'If you want regular support with your own project, our [thesis and dissertation guidance](/thesis-dissertation-guidance) can be timed around your response days, so that feedback arrives when you have room to use it.' },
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
          { p: 'For source types not covered here, go to the publishers of the styles: [APA Style](https://apastyle.apa.org/style-grammar-guidelines/references/examples/journal-article-references), the [MLA Style Center](https://style.mla.org/works-cited/citations-by-format/), the [Chicago citation guide](https://www.chicagomanualofstyle.org/tools_citationguide.html) and [Cite Them Right](https://www.citethemrightonline.com/).' },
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
