/* Page 16 — Forging vs Casting vs Machining: Where Should a Part Start?  (section: Manufacturing) */
BOOKLET.addPage({
  id: '16',
  pageNo: '16',
  slug: 'forging-vs-casting-vs-machining',
  section: 'manufacturing',
  topicId: 'A8',
  title: 'Forging vs Casting vs Machining: Where Should a Part Start?',
  summary:
    'The same steel bracket can start three ways: squeezed hot in a die, poured into a mould, or cut from a solid block. Outside, all three can meet the drawing. Inside, they are not the same. This page shows what each start leaves inside the metal, what each route can shape and how the cost moves with quantity, and why the answer is often two routes. Along the way: closed-die (impression-die) and drop forging, sand casting, CNC machining from solid, wrought vs cast, the etch that shows forging grain flow, draft, cores and tool reach, tooling and break-even, near net shape and buy-to-fly, and the route card with its machining allowance and datum A.',
  runtime: '10:17',
  published: '2026-12-25',
  status: 'published',
  youtubeId: 'qksjarCNYHA',
  bookletPageImage: 'assets/img/booklet-page-16.png',
  thumbnail: 'assets/img/thumb-16.jpg',
  keywords: [
    'forging vs casting', 'forging vs casting vs machining', 'forging vs machining', 'casting vs forging',
    'difference between forging and casting', 'closed die forging', 'impression die forging', 'drop forging',
    'drop forged wrench', 'forging grain flow', 'wrought vs cast', 'cast steel vs forged steel',
    'near net shape', 'buy-to-fly', 'machining allowance', 'manufacturing process selection',
    'CNC machining', 'sand casting', 'tooling cost', 'break-even', 'route card', 'manufacturing', 'engineering',
  ],

  /* Timestamps are the final video's, from the synced timing that also wrote the YouTube chapters
     (16-forging-vs-casting-vs-machining/chapters.json → description.md). The last chapter
     ("Next page") is a teaser, so it is not listed here. */
  chapters: [
    { t: 0, label: 'Forging vs casting vs machining: where should a part start?' },
    { t: 46, label: 'The answer in one minute' },
    { t: 114, label: 'Closed die forging (impression die) and drop forging' },
    { t: 153, label: 'Sand casting and CNC machining from solid' },
    { t: 187, label: 'Wrought vs cast' },
    { t: 202, label: 'Forging grain flow: what the etch shows' },
    { t: 260, label: 'Cast steel vs forged steel under a repeating load' },
    { t: 285, label: 'What each process can shape: draft, cores, tool reach' },
    { t: 353, label: 'Cost vs quantity: tooling and break-even' },
    { t: 389, label: 'Near net shape and buy-to-fly' },
    { t: 425, label: 'Forged, then machined: machining allowance and datums' },
    { t: 466, label: 'The route card: five questions' },
    { t: 524, label: 'Recap' },
    { t: 558, label: 'The Booklet Page (screenshot this)' },
  ],

  /* The abbreviations on the video's Booklet Page. */
  abbr: [
    { term: 'CNC', full: 'Computer Numerical Control' },
    { term: 'OP', full: 'Operation' },
  ],

  /* The CONTROL PARAMETERS rail on the video's Booklet Page: each one a direction, never a number. */
  controls: {
    note: 'EACH ONE A DIRECTION, NEVER A NUMBER',
    items: [
      { family: 'Quantity', symbol: '·', name: 'Quantity', effect: 'More → tooling pays for itself (forged, cast)' },
      { family: 'Load', symbol: '·', name: 'Load', effect: 'Repeated or shock → a forging’s flow can help' },
      { family: 'Shape', symbol: '·', name: 'Shape', effect: 'Hollows and passages → cast; cross-holes and undercuts → machined' },
      { family: 'Lead time', symbol: '·', name: 'Lead time', effect: 'Shorter → cut from solid first' },
      { family: 'Alloy', symbol: '·', name: 'Alloy', effect: 'Made to pour or made to be worked → may rule a route out' },
      { family: 'Stock', symbol: '·', name: 'Stock', effect: 'Only on the faces that fit, seal or locate → less to cut' },
    ],
  },

  /* From the video's Booklet Page (booklet-page-16.png, the five cards; rows from
     RenewedChannel/video-engine/src/videos/16/page.ts). */
  takeaways: [
    { k: 'Start', v: 'Squeezed hot in a die, poured into a mould, or cut from a solid block. The start sets what the drawing cannot change later.' },
    { k: 'Inside', v: 'A forging’s flow follows the shape. A block’s flow is cut by the outline. A casting has none and can hold pores. Plan the flow with the load.' },
    { k: 'Shape', v: 'Hollows and passages: cast. Shapes the dies open around: forged. Anything a tool can reach: machined.' },
    { k: 'Cost', v: 'Tooling is paid once and shared by each part. Few or soon: cut from solid. Many: the tooling pays for itself.' },
    { k: 'Route', v: 'Forged or cast, then machined only where it fits, seals or locates. Datum first.' },
  ],

  /* The Deep Dive on the page is a short, resumed version of each chapter: the full
     reasoning lives in the video. Each row seeks the embed at its timestamp. */
  digestLead:
    'A quote prices one quantity and says nothing about what is inside the part. The map:',
  digest: [
    { t: 114, title: 'Closed die forging (impression die) and drop forging', line: 'A hot bar is squeezed between two dies, and the extra metal leaves at the parting line as flash. A drop forged stamp names the route, not a grade.' },
    { t: 153, title: 'Sand casting and CNC machining from solid', line: 'Liquid metal takes the shape of the mould and a riser feeds the thick corner. A cutter clears a solid block, and the inside corners keep the tool’s radius.' },
    { t: 187, title: 'Wrought vs cast', line: 'Wrought metal was worked after it was cast, while grey iron is made to pour. The alloy can rule a route out.' },
    { t: 202, title: 'Forging grain flow: what the etch shows', line: 'Cut, polish and etch all three brackets. The forging’s flow lines follow the corner, the block’s lines end at it, and the casting has none.' },
    { t: 260, title: 'Cast steel vs forged steel under a repeating load', line: 'For repeated or shock loads, a forging’s flow can help the most. Check the load, not the label.' },
    { t: 285, title: 'What each process can shape: draft, cores, tool reach', line: 'Hollows point to casting, open shapes to forging, and shapes a tool can reach to machining.' },
    { t: 353, title: 'Cost vs quantity: tooling and break-even', line: 'Cutting from solid stays nearly flat per part. With tooling, the cost starts high and falls as quantity grows. Where the lines cross depends on the part.' },
    { t: 389, title: 'Near net shape and buy-to-fly', line: 'Machining from solid turns most of the block into chips. Starting closer to the part leaves less to cut away, but the die takes time to make.' },
    { t: 425, title: 'Forged, then machined: machining allowance and datums', line: 'Most real parts use two routes. Extra stock is left only on the faces that fit, seal or locate, and the datum face is machined first.' },
    { t: 466, title: 'The route card: five questions', line: 'Metal, load, shape, quantity and lead time, asked of one bracket. Watch the full breakdown to see why it gets two routes over its life.' },
  ],

  blocks: [
    { type: 'step', step: 1 },
    {
      type: 'p',
      text: 'One bracket, three ways to start it: squeezed hot in a die, poured into a mould, or cut from a solid block. Outside, all three can meet the drawing. Inside, they are not the same. The choice is often settled by the cheapest quote, but a quote prices one quantity and says nothing about what is inside. So where should the part start?',
    },

    { type: 'step', step: 2 },
    {
      type: 'callout',
      variant: 'quick',
      title: 'The short version',
      text: 'Each route starts the metal in a different state, and that start shows up inside. A forging’s flow lines follow the shape, a block’s are cut by the outline, and a casting has no flow direction and can hold pores. Hollows and passages suit casting, shapes a die can open around suit forging, and a cutter makes what it can reach. For a few parts, cut them from solid. For many, the tooling pays for itself. Most forged and cast parts are then machined, but only on the faces that must fit, seal or locate.',
    },

    { type: 'step', step: 3 },
    { type: 'digest' },

    { type: 'step', step: 5 },
    { type: 'booklet-page' },
  ],

  related: [
    { page: '15', note: 'The previous page, on merging parts: the one-piece bracket this page starts from.' },
    { page: '05', note: 'The two ways to cast, and how a riser feeds the thick section.' },
    { page: '03', note: 'The tolerances a machine can hold on the faces that get cut.' },
  ],
});
