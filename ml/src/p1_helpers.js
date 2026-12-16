/* ---------- SVG drawing helpers (all diagrams are drawn in the page) ---------- */
let MK = 0;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SV = (w, h, b, l) => `<svg class="dg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(l)}"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
const T = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="currentColor" stroke="none" font-size="13" class="${c}">${t}</text>`;
const L = (...p) => `<polyline points="${p.join(' ')}"/>`;
const D = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="currentColor"/>`;
const R = (x, y, w, h, t, c = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" class="${c}"/>` + (t ? T(x + w / 2, y + h / 2 + 5, t) : '');
/* gate: 36 tall. inputs y+9 / y+27, output y+18.
   AND in x, out x+40 (NAND x+48). OR in x+4, out x+42 (NOR x+50). XOR in x+4, out x+48 (XNOR x+56). NOT in x, out x+38 */
function G(k, x, y) {
  let s = '', b = null;
  if (k == 'AND' || k == 'NAND') { s = `<path d="M${x} ${y}h22a18 18 0 0 1 0 36h-22z"/>`; if (k == 'NAND') b = x + 44; }
  if (/OR$/.test(k)) {
    const X = k[0] == 'X' ? x + 6 : x;
    s = `<path d="M${X} ${y}q10 18 0 36q28 0 42-18q-14-18-42-18z"/>` + (k[0] == 'X' ? `<path d="M${x} ${y}q10 18 0 36"/>` : '');
    if (k == 'NOR') b = x + 46; if (k == 'XNOR') b = x + 52;
  }
  if (k == 'NOT' || k == 'BUF') { s = `<path d="M${x} ${y + 4}l30 14l-30 14z"/>`; if (k == 'NOT') b = x + 34; }
  if (b) s += `<circle cx="${b}" cy="${y + 18}" r="4"/>`;
  return s;
}
const GOUT = { AND: 40, NAND: 48, OR: 42, NOR: 50, XOR: 48, XNOR: 56, NOT: 38, BUF: 30 };
/* flip-flop box: 70x80. ins at y+20 (and y+60), clock pin at y+40. Q at y+20, Q' at y+60. pins stick out 16px */
function FF(x, y, ins, nm, o = {}) {
  let s = R(x, y, 70, 80) + T(x + 35, y + 96, nm, 'middle', 'sm');
  ins.forEach((p, i) => { const yy = y + 20 + i * 40; s += L(`${x - 16},${yy}`, `${x},${yy}`) + T(x + 6, yy + 5, p, 'start'); });
  s += `<path d="M${x} ${y + 33}l9 7l-9 7"/>` + L(`${x - 16},${y + 40}`, `${x - (o.neg ? 8 : 0)},${y + 40}`);
  if (o.neg) s += `<circle cx="${x - 4}" cy="${y + 40}" r="4"/>`;
  s += L(`${x + 70},${y + 20}`, `${x + 86},${y + 20}`) + T(x + 64, y + 25, 'Q', 'end');
  if (!o.noQb) s += L(`${x + 70},${y + 60}`, `${x + 86},${y + 60}`) + T(x + 64, y + 65, "Q'", 'end');
  if (o.clr) s += L(`${x + 35},${y + 80}`, `${x + 35},${y + 92}`) + `<circle cx="${x + 35}" cy="${y + 84}" r="4"/>` + T(x + 35, y + 74, 'CLR', 'middle', 'sm');
  return s;
}
/* digital waveforms: rows [{n:'CLK', v:'0101'}] */
function WAVE(rows, cw = 26, lab = 'Timing diagram') {
  const n = Math.max(...rows.map(r => r.v.length)), rh = 40, x0 = 64;
  let s = '';
  for (let i = 0; i <= n; i++) s += `<line x1="${x0 + i * cw}" y1="6" x2="${x0 + i * cw}" y2="${rows.length * rh + 4}" class="grid"/>`;
  rows.forEach((r, k) => {
    const yb = k * rh + 34, yt = yb - 22; let p = [], prev = null;
    [...r.v].forEach((c, i) => { const y = c == '1' ? yt : yb; if (prev !== null && prev != y) p.push(`${x0 + i * cw},${prev}`); p.push(`${x0 + i * cw},${y}`, `${x0 + (i + 1) * cw},${y}`); prev = y; });
    s += T(x0 - 8, yb - 6, r.n, 'end') + `<polyline points="${p.join(' ')}" class="${r.c || ''}"/>`;
  });
  return SV(x0 + n * cw + 10, rows.length * rh + 12, s, lab);
}
/* K-map. nv = 2,3,4. ones / dc arrays of minterms. groups: [[minterms...], ...] */
function KMAP(nv, ones, dc = [], groups = [], names) {
  const gc = [0, 1, 3, 2], cw = 52, ch = 40, x0 = 70, y0 = 46;
  names = names || ['A', 'B', 'C', 'D'].slice(0, nv);
  const rows = nv == 2 ? [0, 1] : nv == 3 ? [0, 1] : gc, cols = nv == 2 ? [0, 1] : gc;
  const rbits = nv == 4 ? 2 : 1, cbits = nv == 2 ? 1 : 2;
  const bin = (v, b) => v.toString(2).padStart(b, '0');
  const idx = (r, c) => r * (nv == 2 ? 2 : 4) + c;
  let s = T(x0 - 14, y0 - 12, names.slice(0, rbits).join('') + '\\' + names.slice(rbits).join(''), 'end', 'sm');
  cols.forEach((c, j) => s += T(x0 + j * cw + cw / 2, y0 - 10, bin(c, cbits), 'middle', 'sm'));
  rows.forEach((r, i) => {
    s += T(x0 - 10, y0 + i * ch + ch / 2 + 5, bin(r, rbits), 'end', 'sm');
    cols.forEach((c, j) => {
      const m = idx(r, c), x = x0 + j * cw, y = y0 + i * ch, v = ones.includes(m) ? '1' : dc.includes(m) ? 'X' : '0';
      s += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" class="cell"/>` + T(x + cw / 2, y + ch / 2 + 6, v, 'middle', v == '0' ? 'mute big' : 'big') + T(x + cw - 4, y + 12, m, 'end', 'tiny');
    });
  });
  groups.forEach((g, gi) => g.forEach(m => {
    rows.forEach((r, i) => cols.forEach((c, j) => { if (idx(r, c) == m) { const ins = 4 + gi * 4; s += `<rect x="${x0 + j * cw + ins}" y="${y0 + i * ch + ins}" width="${cw - 2 * ins}" height="${ch - 2 * ins}" rx="8" class="g${gi % 4}"/>`; } }));
  }));
  return SV(x0 + cols.length * cw + 16, y0 + rows.length * ch + 12, s, 'Karnaugh map');
}
/* state diagram: nodes [{id,x,y,t,s}] edges [{f,t,l,bend}] */
function SD(w, h, nodes, edges, lab) {
  const id = 'ah' + (++MK), N = {}; nodes.forEach(n => N[n.id] = n);
  let s = `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" stroke="none"/></marker></defs>`;
  edges.forEach(e => {
    const a = N[e.f], b = N[e.t], r = 24;
    if (e.f == e.t) {
      const up = e.dir || -1, cy = a.y + up * 38;
      s += `<path d="M${a.x - 10} ${a.y + up * 22}C${a.x - 34} ${cy + up * 14} ${a.x + 34} ${cy + up * 14} ${a.x + 10} ${a.y + up * 22}" marker-end="url(#${id})"/>` + T(a.x, cy + up * 18 + (up < 0 ? 0 : 10), e.l, 'middle', 'sm');
      return;
    }
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, bend = e.bend == null ? 0.18 : e.bend;
    const sx = a.x + ux * r, sy = a.y + uy * r, ex = b.x - ux * (r + 2), ey = b.y - uy * (r + 2);
    const mx = (sx + ex) / 2 - uy * d * bend, my = (sy + ey) / 2 + ux * d * bend;
    s += `<path d="M${sx} ${sy}Q${mx} ${my} ${ex} ${ey}" marker-end="url(#${id})"/>`;
    const lx = (sx + ex) / 4 + mx / 2, ly = (sy + ey) / 4 + my / 2;
    s += `<rect x="${lx - e.l.length * 3.6 - 3}" y="${ly - 10}" width="${e.l.length * 7.2 + 6}" height="16" class="lbl"/>` + T(lx, ly + 3, e.l, 'middle', 'sm');
  });
  nodes.forEach(n => s += `<circle cx="${n.x}" cy="${n.y}" r="24" class="node"/>` + T(n.x, n.y + (n.s ? 0 : 5), n.t) + (n.s ? T(n.x, n.y + 14, n.s, 'middle', 'sm') : ''));
  return SV(w, h, s, lab);
}
/* plain table data -> html */
function TB(t) {
  return `<figure class="tbl"><div class="scroll"><table><thead><tr>${t.h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${t.r.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${t.c ? `<figcaption>${t.c}</figcaption>` : ''}</figure>`;
}
/* gate overview cell */
function gateCell(k, x, y, ex) {
  const one = k == 'NOT' || k == 'BUF';
  let s = G(k, x + 30, y), ix = /OR$/.test(k) ? x + 34 : x + 30, ox = x + 30 + GOUT[k];
  if (one) s += L(`${x},${y + 18}`, `${x + 30},${y + 18}`) + T(x - 4, y + 23, 'A', 'end');
  else s += L(`${x},${y + 9}`, `${ix},${y + 9}`) + L(`${x},${y + 27}`, `${ix},${y + 27}`) + T(x - 4, y + 13, 'A', 'end') + T(x - 4, y + 31, 'B', 'end');
  s += L(`${ox},${y + 18}`, `${ox + 18},${y + 18}`) + T(ox + 22, y + 23, 'Y', 'start');
  return s + T(x + 52, y + 56, k, 'middle', 'b') + T(x + 52, y + 74, ex, 'middle', 'sm');
}
/* chain of n FFs (shift registers / counters) */
const BIN = (n, b) => n.toString(2).padStart(b, '0');

/* ---------- ML plot helpers ---------- */
/* PL: x-y plot. o = {w,h,x:[x0,x1],y:[y0,y1],xt,yt (tick values),xl,yl (axis labels),
   fn:[{f,c,d,lab,at}] curves, seg:[[x1,y1,x2,y2,cls,dash]], pts:[[x,y,cls,label]], txt:[[x,y,text,anchor,cls]], lab} */
function PL(o) {
  const W = o.w || 420, H = o.h || 260, l = 46, r = 18, t = 14, b = 38;
  const [x0, x1] = o.x, [y0, y1] = o.y;
  const X = v => +(l + (v - x0) / (x1 - x0) * (W - l - r)).toFixed(1), Y = v => +(H - b - (v - y0) / (y1 - y0) * (H - t - b)).toFixed(1);
  let s = '';
  (o.gy || []).forEach(v => s += `<line x1="${l}" y1="${Y(v)}" x2="${W - r}" y2="${Y(v)}" class="grid"/>`);
  s += L(`${l},${t}`, `${l},${H - b}`, `${W - r},${H - b}`);
  (o.xt || []).forEach(v => s += L(`${X(v)},${H - b}`, `${X(v)},${H - b + 4}`) + T(X(v), H - b + 16, v, 'middle', 'sm'));
  (o.yt || []).forEach(v => s += L(`${l - 4},${Y(v)}`, `${l},${Y(v)}`) + T(l - 7, Y(v) + 4, v, 'end', 'sm'));
  if (o.xl) s += T((l + W - r) / 2, H - 4, o.xl, 'middle', 'sm');
  if (o.yl) s += `<text transform="rotate(-90)" x="${-(t + H - b) / 2}" y="12" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">${o.yl}</text>`;
  (o.fn || []).forEach(f => {
    const p = []; for (let i = 0; i <= 80; i++) { const v = x0 + (x1 - x0) * i / 80, yv = f.f(v); if (yv >= y0 - 1e-9 && yv <= y1 + 1e-9) p.push(`${X(v)},${Y(yv)}`); }
    s += `<polyline points="${p.join(' ')}" class="${f.c || ''}"${f.d ? ' stroke-dasharray="6 4"' : ''}/>`;
    if (f.lab) { const a = f.at; s += T(X(a), Y(f.f(a)) - 8, f.lab, f.an || 'middle', 'sm'); }
  });
  (o.seg || []).forEach(q => s += `<line x1="${X(q[0])}" y1="${Y(q[1])}" x2="${X(q[2])}" y2="${Y(q[3])}" class="${q[4] || ''}"${q[5] ? ' stroke-dasharray="5 4"' : ''}/>`);
  (o.pts || []).forEach(p => {
    const c = p[2] || 'f', x = X(p[0]), y = Y(p[1]);
    s += c == 'x' ? L(`${x - 5},${y - 5}`, `${x + 5},${y + 5}`) + L(`${x - 5},${y + 5}`, `${x + 5},${y - 5}`) : `<circle cx="${x}" cy="${y}" r="4.5" class="${c}"/>`;
    if (p[3]) s += T(x + 8, y - 6, p[3], 'start', 'sm');
  });
  (o.txt || []).forEach(q => s += T(X(q[0]), Y(q[1]), q[2], q[3] || 'middle', q[4] || 'sm'));
  (o.circ || []).forEach(c => s += `<circle cx="${X(c[0])}" cy="${Y(c[1])}" r="${(c[2] * (W - l - r) / (x1 - x0)).toFixed(1)}" class="${c[3] || ''}" stroke-dasharray="5 4"/>`);
  return SV(W, H, s, o.lab || 'Plot');
}
/* TREE: nodes [{x,y,t,leaf}] (t may be array of lines), edges [[from,to,label]] */
function TREE(w, h, n, e, lab) {
  let s = '';
  e.forEach(([a, b, t]) => { const A = n[a], B = n[b]; s += L(`${A.x},${A.y + 16}`, `${B.x},${B.y - 16}`); if (t) s += T((A.x + B.x) / 2 + (B.x < A.x ? -8 : 8), (A.y + B.y) / 2 + 4, t, B.x < A.x ? 'end' : 'start', 'sm'); });
  n.forEach(d => {
    const lines = [].concat(d.t), ww = Math.max(...lines.map(x => x.length)) * 7 + 20, hh = 16 + lines.length * 14;
    s += `<rect x="${d.x - ww / 2}" y="${d.y - hh / 2}" width="${ww}" height="${hh}" rx="${d.leaf ? hh / 2 : 4}" class="node${d.leaf ? ' g1' : ''}"/>`;
    lines.forEach((x, i) => s += T(d.x, d.y - (lines.length - 1) * 7 + i * 14 + 4, x, 'middle', i ? 'sm' : ''));
  });
  return SV(w, h, s, lab);
}
/* FLOW: boxes left to right (or wrapped) with arrows */
function FLOW(steps, lab, o = {}) {
  const per = o.per || 4, bw = o.bw || 118, bh = o.bh || 46, gx = 28, gy = 34, rows = Math.ceil(steps.length / per);
  const W = per * bw + (per - 1) * gx + 20, H = rows * bh + (rows - 1) * gy + 20;
  let s = '';
  steps.forEach((t, i) => {
    const r = Math.floor(i / per), c = i % per, x = 10 + c * (bw + gx), y = 10 + r * (bh + gy);
    const lines = [].concat(t);
    s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" class="node${i == 0 || i == steps.length - 1 ? ' g1' : ''}"/>`;
    lines.forEach((q, k) => s += T(x + bw / 2, y + bh / 2 + 4 - (lines.length - 1) * 7 + k * 14, q, 'middle', k ? 'sm' : ''));
    if (i < steps.length - 1) {
      if (c < per - 1) s += L(`${x + bw},${y + bh / 2}`, `${x + bw + gx - 4},${y + bh / 2}`) + L(`${x + bw + gx - 10},${y + bh / 2 - 5}`, `${x + bw + gx - 4},${y + bh / 2}`, `${x + bw + gx - 10},${y + bh / 2 + 5}`);
      else s += L(`${x + bw / 2},${y + bh}`, `${x + bw / 2},${y + bh + gy / 2}`, `${10 + bw / 2},${y + bh + gy / 2}`, `${10 + bw / 2},${y + bh + gy - 4}`) + L(`${10 + bw / 2 - 5},${y + bh + gy - 10}`, `${10 + bw / 2},${y + bh + gy - 4}`, `${10 + bw / 2 + 5},${y + bh + gy - 10}`);
    }
  });
  return SV(W, H, s, lab);
}
/* DENDRO: leaves (names in order), merges [[i,j,height]] where i/j index leaves (0..n-1) or earlier clusters (n..) */
function DENDRO(names, merges, maxH, lab, ticks) {
  const W = 420, H = 250, l = 46, b = 40, t = 16, n = names.length, step = (W - l - 30) / (n - 1);
  const Y = v => H - b - v / maxH * (H - b - t);
  const pos = names.map((_, i) => ({ x: l + 15 + i * step, y: H - b }));
  let s = L(`${l},${t}`, `${l},${H - b}`);
  (ticks || []).forEach(v => s += L(`${l - 4},${Y(v)}`, `${l},${Y(v)}`) + T(l - 7, Y(v) + 4, v, 'end', 'sm'));
  names.forEach((nm, i) => s += T(pos[i].x, H - b + 18, nm, 'middle', 'sm'));
  merges.forEach(([a, c, h]) => {
    const A = pos[a], C = pos[c], y = Y(h);
    s += L(`${A.x},${A.y}`, `${A.x},${y}`, `${C.x},${y}`, `${C.x},${C.y}`) + T(Math.max(A.x, C.x) + 4, y - 4, h, 'start', 'tiny');
    pos.push({ x: (A.x + C.x) / 2, y });
  });
  s += `<text transform="rotate(-90)" x="${-(t + H - b) / 2}" y="12" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">distance</text>`;
  return SV(W, H, s, lab);
}
