/* ================= APP (shared by every subject; subject settings come from CFG) ================= */
const KEY = CFG.key;
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
['st', 'weak', 'chk', 'quiz', 'fc', 'prac', 'doneAt', 'rev'].forEach(k => { if (!S[k] || typeof S[k] != 'object') S[k] = {}; });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const DAY = 864e5;
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const iso = d => { const z = new Date(d); return z.getFullYear() + '-' + String(z.getMonth() + 1).padStart(2, '0') + '-' + String(z.getDate()).padStart(2, '0'); };
const pIso = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const fmtD = d => d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
const fmtS = d => d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
if (!S.exam || isNaN(pIso(S.exam))) { S.exam = iso(+today() + 21 * DAY); save(); }

const TM = {}; TOPICS.forEach((t, i) => { TM[t.id] = t; t.i = i; });
const CM = {}; CHS.forEach((c, i) => { CM[c.id] = c; c.i = i; });
const MM = {}; MODS.forEach((m, i) => { MM[m.id] = m; m.i = i; });
const FCI = FC.map((c, i) => ({ k: 'f' + i, t: c[0], q: c[1], a: c[2] }));
const QZI = QZ.map((c, i) => ({ k: 'q' + i, t: c[0], q: c[1], o: c[2], a: c[3], w: c[4] }));
const QBM = {}; QB.forEach(q => QBM[q.id] = q);
const PYQ = QB.filter(q => /^P\d/.test(q.id));
const isPYQ = q => CFG.pyqRe.test(q.id);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tq = id => QB.filter(q => q.t == id || (q.also || []).includes(id));
const st = id => S.st[id] || 'todo';
const ST_LABEL = { todo: 'Not started', learn: 'Learning', done: 'Done' };
const pct = x => Math.round(x * 100) + '%';
const pad2 = n => String(n).padStart(2, '0');
const chTopics = cid => TOPICS.filter(t => t.ch == cid);
const chNo = c => CHS.filter(x => x.m == c.m).indexOf(c) + 1;

/* ---------- icons ---------- */
const IC = {
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  next: '<path d="M9 18l6-6-6-6"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  book: '<path d="M3 5.5C5 4.5 8 4.5 11 6v13c-3-1.5-6-1.5-8-.5zM21 5.5c-2-1-5-1-8 .5v13c3-1.5 6-1.5 8-.5z"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  cards: '<rect x="3" y="6" width="14" height="13" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  quiz: '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5v.4M12 17h.01"/>',
  paper: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  chip: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><rect x="10" y="10" width="4" height="4"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>'
};
const CH_IC = [
  '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 10v4M11 10h2v4h-2zM16 10v4"/>',
  '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
  '<path d="M4 6h7a6 6 0 0 1 0 12H4z"/><path d="M17 12h4"/>',
  IC.chip,
  '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M12 4v16M4 12h16"/>',
  '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8 7.5l3 8M16 7.5l-3 8M8.5 6h7"/>',
  '<path d="M4 17l5-5 4 4 7-8"/><path d="M15 8h5v5"/>'
];
const ic = (p, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
/* hero illustration: an isometric chip with a subject glyph on top (glyph drawn flat, centred on 0,0, about ±30) */
function ISO(glyph) {
  const tr = (x1, y1, x2, x3, y3) => `<path d="M${x1} ${y1}H${x2}L${x3} ${y3}"/><circle cx="${x1}" cy="${y1}" r="3.2"/><circle cx="${x3}" cy="${y3}" r="3.2"/>`;
  const bit = (x, y, b) => `<rect x="${x}" y="${y}" width="22" height="24" rx="6" fill="var(--card)" stroke="var(--pri-bg2)"/><text x="${x + 11}" y="${y + 17}" text-anchor="middle" font-family="var(--mono)" font-size="12" font-weight="700" fill="var(--pri-ink)">${b}</text>`;
  return `<svg viewBox="0 0 320 210" role="img" aria-label="Chip illustration">
  <g fill="none" stroke="var(--pri)" stroke-opacity=".32" stroke-width="1.6"><g fill="var(--card)">${tr(14, 40, 70, 92, 64)}${tr(26, 92, 84, 110, 110)}${tr(10, 150, 58, 84, 124)}${tr(306, 52, 262, 236, 78)}${tr(312, 128, 276, 254, 104)}${tr(300, 176, 250, 228, 150)}</g>
  <path d="M0 20h320M0 190h320" stroke-dasharray="2 7"/></g>
  ${bit(40, 70, 1)}${bit(272, 20, 0)}${bit(30, 160, 0)}${bit(290, 140, 1)}
  <polygon points="100,118 190,164 190,180 100,134" fill="#a796ff"/><polygon points="190,164 280,118 280,134 190,180" fill="#8b77f7"/>
  <polygon points="190,72 280,118 190,164 100,118" fill="#d8d0ff"/>
  <path d="M106 127L190 170L274 127" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2.5" stroke-dasharray="2 5"/>
  <polygon points="125,82 190,116 190,142 125,108" fill="#4a30cf"/><polygon points="190,116 255,82 255,108 190,142" fill="#3a22b4"/>
  <polygon points="190,48 255,82 190,116 125,82" fill="#6a50f0"/>
  <g transform="translate(190 82) scale(1 .52) rotate(45)" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${glyph}</g>
</svg>`;
}

function setStatus(id, v) {
  S.st[id] = v;
  if (v == 'done') { if (!S.doneAt[id]) S.doneAt[id] = iso(today()); }
  else { delete S.doneAt[id]; delete S.rev[id]; }
  save();
}
function markDone(id, on) {
  setStatus(id, on ? 'done' : 'learn');
  if (on) { const c = S.chk[id] = {}; TM[id].can.forEach((_, i) => c[i] = 1); } else delete S.chk[id];
  save();
}
function strength(id) {
  const parts = [], q = S.quiz[id];
  if (q && q[1]) parts.push([q[0] / q[1], 2]);
  const pr = QB.filter(x => x.t == id && S.prac[x.id]);
  if (pr.length) parts.push([pr.reduce((a, x) => a + ({ got: 1, part: .5, miss: 0 })[S.prac[x.id]], 0) / pr.length, 2]);
  const fc = FCI.filter(c => c.t == id && S.fc[c.k]);
  if (fc.length) parts.push([fc.reduce((a, c) => a + S.fc[c.k].b / 3, 0) / fc.length, 1]);
  if (!parts.length) return null;
  return parts.reduce((a, p) => a + p[0] * p[1], 0) / parts.reduce((a, p) => a + p[1], 0);
}
const isWeak = id => { if (S.weak[id]) return true; const s = strength(id); return s != null && s < .6; };
const fcDue = c => { const r = S.fc[c.k]; return !r || pIso(r.due) <= today(); };
const pyqDone = () => PYQ.filter(q => st(q.t) == 'done').reduce((a, q) => a + q.m, 0);
const daysLeft = () => Math.round((pIso(S.exam) - today()) / DAY);
const meter = (v, cls = '') => `<div class="meter ${cls}" role="img" aria-label="${pct(v)}"><i style="width:${Math.max(0, Math.min(100, v * 100))}%"></i></div>`;
const tlink = id => `<a href="#t-${id}">${esc(TM[id].title)}</a>`;
const flagBtn = (id, label) => `<button class="flagbtn ${S.weak[id] ? 'on' : ''}" data-act="wflag" data-id="${id}" aria-pressed="${!!S.weak[id]}" aria-label="${S.weak[id] ? 'Unflag' : 'Flag'} ${esc(TM[id].title)} as weak">${ic(IC.flag)}${label || (S.weak[id] ? 'Flagged' : 'Flag')}</button>`;
const pyqPills = id => tq(id).filter(isPYQ).map(x => `<span class="pill pyq">${CFG.pill(x)} · ${x.m}m</span>`).join(' ');

/* ---------- revision plan ---------- */
const STAGES = [1, 3, 7];
function plan() {
  const t0 = today(); let days = daysLeft();
  if (days < 1) days = 1;
  const out = [];
  for (let d = 0; d < days; d++) out.push({ date: new Date(+t0 + d * DAY), learn: [], rev: [], tasks: [] });
  const pend = TOPICS.filter(t => st(t.id) != 'done').sort((a, b) => (isWeak(b.id) - isWeak(a.id)) || a.i - b.i);
  const reserve = days >= 6 ? 2 : days >= 3 ? 1 : 0, L = Math.max(1, days - reserve);
  const per = Math.max(1, Math.ceil(pend.length / L));
  pend.forEach((t, i) => out[Math.min(Math.floor(i / per), L - 1)].learn.push(t.id));
  TOPICS.forEach(t => {
    if (st(t.id) != 'done' || !S.doneAt[t.id]) return;
    const n = S.rev[t.id] || 0; if (n >= STAGES.length) return;
    const due = new Date(+pIso(S.doneAt[t.id]) + STAGES[n] * DAY);
    const k = Math.max(0, Math.round((due - t0) / DAY));
    if (k < days) out[k].rev.push(t.id);
  });
  const weakDone = TOPICS.filter(t => st(t.id) == 'done' && isWeak(t.id)).map(t => t.id);
  if (reserve >= 1) {
    const d = out[days - reserve];
    d.tasks.push({ t: 'Revise every weak topic' + (weakDone.length ? ' (' + weakDone.length + ' now)' : ''), h: '#weak' }, { t: 'Section A sprint: 6 × 3 marks in 30 min', h: '#timed' });
    out[days - 1].tasks.push({ t: 'Full PYQ mock paper: ' + CFG.pyqTotal + ' marks in 3 hours', h: '#timed' }, { t: 'Read the formula sheet once', h: '#formulas' });
  } else out[days - 1].tasks.push({ t: 'Section A sprint and formula sheet', h: '#timed' });
  const due = FCI.filter(fcDue).length;
  if (due) out[0].tasks.unshift({ t: due + ' flashcards due', h: '#flash' });
  return { days: out, pend: pend.length, per, reserve };
}

/* ---------- router ---------- */
const V = document.getElementById('view');
const NAV = { home: 'home', syllabus: 'home', t: 'home', practice: 'practice', flash: 'practice', quiz: 'practice', timed: 'practice', pyq: 'practice', plan: 'plan', weak: 'weak', formulas: 'formulas' };
let tick = null;
const stopTick = () => { if (tick) { clearInterval(tick); tick = null; } };
function route(keep) {
  const h = (location.hash || '#home').slice(1), [v, ...rest] = h.split('-'), arg = rest.join('-');
  const navKey = NAV[v] || 'home';
  document.querySelectorAll('nav.tabs a').forEach(a => { const on = a.getAttribute('href') == '#' + navKey; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  stopTick();
  const y = scrollY;
  (VIEWS[v] || VIEWS.home)(arg);
  if (keep === true) scrollTo(0, y); else scrollTo(0, 0);
}
const rerender = () => route(true);
addEventListener('hashchange', () => route());

/* ---------- overview ---------- */
let HM = null;
function vHome() {
  const done = TOPICS.filter(t => st(t.id) == 'done').length, weak = TOPICS.filter(t => isWeak(t.id)).length;
  const P = plan(), d0 = P.days[0], dl = daysLeft(), next = TOPICS.find(t => st(t.id) != 'done');
  if (!HM || !MM[HM]) HM = MODS[0].id;
  const r = done / TOPICS.length;
  V.innerHTML = `
  <section class="hero">
    <div>
      <div class="eyebrow">${esc(CFG.code)} <span style="opacity:.5;margin:0 .35rem">/</span> Exam prep</div>
      <h1>${esc(CFG.name)}</h1>
      <div class="meta">${MODS.length} modules<i>•</i>${CHS.length} chapters<i>•</i>${TOPICS.length} topics</div>
      <div class="prog"><p>${done} of ${TOPICS.length} topics completed</p>${meter(r, 'p')}</div>
      <div class="row">${next ? `<a class="btn pri big" href="#t-${next.id}">${ic(IC.book)}${done ? 'Continue studying' : 'Start studying'}</a>` : `<a class="btn pri big" href="#timed">${ic(IC.paper)}Take a full mock</a>`}<a class="btn big" href="#plan">Today's plan</a></div>
      ${next && done ? `<p class="small muted" style="margin-top:.8rem">Next up: ${tlink(next.id)}</p>` : ''}
    </div>
    <div class="art" aria-hidden="true">${CFG.art()}<div class="pctb">${pct(r)}</div></div>
  </section>
  <div class="grid">
    <div class="card stat"><b>${dl < 0 ? '—' : dl}</b><span>${dl < 0 ? 'exam date has passed' : 'days to exam · ' + fmtD(pIso(S.exam))}</span></div>
    <div class="card stat"><b>${pyqDone()}/${CFG.pyqTotal}</b><span>PYQ marks covered by done topics</span>${meter(pyqDone() / CFG.pyqTotal, 'p')}</div>
    <div class="card stat"><b>${weak}</b><span><a href="#weak">weak topics</a> to fix</span></div>
    <div class="card stat"><b>${FCI.filter(fcDue).length}</b><span><a href="#flash">flashcards due</a> today</span></div>
  </div>
  <div class="shead"><h2>Course syllabus</h2>
    <div class="seg" role="group" aria-label="Choose module">${MODS.map(m => `<button data-act="hmod" data-id="${m.id}" aria-pressed="${HM == m.id}">${esc(m.n)}</button>`).join('')}</div></div>
  <p class="small muted" style="margin:-.4rem 0 .4rem">${esc(MM[HM].t)} · <a href="#syllabus">search all topics</a></p>
  ${chapterCards(CHS.filter(c => c.m == HM), () => true, false)}
  <div class="grid2" style="margin-top:2rem">
    <div class="card"><h3>Today · ${fmtD(d0.date)}</h3>${dayList(d0)}<p style="margin-bottom:0"><a href="#plan">Full revision plan →</a></p></div>
    <div class="card"><h3>Weakest topics</h3>${weakList(6)}<h3>${esc(CFG.pattern.title)}</h3>
      <div class="scroll"><table><thead><tr><th>Section</th><th>Questions</th><th>Marks</th></tr></thead><tbody>${CFG.pattern.rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>
      <p class="small muted">${CFG.pattern.note}</p></div>
  </div>`;
}
function chapterCards(chs, hit, openAll) {
  return chs.map(c => {
    const all = chTopics(c.id), ts = all.filter(hit); if (!ts.length) return '';
    const dn = all.filter(t => st(t.id) == 'done').length, k = c.i % CH_IC.length;
    return `<details class="chap" data-ch="${c.id}" ${openAll || OPEN[c.id] ? 'open' : ''}><summary>
      <span class="cic t${c.i % 5}">${ic(CH_IC[k])}</span>
      <span class="cx"><span class="eyebrow">Chapter ${pad2(chNo(c))}</span><span class="ct">${esc(c.t)}</span></span>
      <span class="cn">${dn}/${all.length} topics</span>${ic(IC.chev, 'ic chev')}</summary>
      ${ts.map(t => { const s = st(t.id); return `<div class="trow ${s == 'done' ? 'isdone' : ''}"><input type="checkbox" class="chk" data-act="tdone" data-id="${t.id}" ${s == 'done' ? 'checked' : ''} aria-label="Mark ${esc(t.title)} complete"><a class="tt" href="#t-${t.id}">${esc(t.title)}</a>${pyqPills(t.id)}${s == 'learn' ? '<span class="pill learn">learning</span>' : ''}${isWeak(t.id) && !S.weak[t.id] ? '<span class="pill weak">weak</span>' : ''}${flagBtn(t.id)}</div>`; }).join('')}
      <div class="ctools"><a class="btn sm" href="#quiz-${c.id}">${ic(IC.quiz)}Quiz this chapter</a><a class="btn sm" href="#flash-${c.id}">${ic(IC.cards)}Flashcards</a></div></details>`;
  }).join('');
}
const OPEN = {};
document.addEventListener('toggle', e => { const d = e.target; if (d.classList && d.classList.contains('chap')) OPEN[d.dataset.ch] = d.open; }, true);
function weakList(n) {
  const w = TOPICS.filter(t => isWeak(t.id)).sort((a, b) => (strength(a.id) ?? 0) - (strength(b.id) ?? 0)).slice(0, n);
  if (!w.length) return `<p class="muted small">None yet. Topics show up here when you flag them, miss quiz questions or grade a practice answer as missed.</p>`;
  return `<ul style="padding-left:1.1rem;margin:0">${w.map(t => { const s = strength(t.id); return `<li>${tlink(t.id)} <span class="muted small">${s == null ? 'flagged' : pct(s)}</span></li>`; }).join('')}</ul>`;
}
function dayList(d) {
  const li = [];
  d.tasks.forEach(x => li.push(`<li><span class="tag">task</span><a href="${x.h}">${esc(x.t)}</a></li>`));
  d.rev.forEach(id => li.push(`<li><span class="tag">review</span>${tlink(id)}<button class="btn sm" data-act="reviewed" data-id="${id}">Reviewed</button></li>`));
  d.learn.forEach(id => li.push(`<li><input type="checkbox" class="chk" data-act="tdone" data-id="${id}" aria-label="Mark ${esc(TM[id].title)} done">${tlink(id)}${isWeak(id) ? ' <span class="pill weak">weak</span>' : ''}${flagBtn(id)}</li>`));
  return li.length ? `<ul>${li.join('')}</ul>` : `<p class="muted small">Nothing scheduled. Use the spare time for flashcards or a timed set.</p>`;
}
function sized(svg) {
  const m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  return m ? svg.replace('<svg class="dg"', `<svg class="dg" style="max-width:${Math.round(m[1] * 1.15)}px"`) : svg;
}

/* ---------- all topics + search ---------- */
let SQ = '';
function vSyl() {
  V.innerHTML = `<div class="ptitle"><h1>All topics</h1><a class="btn" href="#home">${ic(IC.back)}Overview</a></div>
  <p class="lede">Every chapter of both modules in syllabus order. Search looks inside titles, definitions, formulas and explanations.</p>
  <input type="search" id="sq" placeholder="Search topics, terms, formulas…" aria-label="Search topics" value="${esc(SQ)}"><div id="sl"></div>`;
  const q = document.getElementById('sq');
  q.addEventListener('input', () => { SQ = q.value; drawSyl(); });
  drawSyl();
}
function drawSyl() {
  const q = SQ.trim().toLowerCase();
  const hit = t => !q || (t.title + ' ' + t.defs.map(d => d.join(' ')).join(' ') + ' ' + t.f.join(' ') + ' ' + t.ex).toLowerCase().includes(q);
  const html = MODS.map(m => { const body = chapterCards(CHS.filter(c => c.m == m.id), hit, !!q); return body ? `<div class="shead"><h2>${esc(m.n)}: ${esc(m.t)}</h2></div>${body}` : ''; }).join('');
  document.getElementById('sl').innerHTML = html || '<p class="muted">No topic matches.</p>';
}

/* ---------- topic page ---------- */
function vTopic(id) {
  const t = TM[id]; if (!t) return VIEWS.home();
  const c = CM[t.ch], m = MM[c.m], s = st(id), chk = S.chk[id] || {}, qs = tq(id), nq = QZI.filter(q => q.t == id).length;
  const prev = TOPICS[t.i - 1], next = TOPICS[t.i + 1], pq = qs.filter(isPYQ);
  const sec = (h, b, cls = '') => b ? `<section class="sec ${cls}"><h2>${h}</h2>${b}</section>` : '';
  V.innerHTML = `
  <div class="thead noprint"><a class="btn" href="#home">${ic(IC.back)}Syllabus</a><span class="eyebrow">Module ${m.i + 1} · Chapter ${chNo(c)}</span>
    <button class="btn ${S.weak[id] ? 'on' : ''}" data-act="flag" aria-pressed="${!!S.weak[id]}">${ic(IC.flag)}${S.weak[id] ? 'Flagged weak' : 'Flag as weak'}</button></div>
  <h1>${esc(t.title)}</h1>
  <p class="small muted" style="margin-top:-.2rem">${esc(c.t)}${t.co ? ' · ' + t.co : ''}</p>
  <div class="row noprint" style="margin:.4rem 0 1rem">
    <div class="seg" role="group" aria-label="Topic status">${['todo', 'learn', 'done'].map(k => `<button data-act="status" data-v="${k}" aria-pressed="${s == k}">${ST_LABEL[k]}</button>`).join('')}</div>
    ${nq ? `<a class="btn sm" href="#quiz-${id}">${ic(IC.quiz)}Quiz (${nq})</a>` : ''}<a class="btn sm" href="#flash-${id}">${ic(IC.cards)}Cards</a>
  </div>
  <article class="paper">
  ${pq.length ? `<p class="note" style="margin-top:0">${CFG.notePrefix}: ${pq.map(x => `<b>${CFG.paperName(x)}</b> (${x.m} marks${x.sec ? ', Section ' + x.sec : ''})`).join(', ')}. The full solution is under "Worked examples".</p>` : ''}
  ${sec('Simple explanation', `<div class="ex">${t.ex}</div>`)}
  ${t.f.length ? `<div class="callout pri"><h3>Formulas and equations</h3><ul class="fx">${t.f.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
  ${sec('Definitions', t.defs.length ? `<dl class="defs">${t.defs.map(d => `<dt>${d[0]}</dt><dd>${d[1]}</dd>`).join('')}</dl>` : '')}
  ${sec('Tables', (t.tb || []).map(TB).join(''))}
  ${sec('Diagrams to practise drawing', (t.dg || []).map(d => `<figure class="dgf">${sized(d.s())}<figcaption>${d.c}</figcaption></figure>`).join(''))}
  ${sec('Worked examples', (t.sv || []).map((x, i) => `<div class="solved"><div class="q">${i + 1}. ${x.q}</div><div class="row noprint" style="margin-top:.6rem"><button class="btn sm" data-act="showans">Show solution</button></div><div class="ans" hidden>${x.a}</div></div>`).join(''))}
  ${t.mk && t.mk.length ? `<div class="callout warn"><h3>Common mistakes</h3><ul class="mist">${t.mk.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
  ${sec('Exam and practice questions', qs.length ? qs.map(x => `<div class="qitem"><div class="meta">${esc(x.src)} · ${x.m} marks${x.sec ? ' · Section ' + x.sec : ''}${S.prac[x.id] ? ' · your grade: ' + ({ got: 'got it', part: 'partly', miss: 'missed' })[S.prac[x.id]] : ''}</div>${esc(x.q)}</div>`).join('') + `<p class="row noprint"><a class="btn sm" href="#pyq">${ic(IC.paper)}Browse PYQ bank</a><a class="btn sm" href="#timed">${ic(IC.clock)}Timed practice</a></p>` : `<p class="muted small">No direct question in the past papers.</p><a class="btn sm noprint" href="#pyq">${ic(IC.paper)}Browse PYQ bank</a>`)}
  <section class="sec can"><h2>Check yourself: I can…</h2><p class="small muted">Tick every line and the topic is marked complete.</p>
    ${t.can.map((x, i) => `<label><input type="checkbox" data-act="can" data-i="${i}" ${chk[i] ? 'checked' : ''}> ${esc(x)}</label>`).join('')}</section>
  </article>
  <div class="pager noprint">
    ${s == 'done' ? `<button class="btn" data-act="status" data-v="learn">${ic(IC.check)}Completed · undo</button>` : `<button class="btn pri" data-act="complete">${ic(IC.check)}Mark complete</button>`}
    <div class="row">${prev ? `<a class="btn" href="#t-${prev.id}" aria-label="Previous topic: ${esc(prev.title)}">${ic(IC.back)}Previous</a>` : ''}${next ? `<a class="btn" href="#t-${next.id}" aria-label="Next topic: ${esc(next.title)}">Next topic${ic(IC.next)}</a>` : ''}</div>
  </div>`;
  V.dataset.topic = id;
}

/* ---------- practice hub ---------- */
const practiceTabs = on => `<div class="seg wide noprint" role="navigation" aria-label="Practice modes" style="margin:.2rem 0 1.2rem">${[['flash', 'Flashcards'], ['quiz', 'Quick quiz'], ['timed', 'Timed practice'], ['pyq', 'PYQ bank']].map(([k, n]) => `<a href="#${k}" class="${on == k ? 'on' : ''}">${n}</a>`).join('')}</div>`;
const practiceHead = (on, lede) => `<h1>Practice</h1>${practiceTabs(on)}${lede ? `<p class="lede">${lede}</p>` : ''}`;

/* ---------- flashcards ---------- */
let F = null;
function scopeItems(arr, sc) {
  if (!sc || sc == 'all') return arr;
  if (sc == 'weak') return arr.filter(x => isWeak(x.t));
  if (CM[sc]) return arr.filter(x => TM[x.t] && TM[x.t].ch == sc);
  if (TM[sc]) return arr.filter(x => x.t == sc);
  return arr;
}
const scopeName = sc => !sc || sc == 'all' ? 'All topics' : sc == 'weak' ? 'Weak topics' : CM[sc] ? CM[sc].t : TM[sc] ? TM[sc].title : 'All topics';
function scopePick(base, sc) {
  const cur = sc || 'all';
  return `<label class="small muted" for="scope" style="display:block;font-weight:600;color:var(--ink);margin-bottom:.3rem">Choose topics</label>
  <select id="scope" data-base="${base}" style="max-width:100%">${[['all', 'All topics'], ['weak', 'Weak topics'], ...MODS.flatMap(m => CHS.filter(c => c.m == m.id).map(c => [c.id, m.n + ' · ' + c.t]))].map(([k, n]) => `<option value="${k}" ${cur == k ? 'selected' : ''}>${esc(n)}</option>`).join('')}${TM[cur] ? `<option value="${cur}" selected>Topic: ${esc(TM[cur].title)}</option>` : ''}</select>`;
}
function vFlash(sc) {
  const pool = scopeItems(FCI, sc);
  if (!F || F.sc != (sc || '')) F = { sc: sc || '', q: shuffle(pool.filter(fcDue).map(c => c.k)), show: false, n: 0 };
  const box = [1, 2, 3].map(b => pool.filter(c => S.fc[c.k] && S.fc[c.k].b == b).length), unseen = pool.filter(c => !S.fc[c.k]).length;
  const cur = F.q.length ? FCI.find(c => c.k == F.q[0]) : null;
  V.innerHTML = `${practiceHead('flash', 'Three-box system. "Good" moves a card up a box and brings it back after 1, 3 or 7 days; "Again" keeps it in today\'s pile.')}
  <div class="card">${scopePick('flash', sc)}
  <p class="small muted" style="margin:.8rem 0 0">${pool.length} cards · new ${unseen} · box 1: ${box[0]} · box 2: ${box[1]} · box 3: ${box[2]} · left this session: ${F.q.length}</p></div>
  ${cur ? `<div class="flash" aria-live="polite"><div class="small muted">${tlink(cur.t)}</div><div class="front">${cur.q}</div>
     ${F.show ? `<div class="back">${cur.a}</div><div class="row" style="justify-content:center"><button class="btn" data-act="fc" data-v="again">Again</button><button class="btn pri" data-act="fc" data-v="good">Good</button></div>`
      : `<div class="row" style="justify-content:center"><button class="btn pri" data-act="fcshow">Show answer</button></div>`}</div>`
      : `<div class="flash"><div class="front">${F.n ? 'Session finished: ' + F.n + ' cards reviewed.' : 'No cards due in this deck.'}</div><div class="row" style="justify-content:center"><button class="btn" data-act="fccram">Study all ${pool.length} anyway</button></div></div>`}`;
}

/* ---------- quiz ---------- */
let Q = null, QN = 10;
function vQuiz(sc) {
  if (Q && Q.sc == (sc || '') && Q.items) return drawQuiz();
  const pool = scopeItems(QZI, sc);
  V.innerHTML = `${practiceHead('quiz')}
  <div class="card">${scopePick('quiz', sc)}
    <label for="qn" class="small" style="display:block;font-weight:600;margin:1rem 0 .3rem">Questions</label>
    <select id="qn">${[5, 10, 15, 20].map(n => `<option value="${n}" ${QN == n ? 'selected' : ''}>Up to ${n}</option>`).join('')}</select>
    <p class="note" style="margin:1rem 0">${pool.length} questions available in ${esc(scopeName(sc))}. Options are shuffled; missed questions lower that topic's strength and push it into weak topics.</p>
    ${pool.length ? `<button class="btn pri" data-act="qstart" data-sc="${sc || ''}">Start quiz</button>` : `<p>No questions here yet${sc == 'weak' ? ': no weak topics so far' : ''}.</p>`}</div>
  <p style="margin-top:1rem"><a class="btn" href="#pyq">${ic(IC.paper)}Browse PYQ bank</a></p>`;
  const qn = document.getElementById('qn'); qn.addEventListener('change', () => { QN = +qn.value; });
}
function drawQuiz() {
  const it = Q.items[Q.i];
  if (!it) {
    V.innerHTML = `${practiceHead('quiz')}<div class="card"><h2 style="margin-top:0">Quiz finished</h2><p class="stat"><b>${Q.score}/${Q.items.length}</b><span>correct</span></p>
    <div class="scroll"><table class="wtable"><thead><tr><th>Question</th><th>Result</th></tr></thead><tbody>${Q.items.map((x, i) => `<tr><td>${x.q}<br><span class="small muted">${tlink(x.t)}</span></td><td>${Q.res[i] ? '✓' : '✗ ' + esc(x.o[x.a])}</td></tr>`).join('')}</tbody></table></div>
    <div class="row" style="margin-top:1rem"><button class="btn pri" data-act="qstart" data-sc="${Q.sc}">Another round</button><a class="btn" href="#weak">See weak topics</a></div></div>`;
    return;
  }
  const done = Q.pick != null;
  V.innerHTML = `${practiceHead('quiz')}<p class="small muted">${esc(scopeName(Q.sc))} · question ${Q.i + 1} of ${Q.items.length} · score ${Q.score}</p>${meter(Q.i / Q.items.length, 'p')}
  <div class="card" style="margin-top:1rem"><p class="small muted" style="margin-top:0">${tlink(it.t)}</p><p style="font-size:1.12rem;font-weight:600">${it.q}</p>
  <div class="opts">${Q.ord.map(j => `<button class="opt ${done ? (j == it.a ? 'right' : j == Q.pick ? 'wrong' : '') : ''}" data-act="qpick" data-j="${j}" ${done ? 'disabled' : ''}>${it.o[j]}</button>`).join('')}</div>
  ${done ? `<p aria-live="polite"><b>${Q.pick == it.a ? 'Correct.' : 'Not quite.'}</b> ${it.w}</p><button class="btn pri" data-act="qnext">${Q.i + 1 < Q.items.length ? 'Next question' : 'See result'}</button>` : ''}</div>`;
}
function recordQuiz(t, ok) { const r = S.quiz[t] || [0, 0]; r[0] += ok ? 1 : 0; r[1] += 1; S.quiz[t] = r; save(); }

/* ---------- timed practice ---------- */
const MODES = Object.assign({}, CFG.mocks, {
  sprint: { n: 'Section A sprint', d: 'Six 3-mark answers', min: 30, kind: 'w', q: () => shuffle(QB.filter(q => q.sec == 'A' && q.m == 3)).slice(0, 6).map(q => q.id) },
  mixed: { n: 'Random mixed set', d: CFG.mixedDesc, min: 45, kind: 'w', q: () => shuffle(QB.slice()).slice(0, 6).map(q => q.id) },
  weakset: { n: 'Weak-topic set', d: 'Up to six questions from your weak topics', min: 40, kind: 'w', q: () => { const w = shuffle(QB.filter(q => isWeak(q.t))).slice(0, 6); return (w.length ? w : shuffle(QB.slice()).slice(0, 6)).map(q => q.id); } },
  mcq: { n: '15 MCQs in 12 minutes', d: 'Auto-graded speed round', min: 12, kind: 'm', q: () => shuffle(QZI.slice()).slice(0, 15).map(q => q.k) }
});
function modelAnswer(q) {
  const t = TM[q.t]; if (!t) return null;
  if (isPYQ(q)) { const tag = CFG.svTag(q); for (const id of [q.t, ...(q.also || [])]) { const x = ((TM[id] || {}).sv || []).find(s => s.q.includes(tag)); if (x) return x.a; } }
  const k = q.q.slice(0, 24).toLowerCase(), x = (t.sv || []).find(s => s.q.toLowerCase().includes(k)); return x ? x.a : null;
}
function vTimed() {
  const T0 = S.timer;
  if (T0 && MODES[T0.mode]) return drawTimed();
  V.innerHTML = `${practiceHead('timed', 'Write your answers on paper against the clock, then compare with the model answer and grade yourself. Grades feed the weak-topics tracker. The timer keeps running if you leave this page.')}
  <div class="grid">${Object.entries(MODES).map(([k, m]) => `<div class="card"><h3>${m.n}</h3><p class="small muted">${m.d} · ${m.min >= 60 ? m.min / 60 + ' h' : m.min + ' min'}</p><button class="btn pri" data-act="tstart" data-m="${k}">${ic(IC.clock)}Start</button></div>`).join('')}</div>
  ${S.lastRun ? `<p class="note" style="margin-top:1rem">Last run: ${esc(S.lastRun)}</p>` : ''}`;
}
function drawTimed() {
  const T0 = S.timer, M = MODES[T0.mode], left = Math.max(0, T0.end - Date.now());
  if (!left && !T0.done) { finishTimed(); return; }
  const clk = ms => { const s = Math.ceil(ms / 1000); return (s >= 3600 ? Math.floor(s / 3600) + ':' : '') + String(Math.floor(s % 3600 / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  let body = '';
  if (M.kind == 'm') {
    body = T0.qids.map((k, i) => { const it = QZI.find(q => q.k == k), a = T0.ans[k]; return `<div class="qitem"><div class="meta">${i + 1} · ${esc(TM[it.t].title)}</div><b>${it.q}</b><div class="opts">${(T0.ord && T0.ord[k] || it.o.map((_, j) => j)).map(j => `<button class="opt ${T0.done ? (j == it.a ? 'right' : j == a ? 'wrong' : '') : a == j ? 'pick' : ''}" data-act="tpick" data-k="${k}" data-j="${j}" ${T0.done ? 'disabled' : ''}>${it.o[j]}</button>`).join('')}</div>${T0.done ? `<p class="small">${it.w}</p>` : ''}</div>`; }).join('');
  } else {
    body = T0.qids.map((id, i) => { const q = QBM[id], g = T0.g[id], ma = modelAnswer(q), open = T0.done || T0.open[id]; return `<div class="qitem"><div class="meta">${i + 1} · ${esc(q.src)} · ${q.m} marks · ${tlink(q.t)}</div><p style="margin:.3rem 0"><b>${esc(q.q)}</b></p>
      ${open ? `<div class="ans">${ma || `Model answer: see the worked examples and diagrams on ${tlink(q.t)}.`}</div><div class="row" style="margin-top:.6rem" role="group" aria-label="Grade yourself">${['got', 'part', 'miss'].map(v => `<button class="btn sm ${g == v ? 'on' : ''}" data-act="tgrade" data-id="${id}" data-v="${v}" aria-pressed="${g == v}">${({ got: 'Got it', part: 'Partly', miss: 'Missed' })[v]}</button>`).join('')}</div>`
        : `<button class="btn sm" data-act="topen" data-id="${id}">I've written it, show model answer</button>`}</div>`; }).join('');
  }
  let res = '';
  if (T0.done) {
    if (M.kind == 'm') { const sc = T0.qids.filter(k => T0.ans[k] == QZI.find(q => q.k == k).a).length; res = `<p class="stat"><b>${sc}/${T0.qids.length}</b><span>correct</span></p>`; }
    else { const tot = T0.qids.reduce((a, id) => a + QBM[id].m, 0), got = T0.qids.reduce((a, id) => a + QBM[id].m * ({ got: 1, part: .5, miss: 0 }[T0.g[id]] || 0), 0); res = `<p class="stat"><b>${got}/${tot}</b><span>self-graded marks (grade every answer for an accurate total)</span></p>`; }
  }
  V.innerHTML = `<div class="sticky row" style="justify-content:space-between"><div><b>${M.n}</b><br><span class="small muted">${T0.done ? 'Finished' : 'Time left'}</span></div>
    <div class="clock ${left < 300000 && !T0.done ? 'low' : ''}" id="clock" aria-live="off">${T0.done ? clk(T0.used || 0) : clk(left)}</div>
    <div class="row">${T0.done ? `<button class="btn pri" data-act="tclose">Close</button>` : `<button class="btn acc" data-act="tfinish">Finish now</button>`}</div></div>
    ${res}${body}`;
  if (!T0.done) tick = setInterval(() => {
    const l = S.timer.end - Date.now(), el = document.getElementById('clock');
    if (l <= 0) { stopTick(); finishTimed(); return; }
    if (el) { el.textContent = clk(l); el.classList.toggle('low', l < 300000); }
  }, 1000);
}
function finishTimed() {
  const T0 = S.timer, M = MODES[T0.mode]; if (!T0 || T0.done) return;
  T0.done = true; T0.used = Math.min(Date.now(), T0.end) - T0.start;
  if (M.kind == 'm') T0.qids.forEach(k => { const it = QZI.find(q => q.k == k); recordQuiz(it.t, T0.ans[k] == it.a); });
  save(); stopTick(); drawTimed();
}

/* ---------- PYQ bank ---------- */
function vPyq() {
  const groups = {};
  QB.forEach(q => { const g = q.src.split(' · ')[0]; (groups[g] = groups[g] || []).push(q); });
  V.innerHTML = `${practiceHead('pyq', 'Every past-paper and practice question, grouped by source. Open a model answer after you have written your own.')}
  ${Object.entries(groups).map(([g, qs]) => `<div class="shead"><h2>${esc(g)}</h2><span class="muted small">${qs.length} questions · ${qs.reduce((a, q) => a + q.m, 0)} marks</span></div>
    ${qs.map(q => { const ma = modelAnswer(q); return `<div class="qitem"><div class="meta">${esc(q.src.split(' · ').slice(1).join(' · ') || q.id)} · ${q.m} marks${q.sec ? ' · Section ' + q.sec : ''} · ${tlink(q.t)}</div><p style="margin:.3rem 0"><b>${esc(q.q)}</b></p>${ma ? `<div class="solved" style="border:0;padding:0;margin:.4rem 0 0;background:none"><button class="btn sm" data-act="showans">Show model answer</button><div class="ans" hidden>${ma}</div></div>` : `<p class="small muted">Answer: see ${tlink(q.t)}.</p>`}</div>`; }).join('')}`).join('')}`;
}

/* ---------- weak topics ---------- */
let WF = false;
function vWeak() {
  const rows = TOPICS.map(t => ({ t, s: strength(t.id), w: isWeak(t.id) })).filter(r => !WF || r.w)
    .sort((a, b) => (b.w - a.w) || ((a.s ?? 2) - (b.s ?? 2)) || a.t.i - b.t.i);
  V.innerHTML = `<h1>Weak topics</h1><p class="lede">Strength mixes your quiz accuracy, timed-practice grades and flashcard boxes. A topic counts as weak when you flag it or its strength is under 60%. Weak topics move to the front of the revision plan.</p>
  <div class="row" style="margin:.8rem 0"><button class="btn ${WF ? 'on' : ''}" data-act="wfilter" aria-pressed="${WF}">Only weak topics</button><span class="muted small">${TOPICS.filter(t => isWeak(t.id)).length} weak of ${TOPICS.length}</span></div>
  <div class="tablecard"><div class="scroll"><table class="wtable"><thead><tr><th>Topic</th><th>Strength</th><th>Evidence</th><th>Flag</th><th>Practise</th></tr></thead><tbody>
  ${rows.map(({ t, s, w }) => { const q = S.quiz[t.id], pr = QB.filter(x => x.t == t.id && S.prac[x.id]).length, fc = FCI.filter(c => c.t == t.id && S.fc[c.k]).length;
    return `<tr><td>${tlink(t.id)}${w ? ' <span class="pill weak">weak</span>' : ''}<br><span class="small muted">${esc(CM[t.ch].t)}</span></td>
    <td style="min-width:7rem">${s == null ? '<span class="muted small">no data</span>' : `${pct(s)}${meter(s, s < .6 ? 'w' : s < .8 ? 'm' : '')}`}</td>
    <td class="small">${q ? `quiz ${q[0]}/${q[1]}` : ''}${pr ? `<br>${pr} graded answers` : ''}${fc ? `<br>${fc} cards seen` : ''}</td>
    <td>${flagBtn(t.id)}</td>
    <td><div class="row">${QZI.some(x => x.t == t.id) ? `<a class="btn sm" href="#quiz-${t.id}">Quiz</a>` : ''}<a class="btn sm" href="#flash-${t.id}">Cards</a></div></td></tr>`; }).join('')}
  </tbody></table></div></div>`;
}

/* ---------- revision plan ---------- */
let RST = false;
function vPlan() {
  const P = plan(), dl = daysLeft();
  V.innerHTML = `<div class="ptitle"><h1>Revision plan</h1><div class="row"><label for="exd" class="small" style="font-weight:600">Exam date</label><input type="date" id="exd" value="${S.exam}"></div></div>
  <p class="lede">${dl < 0 ? 'This date has passed; set the next exam. ' : dl + ' days left. '}Weak topics come first. Check off finished topics and clear their flags to update the remaining schedule. ${P.pend} topics to go, about ${P.pend ? P.per : 0} a day.${P.reserve ? ` The last ${P.reserve == 2 ? 'two days are' : 'day is'} kept for weak-topic revision and timed papers.` : ''} Finished topics come back for short reviews after 1, 3 and 7 days.</p>
  ${P.days.map((d, i) => `<div class="day ${i == 0 ? 'today' : ''}"><h3>${i == 0 ? 'Today · ' + fmtS(d.date) : fmtD(d.date)}</h3>${dayList(d)}</div>`).join('')}
  <section class="sec noprint"><h2>Reset</h2><p class="small muted">Clears every status, checklist tick, quiz score, flashcard box and grade on this device.</p>
  ${RST ? `<div class="row"><b>Erase all progress?</b><button class="btn acc" data-act="reset">Yes, erase</button><button class="btn" data-act="noreset">Cancel</button></div>` : `<button class="btn" data-act="askreset">Reset progress…</button>`}</section>`;
  document.getElementById('exd').addEventListener('change', e => { if (e.target.value) { S.exam = e.target.value; save(); rerender(); } });
}

/* ---------- formula sheet ---------- */
function vForm() {
  V.innerHTML = `<h1>Formula sheet</h1><p class="lede">Every formula and equation from the topic pages, chapter by chapter. Prints cleanly.</p>
  ${CHS.map(c => { const ts = TOPICS.filter(t => t.ch == c.id && t.f.length); return ts.length ? `<section class="card" style="margin:1rem 0"><div class="eyebrow m">${esc(MM[c.m].n)} · Chapter ${pad2(chNo(c))}</div><h2 style="margin-top:.2rem">${esc(c.t)}</h2>${ts.map(t => `<h3>${tlink(t.id)}</h3><ul class="fx" style="--card:var(--panel)">${t.f.map(x => `<li>${x}</li>`).join('')}</ul>`).join('')}</section>` : ''; }).join('')}
  <div class="card">${CFG.extraFx()}</div>`;
}

const VIEWS = { home: vHome, syllabus: vSyl, t: vTopic, practice: vFlash, flash: vFlash, quiz: vQuiz, timed: vTimed, pyq: vPyq, weak: vWeak, plan: vPlan, formulas: vForm };

/* ---------- actions ---------- */
document.addEventListener('change', e => {
  const el = e.target;
  if (el.id == 'scope') { const v = el.value; location.hash = '#' + el.dataset.base + (v == 'all' ? '' : '-' + v); return; }
  if (!el.closest('[data-act]')) return;
  const a = el.dataset.act;
  if (a == 'can') {
    const id = V.dataset.topic, t = TM[id], c = S.chk[id] = S.chk[id] || {};
    if (el.checked) c[el.dataset.i] = 1; else delete c[el.dataset.i];
    const n = Object.keys(c).length;
    if (n == t.can.length) setStatus(id, 'done'); else if (st(id) == 'done' || (n && st(id) == 'todo')) setStatus(id, 'learn');
    save(); rerender();
  }
  if (a == 'tdone') { markDone(el.dataset.id, el.checked); rerender(); }
});
document.addEventListener('click', e => {
  const el = e.target.closest('button[data-act]'); if (!el) return;
  const a = el.dataset.act, id = el.dataset.id;
  switch (a) {
    case 'hmod': HM = id; rerender(); break;
    case 'status': { const tid = V.dataset.topic, v = el.dataset.v; setStatus(tid, v); if (v == 'done') { const c = S.chk[tid] = {}; TM[tid].can.forEach((_, i) => c[i] = 1); } if (v == 'todo') delete S.chk[tid]; save(); rerender(); break; }
    case 'complete': { const tid = V.dataset.topic; markDone(tid, true); const nx = TOPICS[TM[tid].i + 1]; if (nx) location.hash = '#t-' + nx.id; else rerender(); break; }
    case 'flag': { const tid = V.dataset.topic; if (S.weak[tid]) delete S.weak[tid]; else S.weak[tid] = 1; save(); rerender(); break; }
    case 'showans': { const ans = el.parentElement.parentElement.querySelector('.ans') || el.parentElement.querySelector('.ans'); ans.hidden = !ans.hidden; el.textContent = ans.hidden ? el.textContent.replace('Hide', 'Show') : el.textContent.replace('Show', 'Hide'); break; }
    case 'reviewed': S.rev[id] = (S.rev[id] || 0) + 1; save(); rerender(); break;
    case 'fcshow': F.show = true; rerender(); break;
    case 'fc': { const k = F.q.shift(), r = S.fc[k] || { b: 1 }; if (el.dataset.v == 'good') { r.b = S.fc[k] ? Math.min(3, r.b + 1) : 1; r.due = iso(+today() + STAGES[r.b - 1] * DAY); } else { r.b = 1; r.due = iso(today()); F.q.push(k); } S.fc[k] = r; F.show = false; F.n++; save(); rerender(); break; }
    case 'fccram': { const sc = location.hash.split('-').slice(1).join('-'); F.q = shuffle(scopeItems(FCI, sc).map(c => c.k)); F.show = false; F.n = 0; rerender(); break; }
    case 'qstart': { const sc = el.dataset.sc || '', items = shuffle(scopeItems(QZI, sc).slice()).slice(0, QN); Q = { sc, items, i: 0, score: 0, res: [], pick: null, ord: shuffle(items[0].o.map((_, j) => j)) }; drawQuiz(); scrollTo(0, 0); break; }
    case 'qpick': { const it = Q.items[Q.i], j = +el.dataset.j; Q.pick = j; const ok = j == it.a; if (ok) Q.score++; Q.res[Q.i] = ok; recordQuiz(it.t, ok); drawQuiz(); break; }
    case 'qnext': { Q.i++; Q.pick = null; if (Q.items[Q.i]) Q.ord = shuffle(Q.items[Q.i].o.map((_, j) => j)); drawQuiz(); scrollTo(0, 0); break; }
    case 'tstart': { const m = el.dataset.m, M = MODES[m], now = Date.now(); S.timer = { mode: m, start: now, end: now + M.min * 60000, qids: M.q(), ans: {}, g: {}, open: {}, ord: {}, done: false }; if (M.kind == 'm') S.timer.qids.forEach(k => S.timer.ord[k] = shuffle(QZI.find(q => q.k == k).o.map((_, j) => j))); save(); route(); break; }
    case 'tpick': if (!S.timer.done) { S.timer.ans[el.dataset.k] = +el.dataset.j; save(); rerender(); } break;
    case 'topen': S.timer.open[id] = 1; save(); rerender(); break;
    case 'tgrade': S.timer.g[id] = el.dataset.v; S.prac[id] = el.dataset.v; save(); rerender(); break;
    case 'tfinish': finishTimed(); break;
    case 'tclose': { const T0 = S.timer, M = MODES[T0.mode]; S.lastRun = M.n + ', ' + new Date().toLocaleDateString() + (M.kind == 'm' ? ': ' + T0.qids.filter(k => T0.ans[k] == QZI.find(q => q.k == k).a).length + '/' + T0.qids.length : ''); S.timer = null; save(); rerender(); break; }
    case 'wfilter': WF = !WF; rerender(); break;
    case 'wflag': if (S.weak[id]) delete S.weak[id]; else S.weak[id] = 1; save(); rerender(); break;
    case 'askreset': RST = true; rerender(); break;
    case 'noreset': RST = false; rerender(); break;
    case 'reset': { const ex = S.exam; S = { exam: ex }; ['st', 'weak', 'chk', 'quiz', 'fc', 'prac', 'doneAt', 'rev'].forEach(k => S[k] = {}); RST = false; F = null; Q = null; save(); rerender(); break; }
  }
});
/* when the deck or quiz scope changes, start a new session */
addEventListener('hashchange', () => { if (!/^#(flash|practice)/.test(location.hash)) F = null; if (!location.hash.startsWith('#quiz')) Q = null; });
route();
