/* ================= APP ================= */
const KEY = 'ml-prep-v1';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
['st', 'weak', 'chk', 'quiz', 'fc', 'prac', 'doneAt', 'rev'].forEach(k => { if (!S[k] || typeof S[k] != 'object') S[k] = {}; });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const DAY = 864e5;
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const iso = d => { const z = new Date(d); return z.getFullYear() + '-' + String(z.getMonth() + 1).padStart(2, '0') + '-' + String(z.getDate()).padStart(2, '0'); };
const pIso = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const fmtD = d => d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
if (!S.exam || isNaN(pIso(S.exam))) { S.exam = iso(+today() + 21 * DAY); save(); }

const TM = {}; TOPICS.forEach((t, i) => { TM[t.id] = t; t.i = i; });
const CM = {}; CHS.forEach(c => CM[c.id] = c);
const MM = {}; MODS.forEach(m => MM[m.id] = m);
const FCI = FC.map((c, i) => ({ k: 'f' + i, t: c[0], q: c[1], a: c[2] }));
const QZI = QZ.map((c, i) => ({ k: 'q' + i, t: c[0], q: c[1], o: c[2], a: c[3], w: c[4] }));
const QBM = {}; QB.forEach(q => QBM[q.id] = q);
const PYQ = QB.filter(q => /^P\d/.test(q.id));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tq = id => QB.filter(q => q.t == id || (q.also || []).includes(id));
const st = id => S.st[id] || 'todo';
const ST_LABEL = { todo: 'Not started', learn: 'Learning', done: 'Done' };
const pct = x => Math.round(x * 100) + '%';

function setStatus(id, v) {
  S.st[id] = v;
  if (v == 'done') { if (!S.doneAt[id]) S.doneAt[id] = iso(today()); }
  else { delete S.doneAt[id]; delete S.rev[id]; }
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
    out[days - 1].tasks.push({ t: 'Full PYQ mock paper: 45 marks in 3 hours', h: '#timed' }, { t: 'Read the formula sheet once', h: '#formulas' });
  } else out[days - 1].tasks.push({ t: 'Section A sprint and formula sheet', h: '#timed' });
  const due = FCI.filter(fcDue).length;
  if (due) out[0].tasks.unshift({ t: due + ' flashcards due', h: '#flash' });
  return { days: out, pend: pend.length, per, reserve };
}

/* ---------- router ---------- */
const V = document.getElementById('view');
let tick = null;
const stopTick = () => { if (tick) { clearInterval(tick); tick = null; } };
function route(keep) {
  const h = (location.hash || '#home').slice(1), [v, ...rest] = h.split('-'), arg = rest.join('-');
  const navKey = v == 't' ? 'syllabus' : v;
  document.querySelectorAll('nav.tabs a').forEach(a => a.classList.toggle('on', a.getAttribute('href') == '#' + navKey));
  stopTick();
  const y = scrollY;
  (VIEWS[v] || VIEWS.home)(arg);
  if (keep === true) scrollTo(0, y); else { scrollTo(0, 0); }
}
const rerender = () => route(true);
addEventListener('hashchange', () => route());

/* ---------- home ---------- */
function vHome() {
  const done = TOPICS.filter(t => st(t.id) == 'done').length, weak = TOPICS.filter(t => isWeak(t.id)).length;
  const P = plan(), d0 = P.days[0], dl = daysLeft(), next = TOPICS.find(t => st(t.id) != 'done');
  const art = TM[HERO[0]].dg[HERO[1]];
  V.innerHTML = `
  <section class="hero">
    <div><h1>Machine Learning, organised for the exam</h1>
      <p class="muted">Every syllabus topic from both modules plus the lab, with plain explanations, the diagrams you need to draw, every numerical solved step by step, and both past papers (2026-27 and 2024-25) linked to each topic. Mark topics as you go and the revision plan rebuilds itself.</p>
      <div class="row" style="margin-top:1rem">${next ? `<a class="btn pri" href="#t-${next.id}">Continue: ${esc(next.title)}</a>` : `<a class="btn pri" href="#timed">Take a full mock</a>`}<a class="btn" href="#plan">Today's plan</a></div></div>
    <figure class="art dgf" style="margin:0">${sized(art.s())}<figcaption>${art.c}</figcaption></figure>
  </section>
  <div class="grid">
    <div class="card soft stat"><b>${done}/${TOPICS.length}</b><span>topics done</span>${meter(done / TOPICS.length)}</div>
    <div class="card soft stat"><b>${pyqDone()}/45</b><span>PYQ marks covered by done topics</span>${meter(pyqDone() / 45)}</div>
    <div class="card soft stat"><b>${dl < 0 ? '—' : dl}</b><span>${dl < 0 ? 'exam date has passed' : 'days to exam (' + fmtD(pIso(S.exam)) + ')'}</span></div>
    <div class="card soft stat"><b>${weak}</b><span>weak topics · ${FCI.filter(fcDue).length} cards due</span></div>
  </div>
  <div class="grid" style="margin-top:1rem">
    <div class="card"><h3 style="margin-top:0">Today · ${fmtD(d0.date)}</h3>${dayList(d0)}<p><a href="#plan">Full revision plan →</a></p></div>
    <div class="card"><h3 style="margin-top:0">Progress by module</h3>${MODS.map(m => { const ts = TOPICS.filter(t => CM[t.ch].m == m.id), dn = ts.filter(t => st(t.id) == 'done').length; return `<p style="margin-bottom:.2rem"><b>${m.n}</b> <span class="muted small">${dn}/${ts.length}</span><br><span class="small muted">${m.t}</span></p>${meter(dn / ts.length)}`; }).join('')}
      <h3>Weakest topics</h3>${weakList(5)}</div>
  </div>
  <div class="card soft" style="margin-top:1rem"><h3 style="margin-top:0">End-term pattern (from the 2026-27 paper)</h3>
    <div class="scroll"><table><thead><tr><th>Section</th><th>Questions</th><th>Marks</th><th>Write like this</th></tr></thead><tbody>
    <tr><td>A</td><td>6 × 3</td><td>18</td><td>Definition + one formula, small example or diagram + 2–3 key points</td></tr>
    <tr><td>B</td><td>3 × 5</td><td>15</td><td>Full numerical: write the formula, show every row of the table, box the answer</td></tr>
    <tr><td>C</td><td>3 × 4</td><td>12</td><td>Applied case: pipeline steps, regression fit, NLP pipeline, with reasons</td></tr>
    <tr><td><b>Total</b></td><td>12</td><td><b>45</b></td><td>3 hours · the 2024-25 paper was 50 marks: 5 × 4 + 5 × 3 + 3 × 5</td></tr></tbody></table></div></div>`;
}
function weakList(n) {
  const w = TOPICS.filter(t => isWeak(t.id)).sort((a, b) => (strength(a.id) ?? 0) - (strength(b.id) ?? 0)).slice(0, n);
  if (!w.length) return `<p class="muted small">None yet. Topics show up here when you flag them, miss quiz questions or grade a practice answer as missed.</p>`;
  return `<ul style="padding-left:1.1rem;margin:0">${w.map(t => { const s = strength(t.id); return `<li>${tlink(t.id)} <span class="muted small">${s == null ? 'flagged' : pct(s)}</span></li>`; }).join('')}</ul>`;
}
function dayList(d) {
  const li = [];
  d.tasks.forEach(x => li.push(`<li><span class="tag">task</span><a href="${x.h}">${esc(x.t)}</a></li>`));
  d.rev.forEach(id => li.push(`<li><span class="tag">review</span>${tlink(id)}<button class="btn sm" data-act="reviewed" data-id="${id}">Reviewed</button></li>`));
  d.learn.forEach(id => li.push(`<li><input type="checkbox" class="chk" data-act="plandone" data-id="${id}" aria-label="Mark ${esc(TM[id].title)} done"><span class="tag">learn</span>${tlink(id)}${isWeak(id) ? ' <span class="pill weak">weak</span>' : ''}</li>`));
  return li.length ? `<ul>${li.join('')}</ul>` : `<p class="muted small">Nothing scheduled. Use the spare time for flashcards or a timed set.</p>`;
}
function sized(svg) {
  const m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  return m ? svg.replace('<svg class="dg"', `<svg class="dg" style="max-width:${Math.round(m[1] * 1.15)}px"`) : svg;
}

/* ---------- syllabus ---------- */
let SQ = '';
function vSyl() {
  V.innerHTML = `<h1>Syllabus</h1><p class="muted">Module → chapter → topic, in the order of the official syllabus. Blue badges show the 2025-26 paper questions that come from a topic.</p>
  <input type="search" id="sq" placeholder="Search topics, terms, formulas…" aria-label="Search topics" value="${esc(SQ)}"><div id="sl"></div>`;
  const q = document.getElementById('sq');
  q.addEventListener('input', () => { SQ = q.value; drawSyl(); });
  drawSyl();
}
function drawSyl() {
  const q = SQ.trim().toLowerCase();
  const hit = t => !q || (t.title + ' ' + t.defs.map(d => d.join(' ')).join(' ') + ' ' + t.f.join(' ') + ' ' + t.ex).toLowerCase().includes(q);
  let html = '';
  MODS.forEach(m => {
    html += `<div class="mod"><h2>${m.n}: ${esc(m.t)}</h2>`;
    CHS.filter(c => c.m == m.id).forEach(c => {
      const ts = TOPICS.filter(t => t.ch == c.id && hit(t)); if (!ts.length) return;
      const all = TOPICS.filter(t => t.ch == c.id), dn = all.filter(t => st(t.id) == 'done').length;
      html += `<details class="chap" ${q || m.id == 'm1' || true ? 'open' : ''}><summary><b>${esc(c.t)}</b><span class="muted small">${dn}/${all.length} done</span><a class="btn sm" href="#quiz-${c.id}">Quiz</a><a class="btn sm" href="#flash-${c.id}">Cards</a></summary>`;
      ts.forEach(t => {
        const s = st(t.id), ck = Object.keys(S.chk[t.id] || {}).length, py = tq(t.id).filter(x => /^[PY]\d/.test(x.id));
        html += `<div class="trow"><a class="tt" href="#t-${t.id}">${esc(t.title)}</a>${py.map(x => `<span class="pill pyq">${x.id[0] == 'P' ? '26' : '24'}·Q${x.id.slice(1)} · ${x.m}m</span>`).join(' ')}${isWeak(t.id) ? '<span class="pill weak">weak</span>' : ''}<span class="muted small">${ck}/${t.can.length}</span><span class="pill ${s}">${ST_LABEL[s]}</span></div>`;
      });
      html += `</details>`;
    });
    html += `</div>`;
  });
  document.getElementById('sl').innerHTML = html || '<p class="muted">No topic matches.</p>';
}

/* ---------- topic page ---------- */
function vTopic(id) {
  const t = TM[id]; if (!t) return VIEWS.syllabus();
  const c = CM[t.ch], m = MM[c.m], s = st(id), chk = S.chk[id] || {}, qs = tq(id), nq = QZI.filter(q => q.t == id).length;
  const prev = TOPICS[t.i - 1], next = TOPICS[t.i + 1];
  const sec = (h, b) => b ? `<section class="sec"><h2>${h}</h2>${b}</section>` : '';
  V.innerHTML = `
  <div class="crumb"><a href="#syllabus">${m.n}</a> › ${esc(c.t)} · ${t.co}</div>
  <h1>${esc(t.title)}</h1>
  <div class="row noprint" style="margin:.6rem 0 0">
    <div class="seg" role="group" aria-label="Topic status">${['todo', 'learn', 'done'].map(k => `<button data-act="status" data-v="${k}" aria-pressed="${s == k}">${ST_LABEL[k]}</button>`).join('')}</div>
    <button class="btn ${S.weak[id] ? 'on' : ''}" data-act="flag" aria-pressed="${!!S.weak[id]}">${S.weak[id] ? 'Flagged weak' : 'Flag as weak'}</button>
    ${nq ? `<a class="btn" href="#quiz-${id}">Quiz this topic (${nq})</a>` : ''}
    <a class="btn" href="#flash-${id}">Cards</a>
  </div>
  ${qs.some(x => /^[PY]\d/.test(x.id)) ? `<p class="note" style="margin-top:1rem">Asked in past papers: ${qs.filter(x => /^[PY]\d/.test(x.id)).map(x => `<b>${x.id[0] == 'P' ? '2026-27' : '2024-25'} Q${x.id.slice(1)}</b> (${x.m} marks, Section ${x.sec})`).join(', ')}. The full solution is under "Solved examples".</p>` : ''}
  ${sec('Simple explanation', `<div class="ex">${t.ex}</div>`)}
  ${sec('Definitions', t.defs.length ? `<dl class="defs">${t.defs.map(d => `<dt>${d[0]}</dt><dd>${d[1]}</dd>`).join('')}</dl>` : '')}
  ${sec('Formulas and equations', t.f.length ? `<ul class="fx">${t.f.map(x => `<li>${x}</li>`).join('')}</ul>` : '')}
  ${sec('Truth tables and comparison tables', (t.tb || []).map(TB).join(''))}
  ${sec('Diagrams to practise drawing', (t.dg || []).map(d => `<figure class="dgf">${sized(d.s())}<figcaption>${d.c}</figcaption></figure>`).join(''))}
  ${sec('Solved examples', (t.sv || []).map((x, i) => `<div class="solved"><div class="q">${i + 1}. ${x.q}</div><div class="row noprint" style="margin-top:.5rem"><button class="btn sm" data-act="showans">Show solution</button></div><div class="ans" hidden>${x.a}</div></div>`).join(''))}
  ${sec('Common mistakes', t.mk && t.mk.length ? `<ul class="mist">${t.mk.map(x => `<li>${x}</li>`).join('')}</ul>` : '')}
  ${sec('PYQ and assignment questions', qs.length ? qs.map(x => `<div class="qitem"><div class="meta">${esc(x.src)} · ${x.m} marks${x.sec ? ' · Section ' + x.sec : ''}${S.prac[x.id] ? ' · your grade: ' + ({ got: 'got it', part: 'partly', miss: 'missed' })[S.prac[x.id]] : ''}</div>${esc(x.q)}</div>`).join('') + `<p class="small muted">Practise these against the clock in <a href="#timed">Timed practice</a>.</p>` : '')}
  <section class="sec can"><h2>Checklist: I can…</h2><p class="small muted">Tick every line and the topic is marked done.</p>
    ${t.can.map((x, i) => `<label><input type="checkbox" data-act="can" data-i="${i}" ${chk[i] ? 'checked' : ''}> ${esc(x)}</label>`).join('')}</section>
  <div class="pager noprint">${prev ? `<a class="btn" href="#t-${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="btn" href="#t-${next.id}">${esc(next.title)} →</a>` : ''}</div>`;
  V.dataset.topic = id;
}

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
function scopeChips(base, sc) {
  return `<div class="row" role="group" aria-label="Choose a deck">${['all', 'weak', ...CHS.map(c => c.id)].map(k => `<a class="btn sm ${((sc || 'all') == k) ? 'on' : ''}" href="#${base}${k == 'all' ? '' : '-' + k}">${k == 'all' ? 'All' : k == 'weak' ? 'Weak' : CM[k].t.split(/[:,]/)[0]}</a>`).join('')}</div>`;
}
function vFlash(sc) {
  const pool = scopeItems(FCI, sc);
  if (!F || F.sc != (sc || '')) F = { sc: sc || '', q: shuffle(pool.filter(fcDue).map(c => c.k)), show: false, cram: false, n: 0 };
  const box = [1, 2, 3].map(b => pool.filter(c => S.fc[c.k] && S.fc[c.k].b == b).length), unseen = pool.filter(c => !S.fc[c.k]).length;
  const cur = F.q.length ? FCI.find(c => c.k == F.q[0]) : null;
  V.innerHTML = `<h1>Flashcards</h1><p class="muted">Three-box system. "Good" moves a card up a box and pushes it back 1, 3 or 7 days; "Again" sends it to box 1 for today.</p>
  ${scopeChips('flash', sc)}
  <p class="small muted" style="margin-top:.8rem">${esc(scopeName(sc))}: ${pool.length} cards · new ${unseen} · box 1: ${box[0]} · box 2: ${box[1]} · box 3: ${box[2]} · left in this session: ${F.q.length}</p>
  ${cur ? `<div class="flash" aria-live="polite"><div class="small muted">${tlink(cur.t)}</div><div class="front">${cur.q}</div>
     ${F.show ? `<div class="back">${cur.a}</div><div class="row" style="justify-content:center"><button class="btn acc" data-act="fc" data-v="again">Again</button><button class="btn pri" data-act="fc" data-v="good">Good</button></div>`
      : `<div class="row" style="justify-content:center"><button class="btn pri" data-act="fcshow">Show answer</button></div>`}</div>`
      : `<div class="flash"><div class="front">${F.n ? 'Session finished: ' + F.n + ' cards reviewed.' : 'No cards due in this deck.'}</div><div class="row" style="justify-content:center"><button class="btn" data-act="fccram">Study all ${pool.length} anyway</button></div></div>`}`;
}

/* ---------- quiz ---------- */
let Q = null;
function vQuiz(sc) {
  if (Q && Q.sc == (sc || '') && Q.items) return drawQuiz();
  const pool = scopeItems(QZI, sc);
  V.innerHTML = `<h1>Quiz</h1><p class="muted">Ten random multiple-choice questions with an explanation after each answer. Your accuracy feeds the weak-topics tracker.</p>
  ${scopeChips('quiz', sc)}${TM[sc] ? `<p class="note" style="margin-top:.8rem">Topic: ${tlink(sc)}</p>` : ''}
  <p class="small muted" style="margin-top:.8rem">${esc(scopeName(sc))}: ${pool.length} questions available.</p>
  ${pool.length ? `<button class="btn pri" data-act="qstart" data-sc="${sc || ''}">Start ${Math.min(10, pool.length)} questions</button>` : `<p>No questions here yet${sc == 'weak' ? ' — no weak topics so far' : ''}.</p>`}`;
}
function drawQuiz() {
  const it = Q.items[Q.i];
  if (!it) {
    V.innerHTML = `<h1>Quiz finished</h1><p class="stat"><b>${Q.score}/${Q.items.length}</b></p>
    <div class="scroll"><table class="wtable"><thead><tr><th>Question</th><th>Result</th></tr></thead><tbody>${Q.items.map((x, i) => `<tr><td>${x.q}<br><span class="small muted">${tlink(x.t)}</span></td><td>${Q.res[i] ? '✓' : '✗ ' + esc(x.o[x.a])}</td></tr>`).join('')}</tbody></table></div>
    <div class="row" style="margin-top:1rem"><button class="btn pri" data-act="qstart" data-sc="${Q.sc}">Another round</button><a class="btn" href="#weak">See weak topics</a></div>`;
    return;
  }
  const done = Q.pick != null;
  V.innerHTML = `<h1>Quiz</h1><p class="small muted">${esc(scopeName(Q.sc))} · question ${Q.i + 1} of ${Q.items.length} · score ${Q.score}</p>
  <div class="card"><p class="small muted" style="margin-top:0">${tlink(it.t)}</p><p style="font-size:1.1rem"><b>${it.q}</b></p>
  <div class="opts">${Q.ord.map(j => `<button class="opt ${done ? (j == it.a ? 'right' : j == Q.pick ? 'wrong' : '') : ''}" data-act="qpick" data-j="${j}" ${done ? 'disabled' : ''}>${it.o[j]}</button>`).join('')}</div>
  ${done ? `<p aria-live="polite"><b>${Q.pick == it.a ? 'Correct.' : 'Not quite.'}</b> ${it.w}</p><button class="btn pri" data-act="qnext">${Q.i + 1 < Q.items.length ? 'Next question' : 'See result'}</button>` : ''}</div>`;
}
function recordQuiz(t, ok) { const r = S.quiz[t] || [0, 0]; r[0] += ok ? 1 : 0; r[1] += 1; S.quiz[t] = r; save(); }

/* ---------- timed practice ---------- */
const MODES = {
  mock: { n: 'Full PYQ paper 2026-27', d: 'All 12 questions of the 2026-27 end-term, 45 marks', min: 180, kind: 'w', q: () => PYQ.map(q => q.id) },
  mock2: { n: 'Full PYQ paper 2024-25', d: 'All 13 questions of the 2024-25 end-term, 50 marks', min: 180, kind: 'w', q: () => QB.filter(q => /^Y\d/.test(q.id)).map(q => q.id) },
  sprint: { n: 'Section A sprint', d: 'Six 3-mark answers', min: 30, kind: 'w', q: () => QB.filter(q => q.sec == 'A').map(q => q.id) },
  mixed: { n: 'Random mixed set', d: 'Six questions from both PYQ papers and the class-notes bank', min: 45, kind: 'w', q: () => shuffle(QB.slice()).slice(0, 6).map(q => q.id) },
  weakset: { n: 'Weak-topic set', d: 'Up to six questions from your weak topics', min: 40, kind: 'w', q: () => { const w = shuffle(QB.filter(q => isWeak(q.t))).slice(0, 6); return (w.length ? w : shuffle(QB.slice()).slice(0, 6)).map(q => q.id); } },
  mcq: { n: '15 MCQs in 12 minutes', d: 'Auto-graded speed round', min: 12, kind: 'm', q: () => shuffle(QZI.slice()).slice(0, 15).map(q => q.k) }
};
function modelAnswer(q) {
  const t = TM[q.t]; if (!t) return null;
  if (/^[PY]\d/.test(q.id)) { const tag = (q.id[0] == 'P' ? '2026-27' : '2024-25') + ' paper Q' + q.id.slice(1) + ' ('; for (const id of [q.t, ...(q.also || [])]) { const x = ((TM[id] || {}).sv || []).find(s => s.q.includes(tag)); if (x) return x.a; } }
  const k = q.q.slice(0, 24).toLowerCase(), x = (t.sv || []).find(s => s.q.toLowerCase().includes(k)); return x ? x.a : null;
}
function vTimed() {
  const T0 = S.timer;
  if (T0 && MODES[T0.mode]) return drawTimed();
  V.innerHTML = `<h1>Timed practice</h1><p class="muted">Write your answers on paper against the clock, then compare with the model answer and grade yourself. Grades feed the weak-topics tracker. The timer keeps running if you leave this page.</p>
  <div class="grid">${Object.entries(MODES).map(([k, m]) => `<div class="card"><h3 style="margin-top:0">${m.n}</h3><p class="small muted">${m.d} · ${m.min >= 60 ? m.min / 60 + ' h' : m.min + ' min'}</p><button class="btn pri" data-act="tstart" data-m="${k}">Start</button></div>`).join('')}</div>
  ${S.lastRun ? `<p class="note" style="margin-top:1rem">Last run: ${esc(S.lastRun)}</p>` : ''}`;
}
function drawTimed() {
  const T0 = S.timer, M = MODES[T0.mode], left = Math.max(0, T0.end - Date.now());
  if (!left && !T0.done) { finishTimed(); return; }
  const clk = ms => { const s = Math.ceil(ms / 1000); return (s >= 3600 ? Math.floor(s / 3600) + ':' : '') + String(Math.floor(s % 3600 / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  let body = '';
  if (M.kind == 'm') {
    body = T0.qids.map((k, i) => { const it = QZI.find(q => q.k == k), a = T0.ans[k]; return `<div class="qitem"><div class="meta">${i + 1} · ${esc(TM[it.t].title)}</div><b>${it.q}</b><div class="opts">${(T0.ord && T0.ord[k] || it.o.map((_, j) => j)).map(j => [it.o[j], j]).map(([o, j]) => `<button class="opt ${T0.done ? (j == it.a ? 'right' : j == a ? 'wrong' : '') : a == j ? 'pick' : ''}" data-act="tpick" data-k="${k}" data-j="${j}" ${T0.done ? 'disabled' : ''}>${o}</button>`).join('')}</div>${T0.done ? `<p class="small">${it.w}</p>` : ''}</div>`; }).join('');
  } else {
    body = T0.qids.map((id, i) => { const q = QBM[id], g = T0.g[id], ma = modelAnswer(q), open = T0.done || T0.open[id]; return `<div class="qitem"><div class="meta">${i + 1} · ${esc(q.src)} · ${q.m} marks · ${tlink(q.t)}</div><p style="margin:.3rem 0"><b>${esc(q.q)}</b></p>
      ${open ? `<div class="ans">${ma || `Model answer: see the solved examples and diagrams on ${tlink(q.t)}.`}</div><div class="row" style="margin-top:.6rem" role="group" aria-label="Grade yourself">${['got', 'part', 'miss'].map(v => `<button class="btn sm ${g == v ? 'on' : ''}" data-act="tgrade" data-id="${id}" data-v="${v}" aria-pressed="${g == v}">${({ got: 'Got it', part: 'Partly', miss: 'Missed' })[v]}</button>`).join('')}</div>`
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

/* ---------- weak topics ---------- */
let WF = false;
function vWeak() {
  const rows = TOPICS.map(t => ({ t, s: strength(t.id), w: isWeak(t.id) })).filter(r => !WF || r.w)
    .sort((a, b) => (b.w - a.w) || ((a.s ?? 2) - (b.s ?? 2)) || a.t.i - b.t.i);
  V.innerHTML = `<h1>Weak topics</h1><p class="muted">Strength mixes your quiz accuracy, timed-practice grades and flashcard boxes. A topic counts as weak when you flag it or its strength is under 60%. Weak topics move to the front of the revision plan.</p>
  <div class="row" style="margin:.8rem 0"><button class="btn ${WF ? 'on' : ''}" data-act="wfilter" aria-pressed="${WF}">Only weak topics</button><span class="muted small">${TOPICS.filter(t => isWeak(t.id)).length} weak of ${TOPICS.length}</span></div>
  <div class="scroll"><table class="wtable"><thead><tr><th>Topic</th><th>Strength</th><th>Evidence</th><th>Flag</th><th>Practise</th></tr></thead><tbody>
  ${rows.map(({ t, s, w }) => { const q = S.quiz[t.id], pr = QB.filter(x => x.t == t.id && S.prac[x.id]).length, fc = FCI.filter(c => c.t == t.id && S.fc[c.k]).length;
    return `<tr><td>${tlink(t.id)}${w ? ' <span class="pill weak">weak</span>' : ''}<br><span class="small muted">${esc(CM[t.ch].t)}</span></td>
    <td style="min-width:7rem">${s == null ? '<span class="muted small">no data</span>' : `${pct(s)}${meter(s, s < .6 ? 'w' : s < .8 ? 'm' : '')}`}</td>
    <td class="small">${q ? `quiz ${q[0]}/${q[1]}` : ''}${pr ? `<br>${pr} graded answers` : ''}${fc ? `<br>${fc} cards seen` : ''}</td>
    <td><button class="btn sm ${S.weak[t.id] ? 'on' : ''}" data-act="wflag" data-id="${t.id}" aria-pressed="${!!S.weak[t.id]}">${S.weak[t.id] ? 'Flagged' : 'Flag'}</button></td>
    <td><div class="row">${QZI.some(x => x.t == t.id) ? `<a class="btn sm" href="#quiz-${t.id}">Quiz</a>` : ''}<a class="btn sm" href="#flash-${t.id}">Cards</a></div></td></tr>`; }).join('')}
  </tbody></table></div>`;
}

/* ---------- revision plan ---------- */
let RST = false;
function vPlan() {
  const P = plan(), dl = daysLeft();
  V.innerHTML = `<h1>Revision plan</h1>
  <div class="row"><label for="exd"><b>End-term exam date</b></label><input type="date" id="exd" value="${S.exam}"><span class="muted small">${dl < 0 ? 'This date has passed; set the next exam.' : dl + ' days left'}</span></div>
  <p class="note" style="margin-top:1rem">${P.pend} topics still to finish · about ${P.pend ? P.per : 0} per day. Weak topics come first, then syllabus order.${P.reserve ? ` The last ${P.reserve == 2 ? 'two days are' : 'day is'} kept for weak-topic revision and timed papers.` : ''} Finished topics come back for short reviews after 1, 3 and 7 days. Tick a topic here or finish its checklist and the plan rebuilds.</p>
  ${P.days.map((d, i) => `<div class="day ${i == 0 ? 'today' : ''}"><h3>${i == 0 ? 'Today · ' : ''}${fmtD(d.date)}</h3>${dayList(d)}</div>`).join('')}
  <section class="sec noprint"><h2>Reset</h2><p class="small muted">Clears every status, checklist tick, quiz score, flashcard box and grade on this device.</p>
  ${RST ? `<div class="row"><b>Erase all progress?</b><button class="btn acc" data-act="reset">Yes, erase</button><button class="btn" data-act="noreset">Cancel</button></div>` : `<button class="btn" data-act="askreset">Reset progress…</button>`}</section>`;
  document.getElementById('exd').addEventListener('change', e => { if (e.target.value) { S.exam = e.target.value; save(); rerender(); } });
}

/* ---------- formula sheet ---------- */
function vForm() {
  V.innerHTML = `<h1>Formula sheet</h1><p class="muted">Every formula and equation from the topic pages, chapter by chapter. Prints cleanly.</p>
  ${CHS.map(c => { const ts = TOPICS.filter(t => t.ch == c.id && t.f.length); return ts.length ? `<section class="sec"><h2>${esc(c.t)}</h2>${ts.map(t => `<h3>${tlink(t.id)}</h3><ul class="fx">${t.f.map(x => `<li>${x}</li>`).join('')}</ul>`).join('')}</section>` : ''; }).join('')}
  ${EXTRA_FX()}`;
}

const VIEWS = { home: vHome, syllabus: vSyl, t: vTopic, flash: vFlash, quiz: vQuiz, timed: vTimed, weak: vWeak, plan: vPlan, formulas: vForm };

/* ---------- actions ---------- */
document.addEventListener('change', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act;
  if (a == 'can') {
    const id = V.dataset.topic, t = TM[id], c = S.chk[id] = S.chk[id] || {};
    if (el.checked) c[el.dataset.i] = 1; else delete c[el.dataset.i];
    const n = Object.keys(c).length;
    if (n == t.can.length) setStatus(id, 'done'); else if (st(id) == 'done' || (n && st(id) == 'todo')) setStatus(id, 'learn');
    save(); rerender();
  }
  if (a == 'plandone') {
    const id = el.dataset.id; setStatus(id, el.checked ? 'done' : 'learn');
    if (el.checked) { const c = S.chk[id] = {}; TM[id].can.forEach((_, i) => c[i] = 1); save(); }
    rerender();
  }
});
document.addEventListener('click', e => {
  const el = e.target.closest('button[data-act]'); if (!el) return;
  const a = el.dataset.act, id = el.dataset.id;
  switch (a) {
    case 'status': { const tid = V.dataset.topic, v = el.dataset.v; setStatus(tid, v); if (v == 'done') { const c = S.chk[tid] = {}; TM[tid].can.forEach((_, i) => c[i] = 1); } if (v == 'todo') delete S.chk[tid]; save(); rerender(); break; }
    case 'flag': { const tid = V.dataset.topic; if (S.weak[tid]) delete S.weak[tid]; else S.weak[tid] = 1; save(); rerender(); break; }
    case 'showans': { const ans = el.closest('.solved').querySelector('.ans'); ans.hidden = !ans.hidden; el.textContent = ans.hidden ? 'Show solution' : 'Hide solution'; break; }
    case 'reviewed': S.rev[id] = (S.rev[id] || 0) + 1; save(); rerender(); break;
    case 'fcshow': F.show = true; rerender(); break;
    case 'fc': { const k = F.q.shift(), r = S.fc[k] || { b: 1 }; if (el.dataset.v == 'good') { r.b = Math.min(3, (S.fc[k] ? r.b : 1) + (S.fc[k] ? 1 : 1)); r.due = iso(+today() + STAGES[r.b - 1] * DAY); } else { r.b = 1; r.due = iso(today()); F.q.push(k); } S.fc[k] = r; F.show = false; F.n++; save(); rerender(); break; }
    case 'fccram': { const sc = (location.hash.split('-')[1] || ''); F.q = shuffle(scopeItems(FCI, sc).map(c => c.k)); F.show = false; F.n = 0; rerender(); break; }
    case 'qstart': { const sc = el.dataset.sc || '', items = shuffle(scopeItems(QZI, sc).slice()).slice(0, 10); Q = { sc, items, i: 0, score: 0, res: [], pick: null, ord: shuffle(items[0].o.map((_, j) => j)) }; drawQuiz(); scrollTo(0, 0); break; }
    case 'qpick': { const it = Q.items[Q.i], j = +el.dataset.j; Q.pick = j; const ok = j == it.a; if (ok) Q.score++; Q.res[Q.i] = ok; recordQuiz(it.t, ok); drawQuiz(); break; }
    case 'qnext': { Q.i++; Q.pick = null; if (Q.items[Q.i]) Q.ord = shuffle(Q.items[Q.i].o.map((_, j) => j)); drawQuiz(); scrollTo(0, 0); if (!Q.items[Q.i]) { const sc = Q.sc; Q = Object.assign(Q, { done: true }); } break; }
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
/* when the flashcard deck changes, start a new session */
addEventListener('hashchange', () => { if (!location.hash.startsWith('#flash')) F = null; if (!location.hash.startsWith('#quiz')) Q = null; });
route();
}</script>
</body>
</html>
