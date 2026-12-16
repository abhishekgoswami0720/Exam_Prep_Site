/* ================= MODULE II ================= */
add({
  id: 'encoder', ch: 'c5', co: 'CO4', title: 'Encoder (4:2, 8:3, 16:4)',
  ex: `<p>An <b>encoder</b> does the opposite of a decoder: it has 2ⁿ input lines and n output lines, and outputs the <b>binary code of the input that is 1</b>. Example: in an 8:3 (octal-to-binary) encoder, if D5 = 1 the output is 101.</p>
<p>Each output bit is simply the <b>OR of the inputs whose code has a 1 in that bit</b>. For 8:3: X (MSB) = D4 + D5 + D6 + D7, Y = D2 + D3 + D6 + D7, Z = D1 + D3 + D5 + D7.</p>
<p><b>Limitations of a simple encoder:</b> (1) if two inputs are 1 at the same time the output is meaningless (D3 and D6 together give 111, which looks like D7); (2) the output 000 appears both when D0 = 1 and when no input is active. A <b>priority encoder with a valid bit</b> fixes both.</p>`,
  defs: [['Encoder', 'Combinational circuit converting 2ⁿ input lines (one active) into an n-bit code.'], ['Octal-to-binary encoder', '8:3 encoder.']],
  f: ['4:2: X = D2 + D3, Y = D1 + D3', '8:3: X = D4+D5+D6+D7, Y = D2+D3+D6+D7, Z = D1+D3+D5+D7', '16:4: W = D8…D15, X = D4–7 + D12–15, Y = D2,3,6,7,10,11,14,15, Z = odd inputs'],
  tb: [{ c: '8:3 encoder', h: ['Active input', 'X', 'Y', 'Z'], r: Array.from({ length: 8 }, (_, i) => ['D' + i, ...BIN(i, 3)]) }],
  dg: [{ c: '4:2 encoder: two OR gates.', s: () => SV(320, 150, T(18, 24, 'D0', 'end') + T(18, 54, 'D1', 'end') + T(18, 84, 'D2', 'end') + T(18, 114, 'D3', 'end') + L('24,20', '60,20') + T(70, 24, '(unused)', 'start', 'sm') + L('24,50', '120,50', '120,99', '164,99') + L('24,80', '100,80', '100,31', '164,31') + L('24,110', '140,110', '140,117', '164,117') + D(140, 110) + L('140,110', '140,49', '164,49') + G('OR', 160, 22) + G('OR', 160, 90) + L('202,40', '240,40') + T(246, 45, 'X = D2 + D3', 'start') + L('202,108', '240,108') + T(246, 113, 'Y = D1 + D3', 'start'), '4 to 2 encoder') }],
  sv: [{ q: 'Design an 8 × 3 encoder with logic gates. <span class="src">Lecture</span>', a: `Truth table above. Each output = OR of four inputs: <b>X = D4 + D5 + D6 + D7, Y = D2 + D3 + D6 + D7, Z = D1 + D3 + D5 + D7</b>. Three 4-input OR gates; D0 is not connected.` }, { q: 'A car sends hexadecimal data; design an encoder to give binary to a computer. <span class="src">Lecture</span>', a: `16:4 encoder: W = D8 + … + D15; X = D4 + D5 + D6 + D7 + D12 + D13 + D14 + D15; Y = D2 + D3 + D6 + D7 + D10 + D11 + D14 + D15; Z = D1 + D3 + … + D15 (odd).` }],
  mk: ['Connecting D0 to an OR gate (its code is all zeros).', 'Forgetting to state the two limitations.'],
  can: ['Write 4:2 and 8:3 encoder equations', 'State the limitations of an encoder']
});

add({
  id: 'prio', ch: 'c5', co: 'CO4', title: 'Priority encoder with valid bit',
  ex: `<p>A <b>priority encoder</b> gives the code of the <b>highest-priority</b> active input and ignores the rest. A <b>valid bit V</b> tells whether any input is active, so "no input" and "input 0" are no longer confused.</p>
<p>In the truth table, every input with <i>lower</i> priority than the active one is written as <b>X (don't care)</b>. That is why the table is short and the K-maps simplify nicely.</p>
<p>Teacher's convention: the highest-numbered input has priority (P3 > P2 > P1 > P0) giving Z2 = P2 + P3, Z1 = P3 + P1P2', V = P0 + P1 + P2 + P3. Always read the question — the PYQ reverses the priority!</p>`,
  defs: [['Priority encoder', 'Encoder that outputs the code of the highest-priority active input when several are active.'], ['Valid bit (V)', 'Output that is 1 when at least one input is active.']],
  f: ["P3 highest: Z2 = P2 + P3, Z1 = P3 + P1P2', V = P0 + P1 + P2 + P3", "S0 highest (PYQ): Y1 = S0'S1', Y0 = S0'S1 + S0'S2', V = S0 + S1 + S2 + S3"],
  tb: [{ c: '4:2 priority encoder, P3 highest priority (teacher)', h: ['P3', 'P2', 'P1', 'P0', 'Z2', 'Z1', 'V'], r: [[0, 0, 0, 0, 'X', 'X', 0], [0, 0, 0, 1, 0, 0, 1], [0, 0, 1, 'X', 0, 1, 1], [0, 1, 'X', 'X', 1, 0, 1], [1, 'X', 'X', 'X', 1, 1, 1]] }],
  dg: [{ c: 'PYQ Q12: Y0 K-map (S3 S2 rows, S1 S0 columns): groups S0\'S1 and S0\'S2\'.', s: () => KMAP(4, [2, 6, 14, 10, 8], [0], [[2, 6, 14, 10], [0, 2, 8, 10]], ['S3', 'S2', 'S1', 'S0']) }],
  sv: [
    { q: 'A system has four sensors S3, S2, S1, S0. Design a 4:2 priority encoder with priority S0 > S1 > S2 > S3 (S0 highest). <span class="src">PYQ 2025-26 Q12 (4 marks)</span>', a: `Output Y1Y0 = number of the highest-priority active sensor, V = valid.<br><table><tr><th>S3</th><th>S2</th><th>S1</th><th>S0</th><th>Y1</th><th>Y0</th><th>V</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>X</td><td>X</td><td>0</td></tr><tr><td>X</td><td>X</td><td>X</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>X</td><td>X</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>X</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td></tr></table>K-maps (0000 is don't care): <b>Y1 = S0'S1'</b>, <b>Y0 = S0'S1 + S0'S2'</b>, <b>V = S0 + S1 + S2 + S3</b>. Circuit: 2 NOT, 3 AND, 1 two-input OR, 1 four-input OR.` },
    { q: 'Design an 8:3 priority encoder with valid bit (P7 highest). <span class="src">Home assignment</span>', a: `Z4 = P4 + P5 + P6 + P7<br>Z2 = P2P4'P5' + P3P4'P5' + P6 + P7<br>Z1 = P1P2'P4'P6' + P3P4'P6' + P5P6' + P7<br>V = P0 + P1 + … + P7` }
  ],
  mk: ['Ignoring the stated priority order (the PYQ makes S0 the highest).', 'Writing 0 instead of X for lower-priority inputs in the table.', 'Forgetting the valid bit row 0000.'],
  can: ['Write the priority-encoder truth table with X entries', 'Derive equations with K-maps', 'Solve PYQ Q12']
});

add({
  id: 'decoder', ch: 'c5', co: 'CO4', title: 'Decoder, enable, cascading and function implementation',
  ex: `<p>A <b>decoder</b> has n inputs and up to 2ⁿ outputs. For every input combination <b>exactly one output is 1</b> — the one whose number equals the input. So each output is one <b>minterm</b>: a 3:8 decoder gives D0 = x'y'z' … D7 = xyz.</p>
<p><b>Any function with a decoder:</b> since the outputs are all the minterms, connect the outputs of the function's minterms to an <b>OR gate</b>. One decoder can serve many functions.</p>
<p><b>Enable input (E):</b> an ON/OFF switch. Active-high: works when E = 1. Active-low (Ē): works when E = 0. Enable lets us <b>cascade</b> decoders: the extra MSB input picks which decoder is on.</p>
<p><b>BCD-to-decimal decoder:</b> 4 inputs, 10 outputs. Treating 1010–1111 as don't cares simplifies the gates: f8 = wz', f9 = wz, f2 = x'yz' and so on.</p>`,
  defs: [['Decoder', 'Combinational circuit converting n-bit input into one active output out of 2ⁿ.'], ['Enable', 'Control input that activates or disables all outputs.'], ['Active-low', 'Signal that is "on" when 0 (shown with a bubble or bar).']],
  f: ["2:4: D0 = x'y', D1 = x'y, D2 = xy', D3 = xy", 'n:2ⁿ decoder output Dᵢ = mᵢ', 'F = Σm(…) → OR the matching decoder outputs', "BCD decoder: f0 = w'x'y'z', f1 = w'x'y'z, f2 = x'yz', f3 = x'yz, f4 = xy'z', f5 = xy'z, f6 = xyz', f7 = xyz, f8 = wz', f9 = wz"],
  tb: [{ c: '3:8 decoder', h: ['x y z', 'D0', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'], r: Array.from({ length: 8 }, (_, i) => [BIN(i, 3), ...Array.from({ length: 8 }, (_, j) => +(i == j))]) }, { c: '2:4 decoder outputs used as gates', h: ['Gate', 'OR these outputs'], r: [['AND', 'D3'], ['OR', 'D1, D2, D3'], ['NAND', 'D0, D1, D2'], ['NOR', 'D0'], ['XOR', 'D1, D2'], ['XNOR', 'D0, D3']] }],
  dg: [
    { c: '2:4 decoder from NOT and AND gates (x\', y\' come from inverters).', s: () => { const rx = { x: 60, xb: 85, y: 110, yb: 135 }, nm = { x: 'x', xb: "x'", y: 'y', yb: "y'" }; let s = ''; Object.keys(rx).forEach(k => s += L(`${rx[k]},22`, `${rx[k]},220`) + T(rx[k], 16, nm[k])); [['xb', 'yb', "D0 = x'y'"], ['xb', 'y', "D1 = x'y"], ['x', 'yb', "D2 = xy'"], ['x', 'y', 'D3 = xy']].forEach((g, i) => { const y = 28 + i * 50; s += D(rx[g[0]], y + 9) + L(`${rx[g[0]]},${y + 9}`, `190,${y + 9}`) + D(rx[g[1]], y + 27) + L(`${rx[g[1]]},${y + 27}`, `190,${y + 27}`) + G('AND', 190, y) + L(`230,${y + 18}`, `250,${y + 18}`) + T(256, y + 23, g[2], 'start'); }); return SV(360, 230, s, '2 to 4 decoder'); } },
    { c: 'PYQ Q5: 4:16 decoder from two 3:8 decoders. w enables the lower decoder directly and the upper one through a NOT gate (active-high enables).', s: () => SV(470, 340, R(160, 20, 110, 120, '3:8 decoder 1') + R(160, 170, 110, 120, '3:8 decoder 2') + L('40,60', '160,60') + L('40,80', '160,80') + L('40,100', '160,100') + T(34, 65, 'x', 'end') + T(34, 85, 'y', 'end') + T(34, 105, 'z', 'end') + D(120, 60) + D(135, 80) + D(150, 100) + L('120,60', '120,210', '160,210') + L('135,80', '135,230', '160,230') + L('150,100', '150,250', '160,250') + L('40,320', '215,320', '215,290') + T(34, 325, 'w', 'end') + D(90, 320) + L('90,320', '90,200') + '<path d="M76 200h28l-14 -28z"/><circle cx="90" cy="168" r="4"/>' + L('90,164', '90,150', '215,150', '215,140') + T(222, 154, 'E', 'start', 'sm') + T(222, 306, 'E', 'start', 'sm') + L('270,80', '330,80') + T(336, 85, 'D0 – D7 (w = 0)', 'start') + L('270,230', '330,230') + T(336, 235, 'D8 – D15 (w = 1)', 'start'), '4 to 16 decoder from two 3 to 8 decoders') }
  ],
  sv: [
    { q: 'Construct a 4:16 decoder using two 3:8 decoders and explain its working. <span class="src">PYQ 2025-26 Q5 (3 marks)</span>', a: `Inputs w x y z (w = MSB). x, y, z go to both decoders. w drives the enables: w → NOT → E of decoder 1 (outputs D0–D7); w → E of decoder 2 (outputs D8–D15).<br>w = 0: decoder 1 on, decoder 2 off → one of D0–D7 is 1. w = 1: decoder 2 on → one of D8–D15 is 1. Example wxyz = 1010 → decoder 2 input 010 → its output 2 = <b>D10</b>.` },
    { q: 'Implement f1 = Σ(0,4,6), f2 = Σ(0,5), f3 = Σ(1,2,3,7) with one 3:8 decoder.', a: `f1 = OR(D0, D4, D6); f2 = OR(D0, D5); f3 = OR(D1, D2, D3, D7). <b>One decoder + three OR gates</b>.` },
    { q: 'Implement a full adder using a 3:8 decoder. <span class="src">Lecture</span>', a: `S = Σ(1,2,4,7) → <b>S = D1 + D2 + D4 + D7</b>; Cout = Σ(3,5,6,7) → <b>C = D3 + D5 + D6 + D7</b>. Two 4-input OR gates.` },
    { q: 'Construct a 3:8 decoder using two 2:4 decoders.', a: `y, z to both 2:4 decoders. x → NOT → enable of the first (D0–D3); x → enable of the second (D4–D7).` },
    { q: 'Construct a 4:16 decoder using only 2:4 decoders.', a: `Five 2:4 decoders: one "selector" decoder takes w x and its four outputs enable four other 2:4 decoders, each fed by y z. <b>5 decoders</b>.` }
  ],
  mk: ['Using AND instead of OR to combine decoder outputs.', 'Sending the MSB to the data inputs instead of the enables when cascading.', 'Forgetting the inverter for the enable of the low-half decoder.'],
  can: ['Draw 2:4 and 3:8 decoders with tables', 'Implement functions with decoder + OR', 'Cascade decoders using enable (PYQ Q5)', 'Design the BCD-to-decimal decoder']
});

add({
  id: 'seqintro', ch: 'c6', co: 'CO5', title: 'Sequential circuits: basics, latch vs flip-flop',
  ex: `<p>A <b>sequential circuit</b> = combinational logic + <b>memory</b> (storage elements) with a <b>feedback</b> path. Its output depends on the present input <i>and</i> the stored <b>state</b>. Example: a counter remembers where it is.</p>
<p><b>Synchronous</b> sequential circuits change state only at clock edges (clocked circuits, storage = flip-flops). <b>Asynchronous</b> ones react whenever inputs change; they can be faster but may become unstable (races).</p>
<p>A <b>bistable</b> circuit (two cross-coupled inverters) has two stable states and stores one bit.</p>
<p><b>Latch</b> = level-sensitive: while enable is high, the output follows the input. <b>Flip-flop</b> = edge-sensitive: the output can change only at the rising (↑) or falling (↓) clock edge.</p>`,
  defs: [['Sequential circuit', 'Circuit whose outputs depend on present inputs and past history (state).'], ['State', 'The values stored in the memory elements at a given time.'], ['Clock', 'Periodic square wave that times a synchronous circuit.'], ['Latch', 'Level-triggered 1-bit storage element.'], ['Flip-flop', 'Edge-triggered 1-bit storage element.'], ['Bistable', 'Circuit with two stable states.']],
  f: [],
  tb: [
    { c: 'Combinational vs sequential', h: ['Combinational', 'Sequential'], r: [['Output depends only on present input', 'Depends on present input and past state'], ['No memory, no feedback', 'Has memory and feedback'], ['No clock needed', 'Usually clocked'], ['Adder, MUX, decoder, comparator', 'Latch, flip-flop, register, counter']] },
    { c: 'Synchronous vs asynchronous sequential circuits', h: ['Synchronous', 'Asynchronous'], r: [['State changes only at clock edges', 'State changes whenever inputs change'], ['Storage: clocked flip-flops', 'Storage: latches / time-delay elements'], ['Easy to design, stable', 'Faster but may be unstable (races)']] },
    { c: 'Latch vs flip-flop (PYQ Q7)', h: ['Latch', 'Flip-flop'], r: [['Level-triggered', 'Edge-triggered'], ['Output follows input while enable = 1 (transparent)', 'Output changes only at the clock edge'], ['No clock (uses enable)', 'Uses a clock'], ['Faster, fewer gates', 'Slightly more gates'], ['Used in asynchronous circuits', 'Used in synchronous circuits, registers, counters'], ['e.g. SR latch, D latch', 'e.g. SR, JK, D, T flip-flops']] }
  ],
  dg: [
    { c: 'Sequential circuit = combinational logic + memory with feedback.', s: () => SV(460, 170, R(130, 20, 150, 70, 'Combinational logic') + R(150, 110, 110, 44, 'Memory') + L('40,45', '130,45') + T(34, 50, 'Inputs', 'end') + L('280,45', '400,45') + T(406, 50, 'Outputs', 'start') + L('280,75', '320,75', '320,132', '260,132') + L('150,132', '100,132', '100,70', '130,70') + T(330, 110, 'next state', 'start', 'sm') + T(92, 110, 'present state', 'end', 'sm'), 'Sequential circuit block diagram') },
    { c: 'Latch vs flip-flop: the latch follows D while CLK = 1; the flip-flop samples D only on ↑.', s: () => { const clk = '00110011001100110011', d = '01000111100100011100'; let ql = '', qf = '', a = 0, b = 0; for (let i = 0; i < clk.length; i++) { if (clk[i] == '1') a = d[i]; if (i && clk[i] == '1' && clk[i - 1] == '0') b = d[i]; ql += a; qf += b; } return WAVE([{ n: 'CLK', v: clk }, { n: 'D', v: d }, { n: 'Q latch', v: ql, c: 'acc' }, { n: 'Q FF', v: qf, c: 'blu' }], 22, 'Latch vs flip-flop waveforms'); } }
  ],
  sv: [{ q: 'Differentiate between a latch and a flip-flop. <span class="src">PYQ 2025-26 Q7 (part)</span>', a: `Use the latch vs flip-flop table above (level vs edge triggering, transparency, clock, speed, use, examples) and draw the waveform comparison.` }],
  mk: ['Calling a gated latch a "flip-flop" in a difference question without mentioning edge vs level.', 'Saying sequential circuits never need combinational logic.'],
  can: ['Define sequential circuit and state', 'Compare combinational vs sequential and sync vs async', 'Compare latch vs flip-flop with waveform']
});

add({
  id: 'srlatch', ch: 'c6', co: 'CO5', title: 'SR latch (NOR, NAND), gated SR and D latch',
  ex: `<p>The <b>SR latch</b> is two cross-coupled gates. S (set) makes Q = 1, R (reset) makes Q = 0, and with no command it <b>remembers</b>.</p>
<p><b>NOR latch</b> (active-high inputs): remember that a <b>1 forces a NOR output to 0</b>. S R = 00 hold, 01 reset (Q = 0), 10 set (Q = 1), 11 <b>invalid</b> (Q = Q' = 0, and the final state is unpredictable when both return to 0).</p>
<p><b>NAND latch</b> (active-low inputs S̄, R̄): a <b>0 forces a NAND output to 1</b>. S̄ R̄ = 11 hold, 01 set, 10 reset, 00 invalid (Q = Q' = 1).</p>
<p><b>Gated (clocked) SR latch:</b> add an enable (En). En = 0 → hold; En = 1 → works like an SR latch.</p>
<p><b>D latch (transparent latch):</b> connect S = D and R = D' so S = R = 1 can never happen. When En = 1, Q = D; when En = 0, Q holds.</p>`,
  defs: [['SR latch', 'Basic memory cell with Set and Reset inputs.'], ['Invalid / forbidden state', 'S = R = 1 for NOR latch (00 for NAND) — outputs are not complements.'], ['D latch', 'Gated latch with a single data input; Q follows D while enabled.']],
  f: ["NOR latch: Q = (R + Q')', Q' = (S + Q)'", "Q(next) = S + R'Q (SR = 0)", 'D latch: Q(next) = D when En = 1'],
  tb: [{ c: 'NOR SR latch (active high)', h: ['S', 'R', 'Q', "Q'", 'Remark'], r: [[0, 0, 'Q', "Q'", 'Memory (no change)'], [0, 1, 0, 1, 'Reset'], [1, 0, 1, 0, 'Set'], [1, 1, 0, 0, 'Invalid']] }, { c: 'NAND SR latch (active low inputs)', h: ["S'", "R'", 'Q', "Q'", 'Remark'], r: [[0, 0, 1, 1, 'Invalid'], [0, 1, 1, 0, 'Set'], [1, 0, 0, 1, 'Reset'], [1, 1, 'Q', "Q'", 'Memory']] }, { c: 'Gated D latch', h: ['En', 'D', 'Q(next)', 'Remark'], r: [[0, 'X', 'Q', 'Memory'], [1, 0, 0, 'Reset'], [1, 1, 1, 'Set']] }],
  dg: [{ c: 'SR latch with two cross-coupled NOR gates.', s: () => SV(340, 180, T(34, 33, 'R', 'end') + T(34, 141, 'S', 'end') + L('40,29', '154,29') + L('40,137', '154,137') + G('NOR', 150, 20) + G('NOR', 150, 110) + L('200,38', '270,38') + T(276, 43, 'Q', 'start') + L('200,128', '270,128') + T(276, 133, "Q'", 'start') + D(225, 38) + L('225,38', '225,70', '130,92', '130,119', '154,119') + D(225, 128) + L('225,128', '225,96', '120,64', '120,47', '154,47'), 'SR latch with NOR gates') }],
  sv: [{ q: 'Describe the operation of the SR latch using NOR and NAND gates. <span class="src">Lecture question</span>', a: `Draw both circuits and their truth tables. NOR: a 1 on any input forces 0. S = 1 forces Q' = 0, then the upper gate sees 0, 0 and Q = 1 (set). R = 1 forces Q = 0 (reset). S = R = 0: each gate's output is held by the other (memory). S = R = 1: both outputs 0 → invalid. NAND version: same with inputs active-low.` }],
  mk: ['Swapping the meaning of NAND latch inputs (they are active low).', 'Saying the invalid state gives Q = 1, Q\' = 1 for the NOR latch (it gives 0, 0).'],
  can: ['Draw NOR and NAND SR latches', 'Write their truth tables', 'Explain D latch and why it removes the invalid state']
});

add({
  id: 'flipflops', ch: 'c6', co: 'CO5', title: 'Flip-flops (SR, JK, D, T), race-around, master–slave',
  ex: `<p>A <b>flip-flop</b> is a latch that changes only at a clock <b>edge</b>. A positive-edge FF reacts to 0 → 1 (↑), a negative-edge FF to 1 → 0 (↓, shown with a bubble on the clock input).</p>
<ul><li><b>SR FF:</b> like the SR latch but edge-triggered; S = R = 1 still invalid.</li>
<li><b>JK FF:</b> fixes SR's invalid state: J = K = 1 makes Q <b>toggle</b>. JK = 00 hold, 01 reset, 10 set, 11 toggle.</li>
<li><b>D FF:</b> Q(next) = D. Used in registers ("delay" / data FF).</li>
<li><b>T FF:</b> T = 0 hold, T = 1 toggle. Made by tying J = K = T. Used in counters.</li></ul>
<p><b>Race-around condition</b> (level-triggered JK with J = K = 1): while the clock stays high, Q keeps toggling again and again because the feedback is faster than the pulse width (t<sub>pw</sub> > t<sub>pd</sub>). The final state is unknown. <b>Cures:</b> (1) keep the pulse width smaller than the propagation delay, (2) use edge-triggered FFs, (3) use a <b>master–slave JK</b> flip-flop.</p>
<p><b>Master–slave JK:</b> two latches in series. The master is enabled when CLK = 1 and the slave (fed with inverted CLK) when CLK = 0. The output changes only once per clock pulse, on the falling edge.</p>
<p><b>Asynchronous inputs</b> PRESET (PRE) and CLEAR (CLR) set Q = 1 or Q = 0 immediately, ignoring the clock. Usually active-low.</p>`,
  defs: [['Edge triggering', 'State changes only on a clock transition.'], ['Race-around condition', 'Repeated toggling of a level-triggered JK FF with J = K = 1 while CLK is high.'], ['Master–slave FF', 'Two cascaded latches clocked in opposite phases so the output changes once per pulse.'], ['Preset / Clear', 'Asynchronous inputs that force Q = 1 / Q = 0 regardless of clock.'], ['Propagation delay', 'Time between the clock edge and the change at Q.']],
  f: ['Race-around occurs when t_pw (clock high time) > t_pd (FF delay)', 'Cure: t_pw < t_pd, edge triggering, or master–slave'],
  tb: [{ c: 'Positive-edge flip-flop truth tables (↑ = rising edge)', h: ['FF', 'Inputs', 'Q(next)', 'Remark'], r: [['SR', 'S R = 00 / 01 / 10 / 11', 'Q / 0 / 1 / ?', 'hold / reset / set / invalid'], ['JK', 'J K = 00 / 01 / 10 / 11', "Q / 0 / 1 / Q'", 'hold / reset / set / toggle'], ['D', 'D = 0 / 1', '0 / 1', 'reset / set'], ['T', 'T = 0 / 1', "Q / Q'", 'hold / toggle']] }],
  dg: [
    { c: 'Symbols: JK, D and T flip-flops (triangle = edge-triggered clock; bubble = negative edge).', s: () => SV(560, 130, FF(40, 10, ['J', 'K'], 'JK FF') + FF(230, 10, ['D'], 'D FF') + FF(420, 10, ['T'], 'T FF (neg edge)', { neg: true }), 'Flip-flop symbols') },
    { c: 'Master–slave JK flip-flop: master on CLK = 1, slave on CLK = 0; feedback from Q, Q\' to the master.', s: () => SV(520, 170, R(110, 30, 120, 80, 'Master (JK latch)') + R(300, 30, 120, 80, 'Slave (SR latch)') + L('60,50', '110,50') + L('60,90', '110,90') + T(54, 55, 'J', 'end') + T(54, 95, 'K', 'end') + L('230,50', '300,50') + L('230,90', '300,90') + L('420,50', '470,50') + T(476, 55, 'Q', 'start') + L('420,90', '470,90') + T(476, 95, "Q'", 'start') + L('40,140', '170,140', '170,110') + T(34, 145, 'CLK', 'end') + D(120, 140) + L('120,140', '120,155', '330,155') + `<path d="M330 155l-14 -8v16z"/><circle cx="334" cy="155" r="4"/>` + L('338,155', '360,155', '360,110') + L('445,50', '445,15', '90,15', '90,40', '110,40') + T(260, 12, 'feedback', 'middle', 'sm'), 'Master slave JK flip-flop') },
    { c: 'Race-around: with J = K = 1 a level-triggered JK keeps toggling while CLK is high.', s: () => WAVE([{ n: 'CLK', v: '0011111111000' }, { n: 'Q', v: '0001010101111', c: 'acc' }], 26, 'Race around waveform') }
  ],
  sv: [
    { q: 'What is the race-around condition? How can it be eliminated? <span class="src">PYQ 2025-26 Q2 (3 marks)</span>', a: `In a <b>level-triggered JK FF with J = K = 1</b>, the output toggles. If the clock stays HIGH longer than the FF's propagation delay (t<sub>pw</sub> > t<sub>pd</sub>), the new Q feeds back through the gates and toggles Q again — many times within one clock pulse. The final state after the pulse is unpredictable: this is the race-around condition.<br><b>Elimination:</b> (1) make t<sub>pw</sub> < t<sub>pd</sub> (very narrow pulse — hard in practice); (2) use an <b>edge-triggered</b> JK FF; (3) use a <b>master–slave JK FF</b> — master works when CLK = 1, slave when CLK = 0, so feedback from the slave cannot reach the master during the same clock level; output changes only once per pulse.` },
    { q: 'Sketch Q of a positive-edge JK FF for J = 1, K = 1 constant and 4 clock pulses, Q starting at 0.', a: `Toggle on each rising edge: <b>Q = 1, 0, 1, 0</b> → a square wave of half the clock frequency (divide-by-2).` }
  ],
  mk: ['Saying race-around happens in edge-triggered FFs.', 'Describing master–slave with both latches on the same clock phase.', 'Forgetting that PRE/CLR work without the clock.'],
  can: ['Draw SR, JK, D, T symbols and tables', 'Explain race-around and its 3 cures', 'Explain the master–slave JK FF', 'Explain preset and clear']
});

add({
  id: 'ffrep', ch: 'c6', co: 'CO6', title: 'Characteristic tables, equations and excitation tables',
  ex: `<p>A flip-flop can be described in four ways — learn all four for each FF:</p>
<ol><li><b>Characteristic (PS–NS) table:</b> inputs + present state Qₙ → next state Qₙ₊₁ (used for <i>analysis</i>).</li>
<li><b>Characteristic equation:</b> Qₙ₊₁ as a Boolean expression, from a K-map of the characteristic table.</li>
<li><b>Excitation table:</b> the reverse — given the transition Qₙ → Qₙ₊₁, what inputs are needed? (used for <i>design</i> of counters and state machines).</li>
<li><b>State diagram:</b> two circles (0 and 1) with arrows labelled by the inputs.</li></ol>
<p><b>Trick for excitation tables:</b> for each transition look in the characteristic table for every input combination that causes it, and put X where the value does not matter. Example JK 0 → 1: J K = 10 (set) or 11 (toggle) → J = 1, K = X.</p>`,
  defs: [['Characteristic equation', 'Boolean expression for Qₙ₊₁ in terms of the inputs and Qₙ.'], ['Excitation table', 'Table of the inputs required to produce each transition Qₙ → Qₙ₊₁.'], ['PS–NS table', 'Present state – next state table.']],
  f: ["SR: Qₙ₊₁ = S + R'Qₙ (with SR = 0)", "JK: Qₙ₊₁ = JQₙ' + K'Qₙ", 'D: Qₙ₊₁ = D', "T: Qₙ₊₁ = TQₙ' + T'Qₙ = T ⊕ Qₙ"],
  tb: [
    { c: 'Excitation tables of all four flip-flops (PYQ Q7)', h: ['Qₙ', 'Qₙ₊₁', 'S', 'R', 'J', 'K', 'D', 'T'], r: [[0, 0, 0, 'X', 0, 'X', 0, 0], [0, 1, 1, 0, 1, 'X', 1, 1], [1, 0, 0, 1, 'X', 1, 0, 1], [1, 1, 'X', 0, 'X', 0, 1, 0]] },
    { c: 'JK characteristic table', h: ['J', 'K', 'Qₙ', 'Qₙ₊₁'], r: [[0, 0, 0, 0], [0, 0, 1, 1], [0, 1, 0, 0], [0, 1, 1, 0], [1, 0, 0, 1], [1, 0, 1, 1], [1, 1, 0, 1], [1, 1, 1, 0]] },
    { c: 'SR characteristic table', h: ['S', 'R', 'Qₙ', 'Qₙ₊₁'], r: [[0, 0, 0, 0], [0, 0, 1, 1], [0, 1, 0, 0], [0, 1, 1, 0], [1, 0, 0, 1], [1, 0, 1, 1], [1, 1, 0, 'X'], [1, 1, 1, 'X']] }
  ],
  dg: [
    { c: 'JK state diagram.', s: () => SD(420, 170, [{ id: 0, x: 120, y: 90, t: '0' }, { id: 1, x: 300, y: 90, t: '1' }], [{ f: 0, t: 1, l: 'J=1, K=X', bend: -0.3 }, { f: 1, t: 0, l: 'J=X, K=1', bend: -0.3 }, { f: 0, t: 0, l: 'J=0, K=X' }, { f: 1, t: 1, l: 'J=X, K=0' }], 'JK state diagram') },
    { c: "JK characteristic K-map: Qₙ₊₁ = JQₙ' + K'Qₙ (rows J, columns K Qₙ).", s: () => KMAP(3, [1, 4, 5, 6], [], [[4, 6], [1, 5]], ['J', 'K', 'Q']) }
  ],
  sv: [
    { q: 'Write the excitation tables of SR, JK, T and D flip-flops. <span class="src">PYQ 2025-26 Q7 (5 marks, with latch vs FF)</span>', a: `See the combined excitation table above. Explain how one row is found, e.g. JK 1 → 0: needs reset (J K = 01) or toggle (11) → J = X, K = 1. Add the latch vs flip-flop table from the previous topic to complete the 5-mark answer.` },
    { q: 'Derive the characteristic equation of the SR flip-flop.', a: `Qₙ₊₁ = 1 for (S R Qₙ) = 001, 100, 101; X for 110, 111 → Σ(1,4,5) + d(6,7). K-map: S (4,5,6,7) and R'Qₙ (1,5) → <b>Qₙ₊₁ = S + R'Qₙ</b>.` },
    { q: 'Derive the characteristic equation of the T flip-flop.', a: `Qₙ₊₁ = 1 for TQₙ = 01, 10 → <b>Qₙ₊₁ = TQₙ' + T'Qₙ = T ⊕ Qₙ</b>.` }
  ],
  mk: ['Mixing up characteristic table (input → next state) and excitation table (transition → input).', 'Writing 0 instead of X in JK/SR excitation tables.', 'Writing T\'s 1 → 1 entry as 1 (staying needs T = 0).'],
  can: ['Write characteristic tables and equations for SR, JK, D, T', 'Write all four excitation tables from memory', 'Draw FF state diagrams']
});

add({
  id: 'ffconv', ch: 'c6', co: 'CO5', title: 'Flip-flop conversion and applications',
  ex: `<p>To make flip-flop "B" out of an available flip-flop "A" (e.g. D from JK), add a small combinational circuit in front of A.</p>
<p><b>Steps:</b> (1) write the characteristic table of the <i>wanted</i> FF (its inputs + Qₙ → Qₙ₊₁); (2) beside each row write the inputs the <i>available</i> FF needs for that transition (its excitation table); (3) K-map each input of the available FF; (4) draw the circuit.</p>
<p><b>Applications of flip-flops:</b> counting, frequency division, parallel and serial data storage, data transfer, serial-to-parallel and parallel-to-serial conversion.</p>`,
  defs: [['Flip-flop conversion', 'Building one type of FF from another by adding combinational logic at its inputs.']],
  f: ["D from JK: J = D, K = D'", 'T from JK: J = K = T', "JK from D: D = JQ' + K'Q", "JK from SR: S = JQ', R = KQ", "D from SR: S = D, R = D'", 'T from D: D = T ⊕ Q', "D from T: T = D ⊕ Q"],
  tb: [{ c: 'Conversion table: JK flip-flop from SR flip-flop', h: ['J', 'K', 'Qₙ', 'Qₙ₊₁', 'S', 'R'], r: [[0, 0, 0, 0, 0, 'X'], [0, 0, 1, 1, 'X', 0], [0, 1, 0, 0, 0, 'X'], [0, 1, 1, 0, 0, 1], [1, 0, 0, 1, 1, 0], [1, 0, 1, 1, 'X', 0], [1, 1, 0, 1, 1, 0], [1, 1, 1, 0, 0, 1]] }],
  dg: [{ c: 'D flip-flop made from a JK flip-flop (J = D, K = D\').', s: () => SV(360, 130, T(24, 35, 'D', 'end') + L('30,30', '204,30') + D(60, 30) + L('60,30', '60,70', '90,70') + G('NOT', 90, 52) + L('128,70', '204,70') + FF(220, 10, ['J', 'K'], 'JK FF') + L('150,50', '204,50') + T(144, 55, 'CLK', 'end'), 'D flip-flop from JK') }],
  sv: [
    { q: 'Realise a D flip-flop using a JK flip-flop. <span class="src">Lecture / Assignment III</span>', a: `Table D Qₙ → Qₙ₊₁ → J K: 0 0 → 0 → 0X; 0 1 → 0 → X1; 1 0 → 1 → 1X; 1 1 → 1 → X0. K-maps: <b>J = D, K = D'</b>.` },
    { q: 'Realise a JK flip-flop using a D flip-flop.', a: `D must equal the JK next state: D = Qₙ₊₁ = Σ(1,4,5,6) of (J K Qₙ) → <b>D = JQ' + K'Q</b>.` },
    { q: 'Convert SR flip-flop into JK flip-flop. <span class="src">Assignment III</span>', a: `Use the conversion table above. K-map for S: 1s at JKQ = 100, 110; X at 001, 101 → <b>S = JQ'</b>. For R: 1s at 011, 111; X at 000, 010 → <b>R = KQ</b>.` },
    { q: 'Realise a T flip-flop using a JK flip-flop.', a: `T = 0 → hold → J = K = 0; T = 1 → toggle → J = K = 1. <b>J = K = T</b>.` }
  ],
  mk: ['Using the characteristic table of the available FF instead of its excitation table.', 'Forgetting the feedback from Q in JK-from-D and JK-from-SR answers.'],
  can: ['Follow the 4-step conversion procedure', 'Convert JK↔D, JK↔T, SR↔JK, SR→D']
});

add({
  id: 'analysis', ch: 'c7', co: 'CO6', title: 'Analysis of clocked sequential circuits',
  ex: `<p><b>Analysis</b> means: given a circuit, find what it does. We describe it by its <b>state equations</b>, <b>state table</b> and <b>state diagram</b>.</p>
<ol><li>Write the flip-flop <b>input equations</b> (e.g. D_A = Ax + Bx) and the <b>output equation</b> from the gates.</li>
<li>Get the <b>next-state equations</b> by putting the input equations into the FF characteristic equation (D: Q⁺ = D; JK: Q⁺ = JQ' + K'Q; T: Q⁺ = T ⊕ Q).</li>
<li>Fill the <b>state table</b>: for every present state and input, compute next state and output.</li>
<li>Draw the <b>state diagram</b>: a circle per state, an arrow per transition labelled <b>input/output</b> (Mealy) or with the output written inside the circle (Moore).</li></ol>`,
  defs: [['State equation', 'Expression for a flip-flop\'s next state in terms of present state and inputs.'], ['State table', 'Table of present state, input, next state and output.'], ['State diagram', 'Graph of states (circles) and transitions (arrows).']],
  f: ["A(t+1) = f(A, B, x) etc.", 'n flip-flops → up to 2ⁿ states'],
  tb: [{ c: 'State table of the example: A⁺ = Ax + Bx, B⁺ = A\'x, y = (A + B)x\'', h: ['A', 'B', 'x', 'A⁺', 'B⁺', 'y'], r: [[0, 0, 0, 0, 0, 0], [0, 0, 1, 0, 1, 0], [0, 1, 0, 0, 0, 1], [0, 1, 1, 1, 1, 0], [1, 0, 0, 0, 0, 1], [1, 0, 1, 1, 0, 0], [1, 1, 0, 0, 0, 1], [1, 1, 1, 1, 0, 0]] }],
  dg: [{ c: 'State diagram of the example (labels are x/y).', s: () => SD(460, 300, [{ id: 0, x: 90, y: 90, t: '00' }, { id: 1, x: 330, y: 90, t: '01' }, { id: 3, x: 330, y: 230, t: '11' }, { id: 2, x: 90, y: 230, t: '10' }], [{ f: 0, t: 0, l: '0/0' }, { f: 0, t: 1, l: '1/0', bend: -0.12 }, { f: 1, t: 0, l: '0/1', bend: -0.12 }, { f: 1, t: 3, l: '1/0', bend: 0.12 }, { f: 3, t: 0, l: '0/1', bend: 0.05 }, { f: 3, t: 2, l: '1/0', bend: 0.12 }, { f: 2, t: 0, l: '0/1', bend: 0.18 }, { f: 2, t: 2, l: '1/0', dir: 1 }], 'State diagram of example circuit') }],
  sv: [{ q: 'A circuit has D flip-flops A, B with D_A = Ax + Bx, D_B = A\'x and output y = (A + B)x\'. Find the state table and diagram.', a: `Since D FFs: A⁺ = Ax + Bx, B⁺ = A'x. Evaluate for all 8 combinations → table above. Example row A B x = 0 1 1: A⁺ = 0 + 1 = 1, B⁺ = 1·1 = 1, y = 1·0 = 0. Draw the four states 00, 01, 10, 11 with x/y labels.` }],
  mk: ['Using the output equation for next-state columns.', 'Labelling Mealy arrows with only the input.'],
  can: ['Write state equations from a circuit', 'Build the state table', 'Draw the state diagram']
});

add({
  id: 'fsm', ch: 'c7', co: 'CO6', title: 'Mealy and Moore machines, sequence detector design',
  ex: `<p>A <b>finite state machine (FSM)</b> moves through a limited set of states. Two models:</p>
<ul><li><b>Moore:</b> output depends <b>only on the present state</b>. Output is written inside the state circle. Output is synchronised with the clock and glitch-free, but usually needs more states.</li>
<li><b>Mealy:</b> output depends on the <b>present state and the present input</b>. Output is written on the arrow as input/output. Fewer states, output comes one clock earlier, but input glitches reach the output.</li></ul>
<p><b>Design steps (sequence detector):</b> (1) define states (a = nothing detected, b = first bit seen, …); (2) draw the state diagram; (3) state table; (4) assign binary codes to states; (5) choose FF and write the excitation table; (6) K-maps for FF inputs and output; (7) draw the circuit.</p>
<p>For a detector of "110": Moore needs 4 states (the 4th state means "110 seen", output 1). Mealy needs only 3 states — the output is 1 on the arrow from "11" with input 0.</p>`,
  defs: [['Finite state machine', 'Sequential circuit with a finite number of states.'], ['Moore machine', 'Output is a function of present state only.'], ['Mealy machine', 'Output is a function of present state and input.'], ['Sequence detector', 'FSM that outputs 1 when a given bit pattern appears in the input stream.']],
  f: ['Moore: Z = f(state)', 'Mealy: Z = f(state, input)'],
  tb: [
    { c: 'Mealy vs Moore', h: ['Point', 'Moore', 'Mealy'], r: [['Output depends on', 'Present state only', 'Present state + input'], ['Number of states', 'More', 'Fewer'], ['Output timing', 'Changes only with state (synchronous)', 'Can change when input changes'], ['Glitches', 'No input glitches on output', 'Input glitches reach output'], ['Response', 'One clock later', 'One clock earlier'], ['Diagram', 'Output inside circle', 'input/output on arrows']] },
    { c: "Moore '110' detector with JK FFs: a = 00, b = 01, c = 10, d = 11 (Q2Q1)", h: ['Q2 Q1', 'x', 'Q2⁺ Q1⁺', 'Y', 'J2 K2', 'J1 K1'], r: [['00', 0, '00', 0, '0X', '0X'], ['00', 1, '01', 0, '0X', '1X'], ['01', 0, '00', 0, '0X', 'X1'], ['01', 1, '10', 0, '1X', 'X1'], ['10', 0, '11', 0, 'X0', '1X'], ['10', 1, '10', 0, 'X0', '0X'], ['11', 0, '00', 1, 'X1', 'X1'], ['11', 1, '01', 1, 'X1', 'X0']] }
  ],
  dg: [
    { c: "Moore '110' detector state diagram (output inside the circle).", s: () => SD(560, 240, [{ id: 'a', x: 70, y: 130, t: 'a', s: '0' }, { id: 'b', x: 210, y: 130, t: 'b', s: '0' }, { id: 'c', x: 350, y: 130, t: 'c', s: '0' }, { id: 'd', x: 490, y: 130, t: 'd', s: '1' }], [{ f: 'a', t: 'a', l: '0', dir: 1 }, { f: 'a', t: 'b', l: '1', bend: 0.12 }, { f: 'b', t: 'a', l: '0', bend: 0.12 }, { f: 'b', t: 'c', l: '1', bend: 0 }, { f: 'c', t: 'c', l: '1' }, { f: 'c', t: 'd', l: '0', bend: 0 }, { f: 'd', t: 'a', l: '0', bend: 0.42 }, { f: 'd', t: 'b', l: '1', bend: -0.3 }], 'Moore 110 detector') },
    { c: "Mealy '110' detector (labels input/output).", s: () => SD(460, 200, [{ id: 'a', x: 80, y: 110, t: 'a' }, { id: 'b', x: 230, y: 110, t: 'b' }, { id: 'c', x: 380, y: 110, t: 'c' }], [{ f: 'a', t: 'a', l: '0/0', dir: 1 }, { f: 'a', t: 'b', l: '1/0', bend: 0.1 }, { f: 'b', t: 'a', l: '0/0', bend: 0.1 }, { f: 'b', t: 'c', l: '1/0', bend: 0.1 }, { f: 'c', t: 'c', l: '1/0' }, { f: 'c', t: 'a', l: '0/1', bend: -0.3 }], 'Mealy 110 detector') },
    { c: 'Block diagrams: Mealy output logic also takes the inputs directly.', s: () => SV(600, 150, T(140, 16, 'Moore', 'middle', 'b') + R(20, 30, 90, 50, 'Next-state') + R(130, 30, 70, 50, 'FFs') + R(220, 30, 70, 50, 'Output') + L('110,55', '130,55') + L('200,55', '220,55') + L('0,55', '20,55') + L('290,55', '300,55') + L('165,80', '165,110', '65,110', '65,80') + T(450, 16, 'Mealy', 'middle', 'b') + R(320, 30, 90, 50, 'Next-state') + R(430, 30, 70, 50, 'FFs') + R(520, 30, 70, 50, 'Output') + L('410,55', '430,55') + L('500,55', '520,55') + L('300,55', '320,55') + L('465,80', '465,110', '365,110', '365,80') + L('310,55', '310,130', '555,130', '555,80') + D(310, 55) + T(430, 146, 'input goes straight to output logic', 'middle', 'sm acc'), 'Moore and Mealy block diagrams') }
  ],
  sv: [
    { q: "Design a Moore sequence detector for '110' using JK flip-flops.", a: `States a (nothing), b (1), c (11), d (110, Y = 1). Assign a = 00, b = 01, c = 10, d = 11. Excitation table above. K-maps (Q2 Q1 x):<br><b>J2 = Q1x, K2 = Q1, J1 = Q2'x + Q2x' = Q2 ⊕ x, K1 = Q2' + x', Y = Q2Q1</b>.` },
    { q: "Design a Mealy '110' detector with JK flip-flops.", a: `States a = 00, b = 01, c = 10 (11 unused → don't care). From the diagram: <b>J1 = Q2'x, K1 = 1, J2 = Q1x, K2 = x', Y = Q2x'</b>.` },
    { q: 'Compare Mealy and Moore machines.', a: `Use the comparison table: output dependence, number of states, timing, glitches, diagram notation.` }
  ],
  mk: ['Writing the Moore output on arrows.', 'Forgetting overlap: after "110", input 1 should go to state b (one 1 already seen).', 'Not listing unused states as don\'t cares in the K-maps.'],
  can: ['Compare Mealy vs Moore', 'Draw state diagrams for a sequence detector', 'Complete a JK-based FSM design']
});

add({
  id: 'shiftreg', ch: 'c8', co: 'CO5', title: 'Shift registers: SISO, SIPO, PISO, PIPO',
  ex: `<p>A <b>register</b> is a group of flip-flops; an n-bit register stores n bits. A <b>shift register</b> also moves the bits one place on every clock pulse. We use D flip-flops with a common clock.</p>
<ul><li><b>SISO</b> (serial in, serial out): Q of each FF goes to D of the next. Data enters at the first FF and leaves at the last one bit per clock. Used as a delay line.</li>
<li><b>SIPO</b> (serial in, parallel out): same chain, but every Q is brought out. After n clocks all n bits can be read at once — serial-to-parallel conversion.</li>
<li><b>PISO</b> (parallel in, serial out): a SHIFT/LOAD' line. LOAD (= 0): all bits enter at once through AND–OR gates. SHIFT (= 1): bits move one place per clock to the serial output — parallel-to-serial conversion.</li>
<li><b>PIPO</b> (parallel in, parallel out): each FF has its own input and output; one clock loads all bits. Used as a buffer/storage register.</li></ul>`,
  defs: [['Register', 'Group of flip-flops storing a binary word.'], ['Shift register', 'Register whose contents move by one position per clock.'], ['Serial loading', 'Entering one bit per clock pulse.'], ['Parallel loading', 'Entering all bits in one clock pulse.']],
  f: ['n-bit register = n flip-flops'],
  tb: [{ c: 'Clock pulses needed for n bits (learn this table)', h: ['Type', 'To load', 'To read out', 'Total'], r: [['SISO', 'n', 'n − 1', '2n − 1'], ['SIPO', 'n', '0', 'n'], ['PISO', '1', 'n − 1', 'n'], ['PIPO', '1', '0', '1']] }, { c: 'SISO loading 1011 (LSB first) into a 4-bit register', h: ['Clock', 'Q0', 'Q1', 'Q2', 'Q3'], r: [['0', 0, 0, 0, 0], ['1', 1, 0, 0, 0], ['2', 1, 1, 0, 0], ['3', 0, 1, 1, 0], ['4', 1, 0, 1, 1]] }],
  dg: [
    { c: '4-bit SISO / SIPO shift register with D flip-flops (taps on top are the parallel outputs of SIPO).', s: () => { let s = T(14, 85, 'Serial in', 'start', 'sm') + L('14,90', '44,90'); for (let i = 0; i < 4; i++) { const x = 60 + i * 140; s += FF(x, 70, ['D'], 'FF' + i, { noQb: true }); s += L(`${x - 26},210`, `${x - 26},110`, `${x - 16},110`); if (i < 3) s += L(`${x + 86},90`, `${x + 124},90`); s += D(x + 100, 90) + L(`${x + 100},90`, `${x + 100},30`) + T(x + 100, 22, 'Q' + i); } s += L('606,90', '620,90') + T(616, 110, 'Serial out', 'end', 'sm') + L('14,210', '510,210') + T(14, 228, 'CLK', 'start', 'sm'); return SV(630, 240, s, 'Shift register SISO SIPO'); } },
    { c: '4-bit PIPO register: each FF loads its own input on the same clock edge.', s: () => { let s = ''; for (let i = 0; i < 4; i++) { const x = 60 + i * 140; s += FF(x, 50, ['D'], 'FF' + i, { noQb: true }) + L(`${x - 16},70`, `${x - 30},70`, `${x - 30},20`) + T(x - 30, 14, 'I' + i) + L(`${x + 86},70`, `${x + 100},70`, `${x + 100},175`) + T(x + 100, 190, 'Q' + i) + L(`${x - 26},160`, `${x - 26},90`, `${x - 16},90`); } s += L('20,160', '520,160') + T(20, 178, 'CLK', 'start', 'sm'); return SV(630, 200, s, 'PIPO register'); } }
  ],
  sv: [{ q: 'Explain SISO, SIPO, PIPO and PISO shift registers with D flip-flops, labelled inputs/outputs and data flow. <span class="src">PYQ 2025-26 Q9 (5 marks)</span>', a: `Draw the 4-FF chain for SISO/SIPO and the PIPO diagram above; for PISO draw the same chain with an AND–OR (2:1 MUX) block before each D, selected by SHIFT/LOAD'.<br>Explain flow: SISO — bit enters D0, shifts right each clock, leaves Q3 after 4 clocks (load 4 + read 3). SIPO — after 4 clocks all Q0–Q3 hold the word (read in 0 extra clocks). PISO — LOAD puts I0–I3 into FFs in one clock, then SHIFT moves them out of Q3 one by one (3 more clocks). PIPO — one clock loads I0–I3 and they appear on Q0–Q3 at once. Finish with the clock-count table.` }, { q: 'Load 1011 into a 4-bit SISO register. Show the contents after each clock.', a: `See the SISO loading table above (LSB enters first).` }],
  mk: ['Mixing the clock counts in the summary table (teacher\'s summary slide had rows swapped — use n / n−1 / 0 as above).', 'Drawing separate clocks for each FF — all share one clock.'],
  can: ['Draw all 4 register types', 'Explain data flow with a table', 'State load/read clock counts']
});

add({
  id: 'usr', ch: 'c8', co: 'CO5', title: 'Universal shift register',
  ex: `<p>A <b>unidirectional</b> register shifts one way; a <b>bidirectional</b> register shifts left and right. A <b>universal shift register</b> can do everything: hold, shift right, shift left and parallel load — with serial or parallel input and output.</p>
<p>It is built from <b>4 D flip-flops and 4 four-to-one multiplexers</b>. The MUX in front of each FF picks what goes into D, using common select lines S1 S0:</p>
<ul><li>S1 S0 = 00: <b>hold</b> — each FF gets its own Q back.</li><li>01: <b>shift right</b> — FF gets the bit from its left neighbour (serial-right input into the first FF).</li><li>10: <b>shift left</b> — FF gets the bit from its right neighbour (serial-left input into the last FF).</li><li>11: <b>parallel load</b> — FF gets Iᵢ.</li></ul>
<p>It also has a clear input and n parallel outputs. IC example: 74194.</p>`,
  defs: [['Bidirectional shift register', 'Register that can shift left or right.'], ['Universal shift register', 'Register with hold, shift-left, shift-right and parallel load capability.']],
  f: ['Mode select S1S0: 00 hold, 01 shift right, 10 shift left, 11 parallel load'],
  tb: [{ c: 'Mode control', h: ['S1', 'S0', 'Operation'], r: [[0, 0, 'No change (hold)'], [0, 1, 'Shift right'], [1, 0, 'Shift left'], [1, 1, 'Parallel load']] }],
  dg: [{ c: 'One stage i of the universal shift register: 4:1 MUX feeding a D flip-flop (repeat for 4 stages).', s: () => SV(520, 190, R(150, 20, 90, 130, '4:1 MUX') + L('60,40', '150,40') + T(54, 45, 'Qᵢ (hold) 0', 'end', 'sm') + L('60,70', '150,70') + T(54, 75, 'Qᵢ₋₁ (right) 1', 'end', 'sm') + L('60,100', '150,100') + T(54, 105, 'Qᵢ₊₁ (left) 2', 'end', 'sm') + L('60,130', '150,130') + T(54, 135, 'Iᵢ (load) 3', 'end', 'sm') + L('180,150', '180,175') + L('210,150', '210,175') + T(195, 188, 'S1 S0', 'middle', 'sm') + L('240,85', '314,85') + FF(330, 65, ['D'], 'FFᵢ', { noQb: true }) + L('416,85', '470,85') + T(476, 90, 'Qᵢ', 'start'), 'Universal shift register stage') }],
  sv: [{ q: 'Describe the 4-bit universal shift register with a proper illustration. <span class="src">Lecture question</span>', a: `Draw 4 MUX + 4 D FF (one stage shown above, repeated). Explain the 7 capabilities (clear, clock, shift right with serial input, shift left with serial input, parallel load, parallel outputs, hold) and the mode table.` }],
  mk: ['Mixing the MUX input order — say which input number gives which operation.'],
  can: ['List capabilities of a universal shift register', 'Draw the MUX + D FF structure', 'Write the mode table']
});

add({
  id: 'async', ch: 'c8', co: 'CO5', title: 'Asynchronous (ripple) counters and MOD-N counters',
  ex: `<p>In an <b>asynchronous (ripple) counter</b> only the first flip-flop gets the external clock; each next FF is clocked by the output of the previous one. The change "ripples" through, so FFs do not switch together. Use JK (J = K = 1) or T (T = 1) flip-flops so each FF <b>toggles</b>.</p>
<p><b>Up or down?</b> (teacher's rule)</p>
<ul><li>Negative-edge FFs: connect <b>Q</b> → next clock = <b>up</b>; connect <b>Q'</b> = <b>down</b>.</li><li>Positive-edge FFs: connect <b>Q'</b> = <b>up</b>; <b>Q</b> = <b>down</b>.</li></ul>
<p><b>MOD-N counter</b> (N states, 0 to N − 1): (1) number of FFs n = smallest with 2ⁿ ≥ N; (2) build an n-bit up counter; (3) detect the count N with a NAND gate fed by the Q outputs that are 1 in N's binary code; (4) connect the NAND output to the active-low CLEAR of all FFs, so the counter resets to 0 as soon as it reaches N (state N appears only for a moment).</p>
<p>Each FF divides the frequency by 2, a MOD-N counter divides by N. Drawbacks: delays add up (n·t<sub>pd</sub>) and decoding glitches; advantages: very simple, low power.</p>`,
  defs: [['Ripple counter', 'Counter in which each FF is clocked by the previous FF\'s output.'], ['MOD-N counter', 'Counter with N distinct states; divides the clock frequency by N.'], ['Modulus', 'Number of states in the count sequence.']],
  f: ['Number of FFs: 2ⁿ ≥ N', 'Max count (n FFs) = 2ⁿ − 1', 'f_out = f_clk / N', 'Total delay = n × t_pd → f_max = 1 / (n·t_pd)'],
  tb: [{ c: 'MOD-5 (PYQ Q6) count sequence', h: ['Clock', 'Q2', 'Q1', 'Q0', 'Count'], r: [['0', 0, 0, 0, 0], ['1', 0, 0, 1, 1], ['2', 0, 1, 0, 2], ['3', 0, 1, 1, 3], ['4', 1, 0, 0, 4], ['5', '1 → 0', '0', '1 → 0', '5 → reset to 0']] }, { c: 'Reset gate for common MOD counters (NAND inputs → CLR\')', h: ['Counter', 'FFs', 'Reset at', 'NAND inputs'], r: [['MOD-5', 3, '101', 'Q2, Q0'], ['MOD-6', 3, '110', 'Q2, Q1'], ['MOD-10 (decade)', 4, '1010', 'Q3, Q1'], ['MOD-12', 4, '1100', 'Q3, Q2']] }],
  dg: [
    { c: 'PYQ Q6: MOD-5 asynchronous up counter with negative-edge JK FFs (J = K = 1); NAND(Q2, Q0) drives the active-low CLR of every FF at count 101.', s: () => { let s = ''; for (let i = 0; i < 3; i++) { const x = 70 + i * 170; s += FF(x, 40, ['J', 'K'], 'FF' + i, { neg: true, clr: true }) + L(`${x - 16},60`, `${x - 30},60`) + L(`${x - 16},100`, `${x - 30},100`) + T(x - 34, 64, '1', 'end', 'sm') + T(x - 34, 104, '1', 'end', 'sm') + D(x + 100, 60) + L(`${x + 86},60`, `${x + 100},60`, `${x + 100},20`) + T(x + 100, 14, 'Q' + i) + L(`${x + 35},132`, `${x + 35},190`); if (i < 2) s += L(`${x + 100},60`, `${x + 120},60`, `${x + 120},80`, `${x + 154},80`); } s += L('20,80', '54,80') + T(20, 74, 'CLK', 'start', 'sm') + L('90,190', '445,190') + L('510,60', '530,60', '530,219', '564,219') + L('170,20', '170,8', '545,8', '545,237', '564,237') + G('NAND', 564, 210) + L('612,228', '625,228', '625,280', '90,280', '90,190') + T(360, 274, "CLR' line", 'middle', 'sm acc'); return SV(660, 295, s, 'MOD 5 ripple counter'); } },
    { c: 'MOD-5 timing: Q0, Q1, Q2 (count 0-4, glitch to 5 resets to 0).', s: () => { let c = '', q0 = '', q1 = '', q2 = ''; for (let k = 0; k < 10; k++) { const n = k % 5; c += '10'; q0 += (n & 1) + '' + (n & 1); q1 += (n >> 1 & 1) + '' + (n >> 1 & 1); q2 += (n >> 2 & 1) + '' + (n >> 2 & 1); } return WAVE([{ n: 'CLK', v: c }, { n: 'Q0', v: q0 }, { n: 'Q1', v: q1 }, { n: 'Q2', v: q2, c: 'acc' }], 22, 'MOD 5 waveforms'); } }
  ],
  sv: [
    { q: 'A traffic-light controller needs a MOD-5 asynchronous counter using JK flip-flops. Show the sequence 0–4 and how it resets to 0. <span class="src">PYQ 2025-26 Q6 (3 marks)</span>', a: `2³ = 8 ≥ 5 → <b>3 JK FFs</b>, J = K = 1 (toggle), negative-edge: CLK → FF0, Q0 → clock FF1, Q1 → clock FF2 (up counter).<br>Sequence 000 → 001 → 010 → 011 → 100. On the 5th pulse the counter tries to go to <b>101</b>: Q2 = Q0 = 1 → NAND output goes 0 → active-low CLR resets all FFs to <b>000</b> immediately. So 101 exists only for a few ns and the counter has 5 stable states (MOD-5, ÷5).` },
    { q: 'Design a MOD-6 asynchronous up counter with negative-edge T flip-flops. <span class="src">Lecture</span>', a: `3 T FFs (T = 1). Reset at 6 = 110 → <b>NAND(Q2, Q1) → CLR'</b> of all FFs. Sequence 0–5.` },
    { q: 'Design a MOD-10 asynchronous up counter. <span class="src">Assignment III</span>', a: `4 FFs. Reset at 1010 → <b>NAND(Q3, Q1)</b> → CLR'. Counts 0000–1001.` },
    { q: 'Design a 3-bit asynchronous down counter with positive-edge JK FFs.', a: `J = K = 1. Positive edge + down → connect <b>Q</b> of each FF to the clock of the next. Sequence 7, 6, 5 … 0, 7.` },
    { q: 'Design a MOD-11 asynchronous down counter. <span class="src">Assignment III</span>', a: `4 FFs, count 10 → 0 (1010 … 0000). When the counter goes from 0000 to 1111, detect 1111 and use PRESET/CLEAR to force 1010 (preset Q3, Q1; clear Q2, Q0). State 1111 appears only momentarily.` }
  ],
  mk: ['Connecting the NAND to the J/K inputs instead of the asynchronous CLEAR.', 'Resetting at N − 1 instead of N (MOD-5 resets at 5, not 4).', 'Using the wrong output (Q vs Q\') for up/down with the given edge type.'],
  can: ['Draw 3-bit ripple up/down counters', 'Design any MOD-N ripple counter with reset gate', 'Draw the timing diagram', 'Solve PYQ Q6']
});

add({
  id: 'sync', ch: 'c8', co: 'CO5', title: 'Synchronous counter design (up, down, decade, custom)',
  ex: `<p>In a <b>synchronous counter</b> <b>all flip-flops get the same clock</b> and change together, so there is no ripple delay. The logic in front of each FF decides whether it changes.</p>
<p><b>Design steps</b> (5 marks are often given just for these):</p>
<ol><li>Number of FFs: 2ⁿ ≥ number of states.</li><li>State diagram (the count sequence).</li><li>Pick the FF type and write its excitation table.</li><li>Make the counter's excitation table: present state → next state → FF inputs. Unused states are don't cares.</li><li>K-map each FF input, then draw the circuit.</li></ol>
<p>Quick results to remember: 3-bit up counter with JK — J0 = K0 = 1, J1 = K1 = Q0, J2 = K2 = Q1Q0. With T FFs the same: T0 = 1, T1 = Q0, T2 = Q1Q0 (a FF toggles when all lower bits are 1). For a down counter use Q' instead of Q.</p>`,
  defs: [['Synchronous counter', 'Counter in which all FFs are clocked simultaneously by the same clock.'], ['Decade counter', 'MOD-10 counter counting 0 to 9 (BCD counter).']],
  f: ['Up (JK/T): T0 = 1, T1 = Q0, T2 = Q1Q0, T3 = Q2Q1Q0', "Down: T1 = Q0', T2 = Q1'Q0'", "Decade (JK): J0 = K0 = 1, J1 = Q3'Q0, K1 = Q0, J2 = K2 = Q1Q0, J3 = Q2Q1Q0, K3 = Q0"],
  tb: [
    { c: 'PYQ Q8: decade (MOD-10) synchronous counter with JK FFs — excitation table', h: ['Count', 'Q3Q2Q1Q0', 'Next', 'J3K3', 'J2K2', 'J1K1', 'J0K0'], r: [[0, '0000', '0001', '0X', '0X', '0X', '1X'], [1, '0001', '0010', '0X', '0X', '1X', 'X1'], [2, '0010', '0011', '0X', '0X', 'X0', '1X'], [3, '0011', '0100', '0X', '1X', 'X1', 'X1'], [4, '0100', '0101', '0X', 'X0', '0X', '1X'], [5, '0101', '0110', '0X', 'X0', '1X', 'X1'], [6, '0110', '0111', '0X', 'X0', 'X0', '1X'], [7, '0111', '1000', '1X', 'X1', 'X1', 'X1'], [8, '1000', '1001', 'X0', '0X', '0X', '1X'], [9, '1001', '0000', 'X1', '0X', '0X', 'X1']] },
    { c: '3-bit synchronous up counter with JK FFs', h: ['Q2Q1Q0', 'Next', 'J2K2', 'J1K1', 'J0K0'], r: [['000', '001', '0X', '0X', '1X'], ['001', '010', '0X', '1X', 'X1'], ['010', '011', '0X', 'X0', '1X'], ['011', '100', '1X', 'X1', 'X1'], ['100', '101', 'X0', '0X', '1X'], ['101', '110', 'X0', '1X', 'X1'], ['110', '111', 'X0', 'X0', '1X'], ['111', '000', 'X1', 'X1', 'X1']] }
  ],
  dg: [{ c: '3-bit synchronous up counter with JK FFs: common clock, J1 = K1 = Q0, AND gate gives J2 = K2 = Q1Q0.', s: () => { let s = ''; [70, 260, 450].forEach((x, i) => { s += FF(x, 50, ['J', 'K'], 'FF' + i) + L(`${x - 26},190`, `${x - 26},90`, `${x - 16},90`) + L(`${x + 86},70`, `${x + 100},70`, `${x + 100},20`) + T(x + 100, 14, 'Q' + i); }); s += L('54,70', '30,70', '30,110', '54,110') + D(30, 90) + L('30,90', '14,90') + T(10, 95, '1', 'end') + L('170,70', '244,70') + D(220, 70) + L('220,70', '220,110', '244,110') + D(200, 70) + L('200,70', '200,159', '366,159') + L('360,70', '360,141', '366,141') + G('AND', 366, 132) + L('406,150', '414,150', '414,70', '434,70') + D(414, 110) + L('414,110', '434,110') + L('14,190', '424,190') + T(14, 208, 'CLK', 'start', 'sm'); return SV(570, 215, s, '3 bit synchronous up counter'); } }],
  sv: [
    { q: 'Design a decade synchronous counter using JK flip-flops and write its truth table. <span class="src">PYQ 2025-26 Q8 (5 marks)</span>', a: `4 JK FFs (2⁴ ≥ 10). States 0000–1001; 1010–1111 are don't cares. Excitation table above. K-maps give:<br><b>J0 = K0 = 1; J1 = Q3'Q0, K1 = Q0; J2 = K2 = Q1Q0; J3 = Q2Q1Q0, K3 = Q0</b>.<br>Check 9 → 0: Q3Q2Q1Q0 = 1001 → J3K3 = 0,1 → Q3 resets ✓; J1 = 0 so Q1 stays 0 ✓; Q0 toggles to 0 ✓.<br>Truth table: clock pulses 0–9 with outputs 0000 … 1001, then back to 0000.` },
    { q: 'Design a 3-bit synchronous up-down counter with mode M (M = 1 up, M = 0 down) using JK. <span class="src">Lecture</span>', a: `J0 = K0 = 1; <b>J1 = K1 = MQ0 + M'Q0'</b>; <b>J2 = K2 = MQ1Q0 + M'Q1'Q0'</b>.` },
    { q: 'Design a synchronous counter for the sequence 1, 3, 4, 5, 6 (repeat) using D flip-flops. <span class="src">Lecture</span>', a: `States 001 → 011 → 100 → 101 → 110 → 001; 000, 010, 111 don't care. D = next state.<br><b>D3 = Q3 ⊕ Q2</b> (or Q3Q2' + Q2Q1), <b>D2 = Q2'Q1</b>, <b>D1 = Q1' + Q3'Q2'</b>.` },
    { q: 'Design a MOD-8 synchronous down counter using T flip-flops. <span class="src">Class test</span>', a: `<b>T1 = 1, T2 = Q1', T3 = Q1'Q2'</b> (an FF toggles when all lower bits are 0).` }
  ],
  mk: ['Clocking FFs from previous outputs (that makes it asynchronous).', 'Forgetting to use unused states as don\'t cares.', 'Writing J1 = Q0 for the decade counter (it must be Q3\'Q0 so 9 → 0 works).'],
  can: ['List the 5 design steps', 'Design 3-bit up/down/up-down counters', 'Design the decade counter (PYQ Q8)', 'Design a counter for any sequence with D FFs']
});

add({
  id: 'ring', ch: 'c8', co: 'CO5', title: 'Ring counter and Johnson counter',
  ex: `<p>Shift-register counters are SISO registers whose last output is fed back to the first input.</p>
<p><b>Ring counter:</b> the <b>true output Q</b> of the last FF goes to D of the first. It is first preset to 1000, and that single 1 circulates: 1000 → 0100 → 0010 → 0001 → 1000. An n-bit ring counter has <b>n states</b> and needs no decoding gates (each Q is already one state).</p>
<p><b>Johnson (twisted-ring / switch-tail) counter:</b> the <b>complemented output Q'</b> of the last FF goes to D of the first. Starting from 0000 it fills with 1s, then with 0s: 0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000. An n-bit Johnson counter has <b>2n states</b> (MOD-2n). Each state is decoded with one 2-input AND gate.</p>`,
  defs: [['Ring counter', 'Shift register with Q of the last FF fed to the first; n states.'], ['Johnson counter', "Shift register with Q' of the last FF fed to the first; 2n states."]],
  f: ['Ring: MOD-n · Johnson: MOD-2n', 'Ring: D0 = Q₃ · Johnson: D0 = Q₃\''],
  tb: [
    { c: 'Ring vs Johnson (PYQ Q1)', h: ['Point', 'Ring counter', 'Johnson counter'], r: [['Feedback', 'Q of last FF → D of first', "Q' of last FF → D of first"], ['States (n FFs)', 'n', '2n'], ['Initial state', 'Preset one 1 (1000)', 'Cleared (0000)'], ['Decoding', 'No gates needed', 'One 2-input AND per state'], ['FF utilisation', 'Poor (n states from n FFs)', 'Better (2n states)'], ['Other name', 'Circulating register', 'Twisted / switch-tail ring']] },
    { c: '4-bit Johnson counter sequence', h: ['Clock', 'QA', 'QB', 'QC', 'QD'], r: [[0, 0, 0, 0, 0], [1, 1, 0, 0, 0], [2, 1, 1, 0, 0], [3, 1, 1, 1, 0], [4, 1, 1, 1, 1], [5, 0, 1, 1, 1], [6, 0, 0, 1, 1], [7, 0, 0, 0, 1], [8, 0, 0, 0, 0]] }
  ],
  dg: [
    { c: '4-bit Johnson counter: Q\' of the last FF feeds D of the first (ring counter uses Q instead).', s: () => { let s = ''; for (let i = 0; i < 4; i++) { const x = 60 + i * 140; s += FF(x, 60, ['D'], 'Q' + 'ABCD'[i]); s += L(`${x - 26},200`, `${x - 26},100`, `${x - 16},100`); if (i < 3) s += L(`${x + 86},80`, `${x + 124},80`); } s += L('506,120', '530,120', '530,20', '30,20', '30,80', '44,80') + T(540, 125, "QD'", 'start', 'acc') + L('14,200', '510,200') + T(14, 218, 'CLK', 'start', 'sm'); return SV(600, 225, s, 'Johnson counter'); } },
    { c: 'Johnson counter waveforms (8 states).', s: () => { const seq = ['0000', '1000', '1100', '1110', '1111', '0111', '0011', '0001']; let c = '', r = ['', '', '', '']; for (let k = 0; k < 10; k++) { c += '10'; const st = seq[k % 8]; for (let j = 0; j < 4; j++) r[j] += st[j] + st[j]; } return WAVE([{ n: 'CLK', v: c }, ...['QA', 'QB', 'QC', 'QD'].map((n, j) => ({ n, v: r[j], c: j == 0 ? 'acc' : '' }))], 22, 'Johnson waveforms'); } }
  ],
  sv: [{ q: 'Explain the working of a Johnson counter. How does it differ from a ring counter? <span class="src">PYQ 2025-26 Q1 (3 marks)</span>', a: `Draw the 4-FF Johnson counter (QD' → D of first FF). Start 0000; each clock shifts right and the first FF receives QD'. Sequence (table above): fills with 1s for 4 clocks, then with 0s for 4 clocks → <b>8 states = 2n</b>. Differences: feedback Q' vs Q; 2n vs n states; starts at 0000 vs a preset 1000; needs 2-input AND decoding vs none.` }, { q: 'Draw a 3-bit ring counter using D flip-flops. <span class="src">Lecture</span>', a: `Three D FFs in a chain, Q2 → D0, common clock, PRESET on FF0 and CLEAR on FF1, FF2 for the starting state 100. Sequence 100 → 010 → 001 → 100 (3 states).` }],
  mk: ['Saying a 4-bit Johnson counter has 16 states (it has 8).', 'Forgetting to preset a ring counter — starting from 0000 it would stay 0000.'],
  can: ['Draw ring and Johnson counters', 'Write their sequences and waveforms', 'Tabulate the differences (PYQ Q1)']
});

add({
  id: 'memory', ch: 'c9', co: 'CO7', title: 'Semiconductor memory: RAM and ROM',
  ex: `<p>A <b>memory</b> stores binary words. A memory of size <b>2ᵏ × n</b> has k address lines (choose a word) and n data lines (bits per word). 1K × 8 = 1024 words of 8 bits = 10 address lines.</p>
<p><b>RAM (random-access memory)</b> — read <i>and</i> write, <b>volatile</b> (loses data without power). Main memory and cache.</p>
<ul><li><b>SRAM:</b> each bit is a flip-flop (6 transistors). No refresh, fast, costly, low density → cache.</li><li><b>DRAM:</b> each bit is a capacitor + 1 transistor. Charge leaks so it needs <b>refresh</b>; cheap, dense, slower → main memory.</li></ul>
<p><b>ROM (read-only memory)</b> — mainly read, <b>non-volatile</b>. Stores firmware/BIOS.</p>
<ul><li><b>Mask ROM:</b> programmed at the factory. <b>PROM:</b> programmed once by the user (fuses). <b>EPROM:</b> erased by UV light, reprogrammable. <b>EEPROM:</b> erased electrically, byte by byte. <b>Flash:</b> EEPROM erased in blocks.</li></ul>`,
  defs: [['Volatile memory', 'Loses its contents when power is removed (RAM).'], ['Non-volatile memory', 'Keeps data without power (ROM, flash).'], ['Address', 'Binary number that selects one memory word.'], ['Capacity', 'Number of words × bits per word.'], ['Refresh', 'Periodic rewriting of DRAM cells to restore leaking charge.']],
  f: ['2ᵏ × n memory → k address lines, n data lines', 'Capacity in bits = 2ᵏ × n'],
  tb: [
    { c: 'RAM vs ROM (PYQ Q3)', h: ['RAM', 'ROM'], r: [['Read and write', 'Read only (or rarely written)'], ['Volatile', 'Non-volatile'], ['Stores running programs and data', 'Stores firmware, BIOS, look-up tables'], ['Fast, temporary', 'Permanent'], ['Types: SRAM, DRAM', 'Types: Mask ROM, PROM, EPROM, EEPROM, Flash']] },
    { c: 'SRAM vs DRAM', h: ['SRAM', 'DRAM'], r: [['Flip-flop cell (6T)', 'Capacitor + transistor (1T1C)'], ['No refresh', 'Needs refresh'], ['Faster', 'Slower'], ['Costly, low density', 'Cheap, high density'], ['Cache', 'Main memory']] }
  ],
  dg: [{ c: 'Classification of semiconductor memory.', s: () => SV(620, 200, R(250, 10, 140, 34, 'Semiconductor memory') + L('320,44', '320,60', '150,60', '150,76') + L('320,60', '470,60', '470,76') + R(80, 76, 140, 34, 'RAM (volatile)') + R(390, 76, 160, 34, 'ROM (non-volatile)') + L('150,110', '150,126', '90,126', '90,140') + L('150,126', '210,126', '210,140') + R(50, 140, 80, 30, 'SRAM') + R(170, 140, 80, 30, 'DRAM') + L('470,110', '470,126', '290,126', '290,140') + L('470,126', '600,126', '600,140') + L('380,126', '380,140') + L('470,126', '470,140') + L('550,126', '550,140') + R(262, 140, 56, 30, 'Mask') + R(345, 140, 70, 30, 'PROM') + R(430, 140, 80, 30, 'EPROM') + R(520, 140, 64, 30, 'EEPROM') + T(560, 190, 'Flash ⊂ EEPROM', 'middle', 'sm'), 'Memory classification') }],
  sv: [{ q: 'Explain the types of semiconductor memory and differentiate RAM and ROM. <span class="src">PYQ 2025-26 Q3 (3 marks)</span>', a: `Draw the classification tree; one line on SRAM, DRAM, Mask ROM, PROM, EPROM, EEPROM; then the RAM vs ROM table (read/write, volatility, use, types).` }, { q: 'How many address and data lines does a 4K × 16 memory need?', a: `4K = 2¹² → <b>12 address lines</b>, <b>16 data lines</b>.` }],
  mk: ['Calling ROM "random access is not possible" — ROM is also randomly accessed; the difference is write ability and volatility.', 'Saying SRAM needs refresh.'],
  can: ['Classify semiconductor memories', 'Compare RAM vs ROM and SRAM vs DRAM', 'Find address/data lines from capacity']
});

add({
  id: 'rom', ch: 'c9', co: 'CO7', title: 'Implementing Boolean functions with ROM',
  ex: `<p>Inside, a ROM is a <b>decoder</b> (n address inputs → 2ⁿ word lines = all minterms) followed by an <b>OR array</b> (one OR per output bit). Programming the ROM decides which minterms are connected to each OR.</p>
<p>So a ROM stores a <b>truth table</b> directly: the inputs are the address, the outputs are the stored word. A function of n inputs and m outputs needs a <b>2ⁿ × m ROM</b>. No simplification is needed — but if an output equals an input or is always 0, you can wire it directly and shrink the ROM.</p>`,
  defs: [['ROM as logic', 'A 2ⁿ × m ROM implements any m functions of n variables (decoder + programmable OR array).'], ['Fuse map / program table', 'Table showing which minterms connect to each output.']],
  f: ['n inputs, m outputs → 2ⁿ × m ROM', 'ROM = fixed AND array (decoder) + programmable OR array'],
  tb: [{ c: 'ROM table: square of a 3-bit number', h: ['A2A1A0', 'B5 B4 B3 B2 B1 B0', 'Decimal'], r: [['000', '000000', 0], ['001', '000001', 1], ['010', '000100', 4], ['011', '001001', 9], ['100', '010000', 16], ['101', '011001', 25], ['110', '100100', 36], ['111', '110001', 49]] }],
  dg: [{ c: '4 × 2 ROM structure: 2:4 decoder (fixed AND) and programmable OR array (× = connection).', s: () => { let s = R(20, 30, 80, 140, '2:4 dec') + T(60, 190, 'A1 A0', 'middle', 'sm'); const con = [[1, 0], [0, 1], [1, 1], [0, 1]]; for (let i = 0; i < 4; i++) { const y = 50 + i * 35; s += L(`100,${y}`, `330,${y}`) + T(110, y - 4, 'm' + i, 'start', 'sm'); con[i].forEach((c, j) => { if (c) s += T(220 + j * 80, y + 5, '×', 'middle', 'big acc'); }); } [0, 1].forEach(j => { const x = 220 + j * 80; s += L(`${x},40`, `${x},190`) + `<path d="M${x - 14} 190h28v6a14 14 0 0 1 -28 0z"/>` + L(`${x},210`, `${x},222`) + T(x, 238, 'F' + (j + 1)); }); return SV(360, 245, s, 'ROM structure'); } }],
  sv: [{ q: 'Design a ROM circuit that outputs the square of a 3-bit number.', a: `3 inputs, squares up to 49 → 6 output bits. From the table: <b>B0 = A0</b> and <b>B1 = 0</b> always, so only B5–B2 need storing → an <b>8 × 4 ROM</b> (instead of 8 × 6). Program the 4 columns B5 B4 B3 B2 from the table.` }, { q: 'Implement a full adder with a ROM.', a: `3 inputs, 2 outputs → <b>8 × 2 ROM</b>. Store S = Σ(1,2,4,7) and C = Σ(3,5,6,7): connect those minterm lines to the S and C OR gates.` }],
  mk: ['Simplifying the function before using a ROM (not required).', 'Giving the ROM size as m × 2ⁿ (words × bits = 2ⁿ × m).'],
  can: ['Explain ROM as decoder + OR array', 'Find ROM size for a function', 'Write a ROM program table']
});

add({
  id: 'pla', ch: 'c9', co: 'CO7', title: 'PLA and PAL (programmable logic devices)',
  ex: `<p>Programmable logic devices are chips with an <b>AND array</b> followed by an <b>OR array</b>; fuses (× marks) decide which connections exist.</p>
<ul><li><b>PROM:</b> fixed AND (all minterms) + programmable OR.</li><li><b>PAL</b> (programmable array logic): <b>programmable AND</b> + <b>fixed OR</b>. Each output has a fixed number of product terms that cannot be shared. Cheaper, faster, easier to program.</li>
<li><b>PLA</b> (programmable logic array): <b>both AND and OR programmable</b>. Product terms can be <b>shared</b> by several outputs. Most flexible, but slower and costlier.</li></ul>
<p><b>PLA design steps:</b> (1) simplify each function to SOP (also try the complements); (2) list the <b>distinct product terms</b>, sharing as many as possible; (3) write the <b>PLA program table</b>: product term row → inputs (1, 0, −) → which outputs use it (1 or −); (4) draw the AND and OR arrays with ×.</p>
<p>PLA size is given as inputs × product terms × outputs.</p>`,
  defs: [['PLD', 'Programmable logic device: IC whose logic is set by programming connections.'], ['PLA', 'PLD with programmable AND and OR arrays.'], ['PAL', 'PLD with programmable AND array and fixed OR array.'], ['Product term', 'AND term formed in the AND array.']],
  f: ['PLA size: n inputs × k product terms × m outputs', 'PROM: fixed AND + prog. OR · PAL: prog. AND + fixed OR · PLA: both programmable'],
  tb: [
    { c: 'PROM vs PAL vs PLA', h: ['Device', 'AND array', 'OR array', 'Note'], r: [['PROM', 'Fixed (all minterms)', 'Programmable', 'Size grows as 2ⁿ'], ['PAL', 'Programmable', 'Fixed', 'Fast, cheap, terms not shared'], ['PLA', 'Programmable', 'Programmable', 'Flexible, terms shared, slower, costly']] },
    { c: 'PYQ Q4 PLA program table (− = not connected)', h: ['Product term', 'A', 'B', 'F1', 'F2', 'F3', 'F4'], r: [["P1 = A'B'", 0, 0, 1, '−', 1, '−'], ['P2 = AB', 1, 1, 1, 1, '−', '−'], ["P3 = A'", 0, '−', '−', 1, '−', 1]] }
  ],
  dg: [{ c: "PYQ Q4 PLA: AND array makes A'B', AB, A'; OR array combines them (× = programmed connection).", s: () => { const cols = ['A', "A'", 'B', "B'"], cx = [60, 100, 140, 180]; let s = ''; cols.forEach((c, i) => s += L(`${cx[i]},30`, `${cx[i]},200`) + T(cx[i], 22, c)); const P = [["A'", "B'"], ['A', 'B'], ["A'"]], nm = ["A'B'", 'AB', "A'"], O = [[1, 0, 1, 0], [1, 1, 0, 0], [0, 1, 0, 1]]; P.forEach((p, r) => { const y = 60 + r * 50; s += L(`40,${y}`, `220,${y}`) + G('AND', 220, y - 18) + L(`260,${y}`, `520,${y}`) + T(272, y - 6, nm[r], 'start', 'sm'); p.forEach(l => s += T(cx[cols.indexOf(l)], y + 5, '×', 'middle', 'big acc')); O[r].forEach((o, j) => { if (o) s += T(340 + j * 50, y + 5, '×', 'middle', 'big acc'); }); }); [0, 1, 2, 3].forEach(j => { const x = 340 + j * 50; s += L(`${x},40`, `${x},210`) + `<path d="M${x - 14} 210h28v6a14 14 0 0 1 -28 0z"/>` + L(`${x},230`, `${x},240`) + T(x, 256, 'F' + (j + 1)); }); return SV(560, 265, s, 'PLA for PYQ Q4'); } }],
  sv: [{ q: "Implement with a PLA: F1 = A'B' + AB, F2 = A' + B, F3 = A'B', F4 = A'. <span class='src'>PYQ 2025-26 Q4 (3 marks)</span>", a: `Find shareable product terms. F2 = A' + B = A' + AB (absorption: A' + AB = A' + B). So only <b>3 product terms</b>: P1 = A'B', P2 = AB, P3 = A'.<br>F1 = P1 + P2, F2 = P3 + P2, F3 = P1, F4 = P3.<br>Program table above; PLA size <b>2 × 3 × 4</b>. Draw the AND array (A, A', B, B' lines) and OR array with × marks as in the diagram.` }],
  mk: ['Using 4 product terms by keeping F2 = A\' + B (B alone is an extra term; A\' + AB is equivalent and shares AB).', 'Drawing a PAL with programmable OR array.'],
  can: ['Compare PROM, PAL and PLA', 'Write a PLA program table with shared terms', 'Draw the PLA arrays (PYQ Q4)']
});

add({
  id: 'soc', ch: 'c9', co: 'CO7', title: 'System on Chip (SoC)',
  ex: `<p>A <b>System on Chip</b> puts almost a whole computer on <b>one IC</b>: processor cores (CPU), GPU, memory (cache, SRAM, ROM/flash), memory controller, I/O interfaces (USB, UART, SPI, I²C), timers, ADC/DAC, and often wireless modems — all connected by an on-chip bus.</p>
<p>Smartphones, smartwatches, tablets and IoT devices use SoCs (e.g. Qualcomm Snapdragon, Apple A/M series, Raspberry Pi's Broadcom chip).</p>
<p><b>Advantages:</b> small size, low power, high speed (short on-chip connections), lower cost in large volume, more reliable. <b>Disadvantages:</b> high design cost and time, cannot upgrade a single part, heat in a small area, a single fault can make the whole chip useless.</p>`,
  defs: [['System on Chip (SoC)', 'An IC that integrates all major components of a computer or electronic system on a single chip.'], ['IP core', 'Reusable pre-designed block (CPU, USB controller) placed on an SoC.']],
  f: [],
  tb: [{ c: 'SoC vs microcontroller vs board-level system', h: ['Point', 'SoC', 'Microcontroller', 'Multi-chip board'], r: [['Integration', 'CPU + GPU + memory + I/O + radio', 'CPU + small memory + I/O', 'Separate chips'], ['Performance', 'High', 'Low–medium', 'High'], ['Size / power', 'Small / low', 'Very small / very low', 'Large / higher'], ['Example', 'Snapdragon, Apple M-series', 'ATmega328, 8051', 'Desktop motherboard']] }],
  dg: [{ c: 'Typical SoC blocks connected by an on-chip bus.', s: () => SV(560, 170, L('20,85', '540,85') + T(280, 102, 'on-chip bus / interconnect', 'middle', 'sm') + R(20, 15, 90, 50, 'CPU cores') + R(125, 15, 70, 50, 'GPU') + R(210, 15, 110, 50, 'Cache / SRAM') + R(335, 15, 90, 50, 'ROM / Flash') + R(440, 15, 100, 50, 'Mem. ctrl') + R(20, 115, 110, 40, 'USB, UART, SPI') + R(145, 115, 90, 40, 'Timers') + R(250, 115, 90, 40, 'ADC / DAC') + R(355, 115, 80, 40, 'Modem') + R(450, 115, 90, 40, 'Power mgmt') + [65, 160, 265, 380, 490].map(x => L(`${x},65`, `${x},85`)).join('') + [75, 190, 295, 395, 495].map(x => L(`${x},85`, `${x},115`)).join(''), 'System on chip blocks') }],
  sv: [{ q: 'What is an SoC? Give its components, advantages and an example.', a: `Definition + block diagram above + 3 advantages + 2 disadvantages + example (smartphone processor).` }],
  mk: ['Calling an SoC "just a microprocessor" — it integrates the whole system.'],
  can: ['Define SoC and draw its blocks', 'List advantages/disadvantages and examples']
});
