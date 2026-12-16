/* ================= SUBJECT SETTINGS ================= */
const CFG = {
  key: 'ml-prep-v1',
  code: 'BCSC 0708',
  name: 'Machine Learning',
  pyqRe: /^[PY]\d/,
  pyqTotal: 45,
  pill: q => (q.id[0] == 'P' ? '26' : '24') + '·Q' + q.id.slice(1),
  paperName: q => (q.id[0] == 'P' ? '2026-27' : '2024-25') + ' Q' + q.id.slice(1),
  notePrefix: 'Asked in past papers',
  svTag: q => (q.id[0] == 'P' ? '2026-27' : '2024-25') + ' paper Q' + q.id.slice(1) + ' (',
  mixedDesc: 'Six questions from both PYQ papers and the class-notes bank',
  mocks: {
    mock: { n: 'Full PYQ paper 2026-27', d: 'All 12 questions of the 2026-27 end-term, 45 marks', min: 180, kind: 'w', q: () => PYQ.map(q => q.id) },
    mock2: { n: 'Full PYQ paper 2024-25', d: 'All 13 questions of the 2024-25 end-term, 50 marks', min: 180, kind: 'w', q: () => QB.filter(q => /^Y\d/.test(q.id)).map(q => q.id) }
  },
  pattern: {
    title: 'End-term pattern (2026-27 paper)',
    rows: [['A', '6 × 3', 18], ['B', '3 × 5', 15], ['C', '3 × 4', 12], ['<b>Total</b>', '12', '<b>45</b>']],
    note: '3 hours. Section A: definition + one formula, small example or diagram + 2–3 key points. Section B: full numerical, every row of the table shown, answer boxed. Section C: applied case with reasons. The 2024-25 paper was 50 marks: 5 × 4 + 5 × 3 + 3 × 5.'
  },
  extraFx: () => EXTRA_FX(),
  art: () => ISO('<path d="M-16 -16L14 -8M-16 -16L14 8M-16 0L14 -8M-16 0L14 8M-16 16L14 -8M-16 16L14 8" stroke-width="2.5"/><circle cx="-16" cy="-16" r="4" fill="#6a50f0"/><circle cx="-16" cy="0" r="4" fill="#6a50f0"/><circle cx="-16" cy="16" r="4" fill="#6a50f0"/><circle cx="14" cy="-8" r="4" fill="#6a50f0"/><circle cx="14" cy="8" r="4" fill="#6a50f0"/>')
};
/*@SHARED app.js*/
}</script>
</body>
</html>
