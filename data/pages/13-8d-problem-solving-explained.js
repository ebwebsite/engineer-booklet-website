/* Page 13 — 8D Problem Solving Explained: What Does the Team Do First?  (section: Reliability) */
BOOKLET.addPage({
  id: '13',
  pageNo: '13',
  slug: '8d-problem-solving-explained',
  section: 'reliability',
  topicId: 'B8',
  title: '8D Problem Solving Explained: What Does the Team Do First?',
  summary:
    'A welded bracket comes back from a customer, cracked along its weld, and the customer asks for an 8D report. What does the team do first? This page walks one cracked bracket through 8D problem solving, from D0 to D8, with a test after every step. Along the way: where 8D comes from and when to use it, the 8D team, problem description with is / is not analysis, containment action, root cause and escape point, corrective action, verification against validation, preventing recurrence with the FMEA and the control plan, why 8D reports fail, and dye penetrant testing for a crack the eye missed.',
  runtime: '9:57',
  published: '2026-12-04',
  status: 'published',
  youtubeId: 'XEjvZSpAE78',
  bookletPageImage: 'assets/img/booklet-page-13.png',
  thumbnail: 'assets/img/thumb-13.jpg',
  keywords: [
    '8d problem solving', '8d problem solving explained', '8d report', '8d methodology', 'eight disciplines',
    '8 disciplines of problem solving', '8d root cause analysis', 'D0', 'containment action', 'is is not analysis',
    'root cause and escape point', 'corrective action', 'verification vs validation', 'FMEA', 'control plan',
    'dye penetrant testing', 'weld toe crack', 'undercut', 'PDCA', 'A3', 'CAPA',
    'supplier corrective action request', 'quality engineering', 'reliability', 'engineering',
  ],

  /* Timestamps are the final video's, from the synced timing that also wrote the YouTube chapters
     (13-8d-problem-solving-explained/chapters.json → description.md). The last chapter ("Next page")
     is a teaser, so it is not listed here. */
  chapters: [
    { t: 0, label: '8D problem solving: what does the team do first?' },
    { t: 47, label: '8D problem solving explained, D0 to D8' },
    { t: 114, label: 'D0: where 8D problem solving comes from and when to use it' },
    { t: 154, label: 'D1: the 8D problem solving team' },
    { t: 177, label: 'D2: problem description, is / is not' },
    { t: 218, label: 'D3: containment action' },
    { t: 292, label: 'D4: root cause and escape point' },
    { t: 367, label: 'D5: choose and verify the corrective action' },
    { t: 402, label: 'D6: implement and validate' },
    { t: 446, label: 'D7: prevent recurrence (FMEA, control plan)' },
    { t: 477, label: 'D8: close the 8D report' },
    { t: 494, label: 'Why 8D reports fail: headings without gates' },
    { t: 507, label: 'Recap' },
    { t: 542, label: 'The Booklet Page' },
  ],

  /* The two abbreviations on the video's Booklet Page. */
  abbr: [
    { term: '8D', full: 'Eight Disciplines' },
    { term: 'FMEA', full: 'Failure Mode and Effects Analysis' },
  ],

  /* The CONTROL PARAMETERS rail on the video's Booklet Page: each one a test, never a setpoint. */
  controls: {
    note: 'EACH ONE A TEST, NEVER A SETPOINT',
    items: [
      { family: 'Prepare', symbol: '?', name: 'Plan', effect: 'Is it an 8D? Emergency response needed?' },
      { family: 'Prepare', symbol: '☺', name: 'Team', effect: 'The people who run it, and a champion?' },
      { family: 'Prepare', symbol: '≠', name: 'Problem', effect: 'Described, not guessed? Is and is not?' },
      { family: 'Contain', symbol: '⚑', name: 'Containment', effect: 'Each suspect part held? The check checked?' },
      { family: 'Find', symbol: '⇄', name: 'Root cause', effect: 'Proved on and off? Escape point found?' },
      { family: 'Fix', symbol: '✓', name: 'Fix', effect: 'Verified before release? Validated in production?' },
      { family: 'Prevent', symbol: '↺', name: 'Prevent', effect: 'Similar parts? FMEA and control plan updated?' },
      { family: 'Prevent', symbol: '■', name: 'Close', effect: 'Customer accepts? Team thanked?' },
    ],
  },

  /* From the video's Booklet Page (13-8d-problem-solving-explained/booklet-page-13.png, the five cards). */
  takeaways: [
    { k: 'Prepare', v: 'Check it needs an 8D. Gather the people who run the process and a champion. Describe what the customer saw, and what it is not.' },
    { k: 'Contain', v: 'Protect the customer before anyone knows why. Hold each suspect part, wherever it is, and check the check.' },
    { k: 'Find', v: 'Two root causes: why it happened and why it escaped. Prove each by turning it on and off.' },
    { k: 'Fix', v: 'Verify the fix before release. Validate it in production. Containment comes off once the fix is proven.' },
    { k: 'Prevent', v: 'Check similar parts. Update the FMEA and the control plan. Close the report and thank the team.' },
  ],

  /* The Deep Dive on the page is a short, resumed version of each chapter: the full
     reasoning lives in the video. Each row seeks the embed at its timestamp. */
  digestLead:
    'An 8D is an order of work with a test between the steps, and the order is the method. Protect the customer first, find two causes, prove the fix twice, then change the system. The map:',
  digest: [
    { t: 114, title: 'D0: where 8D problem solving comes from and when to use it', line: 'The eight disciplines were first documented in a carmaker’s team manual in the late 1980s, and step zero was added later. Step zero asks whether the customer felt it, whether the cause is unknown, and whether it is too big for one person.' },
    { t: 154, title: 'D1: the 8D problem solving team', line: 'The welding engineer, the operator, quality and design sit at the table, with a champion who can approve changes. The people who run the process are the ones who carry the fix.' },
    { t: 177, title: 'D2: problem description, is / is not', line: 'Poor welding is a guess that blames someone. A description says what the customer saw, and the is / is not table says where the crack is and where it is not.' },
    { t: 218, title: 'D3: containment action', line: 'Containment runs on a fast clock, beside the slow clock of finding the cause. Every suspect bracket is held and sorted, and a sort by eye can miss a crack that a penetrant test shows. The check itself gets checked.' },
    { t: 292, title: 'D4: root cause and escape point', line: 'The evidence leads to a notch at the weld toe, proved by turning the cause on and off. A second root cause explains why the factory let it through. Fix only the first, and the next problem walks past the same check.' },
    { t: 367, title: 'D5: choose and verify the corrective action', line: 'The options are weighed, and the one that removes the cause and closes the escape is proved on a trial batch before release.' },
    { t: 402, title: 'D6: implement and validate', line: 'Verification is a test before release. Validation is watching the fix work in normal production, and containment comes off only once the fix is proven working.' },
    { t: 446, title: 'D7: prevent recurrence (FMEA, control plan)', line: 'The same weld could start the same crack somewhere else. So similar parts are checked, and the FMEA and the control plan change.' },
    { t: 477, title: 'D8: close the 8D report', line: 'The customer accepts the report, the documents are updated, and the team is thanked.' },
    { t: 494, title: 'Why 8D reports fail: headings without gates', line: 'Many reports are written in one evening, after the fix, with every box filled in. The headings are there but the gates never happened. Watch the full breakdown for the test to apply to your next report.' },
  ],

  blocks: [
    { type: 'step', step: 1 },
    {
      type: 'p',
      text: 'Last week’s bracket left the shop looking fine. Now one is in from a customer, cracked along its weld, and the customer wants an 8D report. The obvious answer is to find out why it cracked and fix it. In an 8D, that comes later. So what does the team do first?',
    },

    { type: 'step', step: 2 },
    {
      type: 'callout',
      variant: 'quick',
      title: 'The short version',
      text: 'The eight disciplines answer four questions a customer asks, in this order: is the customer protected, why did it happen, is it fixed, and will it stay fixed? So the team protects the customer first, before anyone knows why. Then it describes the problem without guessing, finds two root causes (why it happened and why nothing caught it), verifies the fix before release and validates it in production, and changes the system so the crack does not return. Between each pair of steps sits a gate, a test the work must pass, and the gates fix the order.',
    },

    { type: 'step', step: 3 },
    { type: 'digest' },

    { type: 'step', step: 5 },
    { type: 'booklet-page' },
  ],

  related: [
    { page: '02', note: 'The FMEA gains a new line at D7, so the same failure is caught on paper next time.' },
    { page: '11', note: 'The full page on finding the root cause, the D4 step of this report.' },
    { page: '12', note: 'The welding processes behind this bracket, and how each one fails.' },
  ],
});
