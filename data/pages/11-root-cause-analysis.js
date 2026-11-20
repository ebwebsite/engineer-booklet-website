/* Page 11 — Root Cause Analysis: The 5 Whys Isn't Enough  (section: Reliability) */
BOOKLET.addPage({
  id: '11',
  pageNo: '11',
  slug: 'root-cause-analysis',
  section: 'reliability',
  topicId: 'B2',
  title: "Root Cause Analysis: The 5 Whys Isn't Enough",
  summary:
    'The streaks on Tuesday were cured, the report was closed, and they came back, because one chain of whys missed the root. This page treats the five whys as one path through what is really a tree of causes. Along the way: the five whys method and where it comes from, why one chain fails, the three-legged five whys (what happened, why nothing caught it, why the system allowed it), special cause against common cause, the fishbone diagram, is / is not analysis, what changed, turning the cause on and off, when to stop asking why, why human error is where the investigation starts, mistake-proofing, containment against corrective and preventive action, 8D problem solving, and how root cause analysis feeds the FMEA.',
  runtime: '9:49',
  published: '2026-11-20',
  status: 'published',
  youtubeId: '8xqfgb2w2Lg',
  bookletPageImage: 'assets/img/booklet-page-11.png',
  thumbnail: 'assets/img/thumb-11.jpg',
  keywords: [
    'root cause analysis', 'RCA', '5 whys', 'five whys', '5 whys example', 'three-legged 5 whys',
    'fishbone diagram', 'ishikawa', 'is is not analysis', 'special cause', 'common cause', 'human error',
    'mistake-proofing', 'poka-yoke', 'containment', 'corrective action', 'preventive action', 'CAPA', '8D',
    'eight disciplines', 'FMEA', 'problem solving', 'quality engineering', 'reliability', 'engineering',
  ],

  /* Timestamps are the FINAL render's (2026-11-20), from the synced timing that also wrote the YouTube
     chapters (11-root-cause-analysis/chapters.json → description.md). The video's last chapter
     ("Next page") is a teaser, so it is not listed here. */
  chapters: [
    { t: 0, label: 'Root cause analysis: why did the defect come back?' },
    { t: 56, label: 'Root cause analysis explained' },
    { t: 116, label: 'The 5 whys method (Toyota)' },
    { t: 141, label: '5 whys example: the machine that stopped' },
    { t: 165, label: 'Why the 5 whys fails' },
    { t: 227, label: 'The three-legged 5 whys' },
    { t: 280, label: 'Special cause vs common cause' },
    { t: 294, label: 'Fishbone diagram for root cause analysis' },
    { t: 318, label: 'Is / is not analysis' },
    { t: 342, label: 'Turn the cause on and off' },
    { t: 350, label: 'When to stop asking why' },
    { t: 372, label: 'Human error is not a root cause' },
    { t: 389, label: 'Mistake-proofing (poka-yoke)' },
    { t: 428, label: 'Containment vs corrective vs preventive action' },
    { t: 452, label: '8D problem solving' },
    { t: 468, label: 'Root cause analysis and FMEA' },
    { t: 488, label: 'Recap' },
    { t: 530, label: 'The Booklet Page' },
  ],

  /* The two abbreviations on the video's Booklet Page (VIDEO11_ABBRS). */
  abbr: [
    { term: '8D', full: 'Eight Disciplines' },
    { term: 'FMEA', full: 'Failure Mode and Effects Analysis' },
  ],

  /* The web version of the CONTROL PARAMETERS rail on the video's recap and Booklet Page
     (VIDEO11_CONTROLS, in the rail's short wording). Directions only, no values. */
  controls: {
    note: 'EACH CHOICE HAS A BAD END AND A GOOD END',
    items: [
      { family: 'Problem', symbol: '▭', name: 'Problem statement', effect: 'Vague wanders; what, where, when narrows' },
      { family: 'Problem', symbol: '∿', name: 'Signal check', effect: 'Noise, a made-up cause; a jump, a named one' },
      { family: 'Team', symbol: '☺', name: 'Who is in the room', effect: 'One view, one chain; three, a tree' },
      { family: 'Evidence', symbol: '✓', name: 'Evidence per why', effect: 'Guess, a story; on and off, proven' },
      { family: 'Evidence', symbol: '≠', name: 'Is and is not', effect: 'Skipped, many suspects; compared, a pointer' },
      { family: 'Depth', symbol: '↕', name: 'Depth', effect: 'Shallow, a symptom; too deep, out of reach' },
      { family: 'Depth', symbol: '⊥', name: 'Stop point', effect: 'A person, blame; the system, a fix that holds' },
      { family: 'Depth', symbol: '⋔', name: 'Legs', effect: 'Happened only, it escapes; three, three roots' },
      { family: 'Action', symbol: '⚙', name: 'Action', effect: 'Containment buys time; corrective removes the root' },
      { family: 'Follow-through', symbol: '⇄', name: 'Verification', effect: 'None, hope; on and off, proof' },
      { family: 'Follow-through', symbol: '↺', name: 'FMEA', effect: 'Left alone, repeated; updated, the line learns' },
    ],
  },

  /* Verbatim from the video's Booklet Page (11-root-cause-analysis/booklet-page-11.png,
     source rows ROOT_ROWS in video-engine/src/RootPage11.tsx). */
  takeaways: [
    { k: 'Chain', v: 'The five whys follows one answer per why. It works when the cause runs down one path, but most whys have more than one true answer.' },
    { k: 'Tree', v: 'Grow it into a tree with three legs: why it happened, why nothing caught it, and why the system allowed it.' },
    { k: 'Evidence', v: 'Tag each why as a guess, checked, or turned on and off. Check for a real jump, narrow it with is and is not, and ask what changed.' },
    { k: 'Root', v: 'Remove it and the defect stays away, you can act on it, and the evidence reaches it. A person is where you start asking, never where you stop.' },
    { k: 'Fix', v: 'Containment buys time, a corrective action removes the root, a preventive action stops it elsewhere. Prove it, then update the FMEA.' },
  ],

  /* The Deep Dive on the page is a short, resumed version of each chapter: the full
     reasoning lives in the video. Each row seeks the embed at its timestamp. */
  digestLead:
    'The five whys follows one answer per why, and a defect often has more than one. Grow the chain into a tree, tag every answer with its evidence, and stop where removing the cause keeps the defect away. The map:',
  digest: [
    { t: 116, title: 'The 5 whys method (Toyota)', line: 'Write the problem at the top, ask why, write the answer, then ask why of that answer, until the chain reaches something you can change. In the Toyota production system five was a rule of thumb, not a count.' },
    { t: 141, title: '5 whys example: the machine that stopped', line: 'A machine stops: the fuse blew, the bearing ran short of oil, the pump shaft was worn, and no strainer kept scrap out. A new fuse alone would fail again. And a chain is only as good as its first box, so say what, where and when.' },
    { t: 165, title: 'Why the 5 whys fails', line: 'Each why gets one answer, the chain stops at the first answer the room already believes, it stops at a person, and it only sees the branch of whoever is in the room. Last week’s report blamed an open bin, and today the lid was on.' },
    { t: 227, title: 'The three-legged 5 whys', line: 'Ask three things at the defect: why did it happen, why did nothing catch it, and why did the system allow it. Each leg gets its own chain and can have its own root, and the holes have to line up for the defect to get through.' },
    { t: 280, title: 'Special cause vs common cause', line: 'First ask whether it is one jump or just normal for the process. A jump has a cause with a name worth hunting; a steady trickle belongs to the system.' },
    { t: 294, title: 'Fishbone diagram for root cause analysis', line: 'When you do not know where to look, a fishbone sorts causes into families. It says where to look, never what is true, so each why is a claim that needs a tag: a guess, checked, or turned on and off.' },
    { t: 318, title: 'Is / is not analysis', line: 'Compare where the defect is with where it could be but is not. One press streaks and the next, on the same resin, does not. Then ask what changed.' },
    { t: 342, title: 'Turn the cause on and off', line: 'The strongest proof: remove the cause and the defect stops, bring it back and the defect returns.' },
    { t: 350, title: 'When to stop asking why', line: 'Too few whys fix a symptom, too many reach something no action touches. The root test has three checks: remove it and the defect stays away, you can act on it, and the evidence reaches it.' },
    { t: 372, title: 'Human error is not a root cause', line: '“The operator forgot” fails the test. A lapse is a symptom of how the work is set up, so it is where the question starts, not where it ends.' },
    { t: 389, title: 'Mistake-proofing (poka-yoke)', line: 'Where a lapse does matter, make forgetting harmless. Then test the deeper boxes: on this bracket three causes pass, one per leg, and a tree can have more than one root.' },
    { t: 428, title: 'Containment vs corrective vs preventive action', line: 'Containment stops the bleeding, which is why the first fix came back. A corrective action removes the root, a preventive action stops it elsewhere, and turning the cause on and off once more proves the fix.' },
    { t: 452, title: '8D problem solving', line: 'Plants write this up as an eight disciplines report, and the video shows which of its steps this page covers.' },
    { t: 468, title: 'Root cause analysis and FMEA', line: 'FMEA asks before what could fail; root cause analysis asks after why it did, and sends the answer back into the FMEA. Watch the full breakdown for how the report closes this time.' },
  ],

  blocks: [
    { type: 'step', step: 1 },
    {
      type: 'p',
      text: 'Last week, wet pellets put silver streaks on a bracket. The team ran a five whys, traced it to a bin left open overnight, retrained the night shift and closed the report. Now the streaks are back. Put three people around the same defect and you get three chains: the shift supervisor blames the lid, maintenance blames the missing dryer, and quality says the check missed it. Each one is true, so which is the root?',
    },

    { type: 'step', step: 2 },
    {
      type: 'callout',
      variant: 'quick',
      title: 'The short version',
      text: 'Keep asking why a defect happened until you reach a cause that, once removed, keeps it away for good. The five whys does that with one chain, and it works when the cause runs down a single path. But each why often has more than one true answer, so ask three things at the defect: why did it happen, why did nothing catch it, and why did the system allow it. Tag each answer with its evidence, and stop where removing the cause keeps the defect away. A person’s lapse is where that question starts, not where it ends. Then fix it so it stays fixed.',
    },

    { type: 'step', step: 3 },
    { type: 'digest' },

    { type: 'step', step: 5 },
    { type: 'booklet-page' },
  ],

  related: [
    { page: '02', note: 'FMEA asks before what could fail; root cause analysis asks after why it did, and feeds the answer back.' },
    { page: '07', note: 'A jump or just normal for the process? Statistical process control tells a special cause from a common one.' },
    { page: '10', note: 'Where the Tuesday wet-pellet streaks first showed up, and why drying fixed them.' },
  ],
});
