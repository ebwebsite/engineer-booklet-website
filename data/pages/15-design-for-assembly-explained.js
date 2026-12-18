/* Page 15 — Design for Assembly (DFA) Explained: Which Parts Can Go?  (section: Product Development) */
BOOKLET.addPage({
  id: '15',
  pageNo: '15',
  slug: 'design-for-assembly-explained',
  section: 'product-development',
  topicId: 'C2',
  title: 'Design for Assembly (DFA) Explained: Which Parts Can Go?',
  summary:
    'How many parts does it take to bolt one bracket in place? Eighteen. In design for assembly, each part is one assembly step: it is picked up, turned the right way, put in, and often fastened. A parts list costs each part one by one, but the work of putting them together has no row on that list, and the same drawing decides it. This page shows the three questions that decide which parts a product needs, on one 18-part bracket mount. Along the way: DFM vs DFA and DFMA (Boothroyd and Dewhurst), the theoretical minimum number of parts, merging parts and when it pays, symmetry and poka-yoke, design for automated assembly with the bowl feeder, insertion from above with lead-ins, and the fastening ladder from snap fits to bolts.',
  runtime: '10:19',
  published: '2026-12-18',
  status: 'published',
  youtubeId: 'gnmv_uPMTzg',
  bookletPageImage: 'assets/img/booklet-page-15.png',
  thumbnail: 'assets/img/thumb-15.jpg',
  keywords: [
    'design for assembly', 'design for assembly explained', 'design for assembly examples',
    'design for manufacturing and assembly', 'dfma', 'dfma principles', 'dfm vs dfa',
    'boothroyd dewhurst', 'boothroyd dewhurst dfma', 'theoretical minimum number of parts',
    'design for automated assembly', 'poka yoke', 'poka yoke explained', 'mistake proofing',
    'snap fit design', 'part count reduction', 'bowl feeder', 'product design', 'manufacturing', 'engineering',
  ],

  /* Timestamps are the final video's, from the synced timing that also wrote the YouTube chapters
     (15-design-for-assembly-dfa-explained/chapters.json → description.md). The last chapter
     ("Next page") is a teaser, so it is not listed here. */
  chapters: [
    { t: 0, label: 'Design for assembly: which parts can go?' },
    { t: 49, label: 'Design for assembly (DFA) in one minute' },
    { t: 118, label: 'Count the parts: each one is an assembly step' },
    { t: 163, label: 'DFM vs DFA (Boothroyd Dewhurst DFMA)' },
    { t: 187, label: 'The three questions: theoretical minimum number of parts' },
    { t: 280, label: 'Merging parts: when it pays' },
    { t: 352, label: 'Handling: symmetry and poka-yoke' },
    { t: 422, label: 'Design for automated assembly: the bowl feeder' },
    { t: 442, label: 'Insertion: from above, self-locating, lead-ins' },
    { t: 493, label: 'Fasteners and snap fits' },
    { t: 526, label: 'Recap' },
    { t: 559, label: 'The Booklet Page (screenshot this)' },
  ],

  /* The abbreviations on the video's Booklet Page. */
  abbr: [
    { term: 'DFA', full: 'Design for Assembly' },
    { term: 'DFM', full: 'Design for Manufacturing' },
    { term: 'DFMA', full: 'Design for Manufacture and Assembly' },
    { term: 'USB', full: 'Universal Serial Bus' },
  ],

  /* The CONTROL PARAMETERS rail on the video's Booklet Page: each one a direction, never a setpoint. */
  controls: {
    note: 'EACH ONE A DIRECTION, NEVER A SETPOINT',
    items: [
      { family: 'Count', symbol: '·', name: 'Part count', effect: 'Fewer → fewer assembly steps, fewer chances of a mistake' },
      { family: 'Merge', symbol: '·', name: 'Merging', effect: 'More → part cost ↑, assembly cost ↓ (check the sum)' },
      { family: 'Merge', symbol: '·', name: 'Fastener types', effect: 'Fewer → fewer tools, fewer mix-ups' },
      { family: 'Merge', symbol: '·', name: 'Service', effect: 'Needs → may keep a candidate separate' },
      { family: 'Handle', symbol: '·', name: 'Symmetry', effect: 'Full, or obviously none → faster to orient, harder to put in wrong' },
      { family: 'Insert', symbol: '·', name: 'Insertion', effect: 'From above, one axis → no turning over, no hand underneath' },
      { family: 'Insert', symbol: '·', name: 'Locating', effect: 'Before release → nobody holds the part' },
    ],
  },

  /* From the video's Booklet Page (15-design-for-assembly-dfa-explained/booklet-page-15, the five cards;
     rows from video-engine/src/videos/15/page.ts). */
  takeaways: [
    { k: 'Count', v: 'Each part is an assembly step: pick up, turn, put in, fasten. Count the steps, not only the prices.' },
    { k: 'Ask', v: 'Moves? Different material? Separate so the others can go on? Three no’s: a candidate, not an order.' },
    { k: 'Merge', v: 'Merge only when the one part costs less than the parts it replaces. Service and making decide.' },
    { k: 'Handle', v: 'Symmetric, or obviously not. No tangles. Something to grip.' },
    { k: 'Insert', v: 'From above, on one axis. Located before it is fastened. Lead-ins and room for the tool.' },
  ],

  /* The Deep Dive on the page is a short, resumed version of each chapter: the full
     reasoning lives in the video. Each row seeks the embed at its timestamp. */
  digestLead:
    'A parts list has a row for what each part costs, but none for the work of putting the parts together. The map:',
  digest: [
    { t: 118, title: 'Count the parts: each one is an assembly step', line: 'Each part is picked up, turned the right way, put in, and often fastened. Count the assembly steps, not only what the parts cost.' },
    { t: 163, title: 'DFM vs DFA (Boothroyd Dewhurst DFMA)', line: 'Design for manufacturing asks how to make each part, design for assembly asks how the parts go together. Geoffrey Boothroyd and Peter Dewhurst combined the two as DFMA.' },
    { t: 187, title: 'The three questions: theoretical minimum number of parts', line: 'Ask three questions of each part: does it move, must it be a different material, must it stay separate so the others can go on? Three no’s make a candidate, not an order.' },
    { t: 280, title: 'Merging parts: when it pays', line: 'Merge only when the one part costs less than the parts it replaces. Merge too far and the cost moves instead of disappearing.' },
    { t: 352, title: 'Handling: symmetry and poka-yoke', line: 'Make a part fully symmetric, or obviously not. A cut corner, like a SIM card, mistake-proofs the rest.' },
    { t: 422, title: 'Design for automated assembly: the bowl feeder', line: 'The handling rules matter even more when a machine feeds the parts. The bowl feeder is the case.' },
    { t: 442, title: 'Insertion: from above, self-locating, lead-ins', line: 'From above, on one axis, located before it is fastened, with lead-ins and room for the tool and the eye.' },
    { t: 493, title: 'Fasteners and snap fits', line: 'The fastening ladder runs from snap fits to bolts, and fewer fastener types mean fewer tools and fewer mix-ups. Watch the full breakdown for the whole ladder.' },
  ],

  blocks: [
    { type: 'step', step: 1 },
    {
      type: 'p',
      text: 'How many parts does it take to bolt one bracket in place? Eighteen. Each one is picked up, turned the right way, put in, and often fastened. The parts list costs every part one by one, but the work of putting them together has no row on that list. Which of the eighteen could go?',
    },

    { type: 'step', step: 2 },
    {
      type: 'callout',
      variant: 'quick',
      title: 'The short version',
      text: 'Each part is one assembly step, so count the steps before you count what the parts cost. Ask three questions of each part: does it move, must it be a different material, must it stay separate so the others can go on? Three no’s make a candidate to merge or remove, not an order. Merge only when the one part costs less than the parts it replaces, and make the parts that stay easy to handle and insert.',
    },

    { type: 'step', step: 3 },
    { type: 'digest' },

    { type: 'step', step: 5 },
    { type: 'booklet-page' },
  ],

  related: [
    { page: '14', note: 'The previous page, on reading a roughness number and the drawing callout that sets it.' },
    { page: '12', note: 'The welding processes, one way to join parts that merging can reduce.' },
    { page: '04', note: 'Design for manufacturing, the other half of DFMA, where the cost of making each part is judged.' },
  ],
});
