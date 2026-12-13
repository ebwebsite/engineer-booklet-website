/* Page 14 — Surface Finish Explained (Ra, Rz, Rq): How Smooth Is Smooth?  (section: Manufacturing) */
BOOKLET.addPage({
  id: '14',
  pageNo: '14',
  slug: 'surface-finish-explained',
  section: 'manufacturing',
  topicId: 'A7',
  title: 'Surface Finish Explained (Ra, Rz, Rq): How Smooth Is Smooth?',
  summary:
    'Two weld toes are ground smooth, the tester passes both, and one still hides a deep scratch where a fatigue crack can start. How can one roughness number hide it? This page shows that a roughness number is what a recipe returns: trace one line, filter it, take an average or the extremes, and read the callout. Along the way: how a surface roughness tester (profilometer) traces, why you measure across the lay, cutoff, sampling length and evaluation length, Ra and Rq, skewness, Ra vs Rz and Rt, surface finish symbols on an engineering drawing, the standards a callout cites, and the fingernail test.',
  runtime: '9:42',
  published: '2026-12-11',
  status: 'published',
  youtubeId: 'ArOac66Nn5w',
  bookletPageImage: 'assets/img/booklet-page-14.png',
  thumbnail: 'assets/img/thumb-14.jpg',
  keywords: [
    'surface finish', 'surface finish explained', 'surface roughness', 'surface roughness explained',
    'surface roughness parameters', 'ra vs rz', 'ra rz rq', 'ra surface finish', 'how is ra calculated',
    'rms surface finish', 'roughness average', 'Rq', 'Rz', 'Rt', 'skewness', 'surface roughness tester',
    'profilometer', 'measure across the lay', 'cutoff', 'sampling length', 'evaluation length',
    'surface finish symbols', 'ISO 21920', 'ASME B46.1', 'roughness comparator', 'fingernail test',
    'weld toe', 'fatigue', 'metrology', 'manufacturing', 'engineering',
  ],

  /* Timestamps are the final video's, from the synced timing that also wrote the YouTube chapters
     (14-surface-finish-standards-explained-ra/chapters.json → description.md). The last chapter
     ("Next page") is a teaser, so it is not listed here. */
  chapters: [
    { t: 0, label: 'Surface finish: how smooth is smooth?' },
    { t: 53, label: 'Ra, Rq, Rz in one minute (surface roughness explained)' },
    { t: 118, label: 'How a surface roughness tester traces (profilometer)' },
    { t: 181, label: 'Measure across the lay' },
    { t: 193, label: 'Cutoff, sampling length and evaluation length' },
    { t: 245, label: 'Ra, roughness average, and Rq' },
    { t: 274, label: 'Same Ra, different surface (skewness)' },
    { t: 320, label: 'Ra vs Rz: the scratch an average can hide' },
    { t: 402, label: 'Surface finish symbols on an engineering drawing' },
    { t: 489, label: 'Recap' },
    { t: 522, label: 'The Booklet Page' },
  ],

  /* The abbreviations on the video's Booklet Page. */
  abbr: [
    { term: 'ASME', full: 'American Society of Mechanical Engineers' },
    { term: 'ISO', full: 'International Organization for Standardization' },
    { term: 'Ra', full: 'Roughness Average' },
    { term: 'Rq', full: 'Root Mean Square' },
    { term: 'Rsk', full: 'Skewness' },
    { term: 'Rt', full: 'Total Height' },
    { term: 'Rz', full: 'Peak to Valley Height' },
  ],

  /* The CONTROL PARAMETERS rail on the video's Booklet Page: each one a direction, never a setpoint. */
  controls: {
    note: 'EACH ONE A DIRECTION, NEVER A SETPOINT',
    items: [
      { family: 'Trace', symbol: '·', name: 'Trace direction', effect: 'Across the lay → ↑ reading; along it → flatters the surface' },
      { family: 'Filter', symbol: '·', name: 'Cutoff', effect: 'Too short → roughness thrown away; too long → waviness counted' },
      { family: 'Filter', symbol: '·', name: 'Evaluation length', effect: 'Shorter → fewer sampling lengths averaged' },
      { family: 'Number', symbol: '·', name: 'Parameter', effect: 'Average (Ra, Rq) → size only; extremes (Rz, Rt) → a deep valley shows' },
      { family: 'Callout', symbol: '·', name: 'Limit type', effect: 'Plain → a few readings may be over; MAX → none' },
      { family: 'Callout', symbol: '·', name: 'Standard', effect: 'The one the callout cites → which Rz, which defaults' },
    ],
  },

  /* From the video's Booklet Page (14-surface-finish-standards-explained-ra/booklet-page-14.png, the five cards). */
  takeaways: [
    { k: 'Trace', v: 'One line, traced across the lay. The stylus tip rounds what it cannot reach.' },
    { k: 'Filter', v: 'The cutoff splits roughness from waviness. No cutoff on the drawing: the standard’s default.' },
    { k: 'Average', v: 'Ra and Rq give size, not shape. Flip the profile and they stay the same.' },
    { k: 'Extremes', v: 'One deep valley barely moves Ra. Rz and Rt can show it.' },
    { k: 'Callout', v: 'The symbol carries the recipe: parameter, limit, plain or max, and the standard.' },
  ],

  /* The Deep Dive on the page is a short, resumed version of each chapter: the full
     reasoning lives in the video. Each row seeks the embed at its timestamp. */
  digestLead:
    'A roughness number is not a property of the surface. It is what a recipe returns, and each step of the recipe can move it. The map:',
  digest: [
    { t: 118, title: 'How a surface roughness tester traces (profilometer)', line: 'A diamond stylus rides on the surface and records one single line. Its tip reaches the bottom of a wide valley but rides across a narrow one, and a pit beside the line never enters the number.' },
    { t: 181, title: 'Measure across the lay', line: 'The grinding marks have a direction, the lay. Along it the stylus slides down one groove and the surface looks smooth. Across it, the stylus meets every mark.' },
    { t: 193, title: 'Cutoff, sampling length and evaluation length', line: 'A filter splits form, waviness and roughness by wavelength, and its setting is the cutoff. Set it wrong and the same toe can pass or fail on a setting alone.' },
    { t: 245, title: 'Ra, roughness average, and Rq', line: 'Ra is the average distance of the profile from the mean line. Rq squares each distance first, so big deviations count more.' },
    { t: 274, title: 'Same Ra, different surface (skewness)', line: 'Flip a profile upside down and every peak becomes a pit, yet Ra and Rq do not change. Size and shape are two different questions, and sealing faces, sliding surfaces and paint care about both.' },
    { t: 320, title: 'Ra vs Rz: the scratch an average can hide', line: 'Add one deep scratch to the trace and watch four numbers react. One barely moves, one jumps to the full depth, and on a weld toe that valley acts like a small notch.' },
    { t: 402, title: 'Surface finish symbols on an engineering drawing', line: 'One symbol carries the whole recipe: the parameter, the limit, plain or max, and the standard it cites. Watch the full breakdown for the two extra lines that catch the second toe.' },
  ],

  blocks: [
    { type: 'step', step: 1 },
    {
      type: 'p',
      text: 'Two weld toes are ground smooth. The drawing asks for a roughness average of Ra 0.8 µm, and the tester passes both of them. One of them still hides a deep scratch along the toe, right where a fatigue crack can start. So how can one roughness number hide it?',
    },

    { type: 'step', step: 2 },
    {
      type: 'callout',
      variant: 'quick',
      title: 'The short version',
      text: 'A roughness number is what a recipe returns. Trace one line across the surface, filter it, then take an average or the extremes, and the drawing’s callout sets the limit. Change one step, and the number changes. Ra, the most common number, is an average, so one deep valley barely moves it. Rz and Rt look at the extremes and can show that valley. Read the recipe before you trust the number, and when one deep valley matters, ask for a number that can see it.',
    },

    { type: 'step', step: 3 },
    { type: 'digest' },

    { type: 'step', step: 5 },
    { type: 'booklet-page' },
  ],

  related: [
    { page: '07', note: 'Statistical process control, and the same lesson: an average can sit inside the limits while one part is out.' },
    { page: '03', note: 'A finer finish climbs in cost the same way a tighter tolerance does.' },
    { page: '12', note: 'The welding processes behind the bracket whose toe this page measures.' },
  ],
});
