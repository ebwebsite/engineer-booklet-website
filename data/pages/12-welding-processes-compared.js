/* Page 12 — MIG vs TIG vs Stick Welding: Which One Would You Pick?  (section: Manufacturing) */
BOOKLET.addPage({
  id: '12',
  pageNo: '12',
  slug: 'welding-processes-compared',
  section: 'manufacturing',
  topicId: 'A6',
  title: 'MIG vs TIG vs Stick Welding: Which One Would You Pick?',
  summary:
    'Two steel plates and one joint: MIG, TIG and stick welding can each join them, and each can make the weld strong. So what decides which one you pick? This page shows the three jobs of an arc, how each process fails, and how to pick for your joint. Along the way: what each arc sounds like, how arc welding works, the heat-affected zone, shielding gas against flux, welding outdoors in the wind, MIG, TIG and stick welding explained, lack of fusion, tungsten and slag inclusions, porosity, welding distortion and how to control it, weld joint types, and weld symbols.',
  runtime: '9:32',
  published: '2026-11-27',
  status: 'published',
  youtubeId: 'X_g8AmPAlDY',
  bookletPageImage: 'assets/img/booklet-page-12.png',
  thumbnail: 'assets/img/thumb-12.jpg',
  keywords: [
    'mig vs tig vs stick', 'mig vs tig vs stick welding', 'mig vs tig welding', 'types of welding',
    'welding processes', 'arc welding', 'GMAW', 'GTAW', 'SMAW', 'shielding gas', 'flux', 'slag',
    'heat-affected zone', 'HAZ', 'porosity', 'lack of fusion', 'tungsten inclusion', 'slag inclusion',
    'welding distortion', 'tack weld', 'fillet weld', 'groove weld', 'weld joint types', 'weld symbol',
    'how to choose a welding process', 'manufacturing processes', 'engineering',
  ],

  /* Timestamps are the FINAL render's (2026-11-22 4K, 572.6 s), from the synced timing that also wrote the
     YouTube chapters (12-welding-processes-compared-mig-vs/chapters.json → description.md). The video's last
     chapter ("Next page") is a teaser, so it is not listed here. */
  chapters: [
    { t: 0, label: 'MIG vs TIG vs stick welding: which would you pick?' },
    { t: 52, label: 'MIG vs TIG vs stick welding explained' },
    { t: 120, label: 'What each welding arc sounds like' },
    { t: 144, label: 'How arc welding works' },
    { t: 167, label: 'Shielding gas vs flux' },
    { t: 192, label: 'Welding outdoors in the wind' },
    { t: 224, label: 'MIG welding explained' },
    { t: 246, label: 'TIG welding explained' },
    { t: 276, label: 'Stick welding explained' },
    { t: 296, label: 'Welding defects: lack of fusion, inclusions, porosity' },
    { t: 350, label: 'Welding distortion and how to control it' },
    { t: 397, label: 'How to choose a welding process' },
    { t: 438, label: 'Weld joint types' },
    { t: 449, label: 'Weld symbols explained' },
    { t: 475, label: 'Recap' },
    { t: 516, label: 'The Booklet Page' },
  ],

  /* The six abbreviations on the video's Booklet Page (VIDEO12_ABBRS). */
  abbr: [
    { term: 'GMAW', full: 'Gas Metal Arc Welding' },
    { term: 'GTAW', full: 'Gas Tungsten Arc Welding' },
    { term: 'HAZ', full: 'Heat-Affected Zone' },
    { term: 'MIG', full: 'Metal Inert Gas' },
    { term: 'SMAW', full: 'Shielded Metal Arc Welding' },
    { term: 'TIG', full: 'Tungsten Inert Gas' },
  ],

  /* The web version of the CONTROL PARAMETERS rail on the video's Booklet Page
     (VIDEO12_CONTROLS, in the rail's wording). Directions only, no values. */
  controls: {
    note: 'DIRECTIONS, NEVER SETPOINTS',
    items: [
      { family: 'Joint', symbol: '✓', name: 'Cleanliness', effect: 'Dirt, rust, paint ↑ porosity (TIG needs the cleanest joint)' },
      { family: 'Joint', symbol: '‖', name: 'Fit-up', effect: 'A gap ↑ burn-through' },
      { family: 'Heat', symbol: '♨', name: 'Current', effect: '↑ deeper melt and more distortion; ↓ lack of fusion' },
      { family: 'Heat', symbol: '»', name: 'Travel speed', effect: '↑ less heat, risk of lack of fusion; ↓ more heat, wider heat-affected zone' },
      { family: 'Shield', symbol: '◌', name: 'Gas cover', effect: 'Lost ↑ porosity' },
      { family: 'Shield', symbol: '▭', name: 'Rod storage', effect: 'Damp rods ↑ porosity' },
      { family: 'Sequence', symbol: '⊥', name: 'Tack · balance · preset', effect: '↓ distortion' },
    ],
  },

  /* Verbatim from the video's Booklet Page (12-welding-processes-compared-mig-vs/booklet-page-12.png). */
  takeaways: [
    { k: 'Three jobs', v: 'Each arc melts the joint, shields the pool and adds filler. The processes differ in shield and filler.' },
    { k: 'Shield', v: 'MIG and TIG use gas from a bottle, which wind blows away. Stick\'s coating makes its own gas and a crust.' },
    { k: 'Filler', v: 'MIG feeds the wire for you. TIG adds a rod by hand, with a pedal for heat. Stick\'s rod is the filler.' },
    { k: 'Failure', v: 'Each fails the way it works: lack of fusion, tungsten or slag inclusions, porosity. Heat brings distortion.' },
    { k: 'Pick', v: 'Ask where, what and how many. Then name the process in the weld symbol\'s tail.' },
  ],

  /* The Deep Dive on the page is a short, resumed version of each chapter: the full
     reasoning lives in the video. Each row seeks the embed at its timestamp. */
  digestLead:
    'All three arcs melt the joint the same way. What differs is how each one shields the pool and adds filler, and that decides how it fails and where it fits. The map:',
  digest: [
    { t: 120, title: 'What each welding arc sounds like', line: 'MIG crackles, TIG hums, stick spits and pops. Three arcs, three sounds, and each one is a clue to how that process works.' },
    { t: 144, title: 'How arc welding works', line: 'The arc melts a small pool that freezes into the bead. Cut the joint across and you see the weld metal, the fusion line and the heat-affected zone, never melted but changed by the heat.' },
    { t: 167, title: 'Shielding gas vs flux', line: 'Air in the pool leaves holes and can make the weld brittle. MIG and TIG hold it off with a dome of gas from a bottle; a stick rod burns its coating into its own gas and a slag crust.' },
    { t: 192, title: 'Welding outdoors in the wind', line: 'On a windy day the gas dome blows off a MIG pool and the bead fills with porosity. Stick makes its shield right at the arc, so field repairs so often go to stick, at the price of chipping slag.' },
    { t: 224, title: 'MIG welding explained', line: 'The wire comes off a spool, through the gun, and is the filler too. The machine helps hold the arc, so MIG is usually the easiest to learn.' },
    { t: 246, title: 'TIG welding explained', line: 'A tungsten tip carries the arc and stays solid, one hand dabs in the rod and a foot pedal sets the heat. The finest control of the three, and the hardest to do well.' },
    { t: 276, title: 'Stick welding explained', line: 'The rod burns shorter as it welds, so your hand feeds it down and along at once. Each process leaves its own bead.' },
    { t: 296, title: 'Welding defects: lack of fusion, inclusions, porosity', line: 'Each process fails the way it works, and the hardest failure to catch looks fine from outside. TIG can trap tungsten, stick can trap slag, and porosity can hit all three, always with a cause.' },
    { t: 350, title: 'Welding distortion and how to control it', line: 'The bead shrinks as it cools and pulls the plate out of square. Heat has a window, and tacking, balanced order and presetting keep the part true. Thin sheet narrows the window.' },
    { t: 397, title: 'How to choose a welding process', line: 'Three questions about the joint: where is it welded, what is it made of, and how many do you need? The same bracket gets three answers in three places.' },
    { t: 438, title: 'Weld joint types', line: 'The bracket meets in a T with a fillet weld. Butt, lap, corner and edge are the other common joints.' },
    { t: 449, title: 'Weld symbols explained', line: 'The weld symbol puts the joint on the drawing, and its tail can name the process. Watch the full breakdown for who chooses when the tail is left empty.' },
  ],

  blocks: [
    { type: 'step', step: 1 },
    {
      type: 'p',
      text: 'Last week’s bracket is back as two steel plates with one joint between them. MIG, TIG and stick welding can each join them, and each can make it strong. Weld it outside on a windy day, and the MIG bead can come out full of tiny holes with the machine set up just as before. Make it from thin sheet, and a stick rod can burn straight through. No machine is to blame. So what decides which process you should pick?',
    },

    { type: 'step', step: 2 },
    {
      type: 'callout',
      variant: 'quick',
      title: 'The short version',
      text: 'Arc welding does three jobs: an arc melts the joint, a shield keeps air off the molten pool, and filler builds the bead. The processes differ in shield and filler. MIG and TIG shield the pool with gas from a bottle, which wind can blow away; a stick rod’s coating makes its own gas and a crust, so it holds up outdoors. MIG feeds its wire for you with one hand on a trigger, TIG takes both hands and usually a foot pedal, and stick needs one hand and no gas bottle. So MIG is the easiest to learn, TIG gives the finest control, and stick has the simplest kit. For a bracket made in batches in a shop, the usual pick is MIG.',
    },

    { type: 'step', step: 3 },
    { type: 'digest' },

    { type: 'step', step: 5 },
    { type: 'booklet-page' },
  ],

  related: [
    { page: '04', note: 'Joints start on the drawing: design for manufacturing, where the weld symbol belongs.' },
    { page: '03', note: 'Distortion moves the hole. When the angle has a tolerance, this is the page.' },
    { page: '11', note: 'The same bracket, and what to ask when a weld comes back as a defect.' },
  ],
});
