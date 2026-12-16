/* ================= SUBJECT SETTINGS ================= */
const CFG = {
  key: 'dld-prep-v1',
  code: 'BCSG 0153',
  name: 'Digital Logic Design',
  pyqRe: /^P\d/,
  pyqTotal: 45,
  pill: q => 'PYQ ' + q.id.slice(1),
  paperName: q => 'Q' + q.id.slice(1),
  notePrefix: 'Asked in the 2025-26 paper',
  svTag: q => 'Q' + q.id.slice(1) + ' (',
  mixedDesc: 'Six questions from the PYQ, assignment and lecture bank',
  mocks: { mock: { n: 'Full PYQ paper 2025-26', d: 'All 12 questions of the 2025-26 end-term, 45 marks', min: 180, kind: 'w', q: () => PYQ.map(q => q.id) } },
  pattern: {
    title: 'End-term pattern (2025-26 paper)',
    rows: [['A', '6 × 3', 18], ['B', '3 × 5', 15], ['C', '3 × 4', 12], ['<b>Total</b>', '12', '<b>45</b>']],
    note: '3 hours. Section A: definition + one diagram or table + 2–3 key points. Section B: full design, table → K-map → equations → circuit. Section C: applied design with a worked example. Weightage: end-term 50%, mid-term 30%, TA 15%, attendance 5%.'
  },
  extraFx: () => `<h2 style="margin-top:0">Flip-flop excitation tables</h2>${TB(TM.ffrep.tb[0])}`,
  art: () => ISO('<path d="M-16 -15H0A15 15 0 0 1 0 15H-16Z"/><path d="M-26 -7H-16M-26 7H-16M15 0H26"/>')
};
/*@SHARED app.js*/
}</script>
</body>
</html>
