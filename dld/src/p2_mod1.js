/* ---------- Syllabus structure ---------- */
const MODS = [
  { id: 'm1', n: 'Module I', t: 'Numbers, codes, gates, Boolean algebra, combinational circuits' },
  { id: 'm2', n: 'Module II', t: 'Encoders, decoders, sequential circuits, registers, counters, memory' }
];
const CHS = [
  { id: 'c1', m: 'm1', t: 'Number systems and representation' },
  { id: 'c2', m: 'm1', t: 'Binary codes and error control' },
  { id: 'c3', m: 'm1', t: 'Logic gates and Boolean algebra' },
  { id: 'c4', m: 'm1', t: 'Combinational circuits: arithmetic, MUX, DEMUX' },
  { id: 'c5', m: 'm2', t: 'Encoders and decoders' },
  { id: 'c6', m: 'm2', t: 'Latches and flip-flops' },
  { id: 'c7', m: 'm2', t: 'Clocked sequential circuits and state machines' },
  { id: 'c8', m: 'm2', t: 'Shift registers and counters' },
  { id: 'c9', m: 'm2', t: 'Memory and programmable logic' }
];
const TOPICS = [];
const add = t => TOPICS.push(t);

/* ================= MODULE I ================= */
add({
  id: 'intro', ch: 'c1', co: 'CO1', title: 'Introduction to digital systems',
  ex: `<p>A <b>digital system</b> works with only two values, 0 and 1. Think of a light switch: it is either OFF (0) or ON (1). A computer, a calculator and a digital watch are all built from millions of such tiny switches (transistors).</p>
<p>An <b>analog</b> signal can take any value in a range (like the volume knob of an old radio). A <b>digital</b> signal jumps between fixed levels. Because a circuit only has to tell "high" from "low", digital circuits ignore small noise, are easy to store, copy and program, and can be packed into cheap ICs.</p>
<p>In <b>positive logic</b> the higher voltage (e.g. +5 V) means 1 and 0 V means 0. In <b>negative logic</b> it is the other way round. We always use positive logic unless told otherwise.</p>`,
  defs: [['Digital signal', 'A signal that has only a finite set of discrete values, usually two (0 and 1).'], ['Analog signal', 'A signal that varies continuously and can take any value in a range.'], ['Bit', 'One binary digit, 0 or 1.'], ['Nibble / Byte / Word', '4 bits / 8 bits / the number of bits a processor handles at once (16, 32, 64).'], ['Positive logic', 'HIGH voltage = 1, LOW voltage = 0.'], ['Negative logic', 'HIGH voltage = 0, LOW voltage = 1.'], ['Combinational circuit', 'Output depends only on present inputs (no memory).'], ['Sequential circuit', 'Output depends on present inputs and past state (has memory).']],
  f: ['n bits can represent 2ⁿ different values (0 to 2ⁿ − 1)'],
  tb: [{ c: 'Analog vs digital', h: ['Point', 'Analog', 'Digital'], r: [['Values', 'Continuous, infinite', 'Discrete, usually 0/1'], ['Noise', 'Affected easily', 'High noise immunity'], ['Storage', 'Difficult', 'Easy (memory)'], ['Accuracy', 'Limited by components', 'Set by number of bits'], ['Examples', 'Microphone output, thermometer', 'Computer, calculator, digital watch']] }],
  dg: [{ c: 'Digital system block diagram: inputs are processed by logic and memory to give outputs.', s: () => SV(520, 110, R(10, 35, 110, 40, 'Input (switches)') + L('120,55', '180,55') + R(180, 25, 160, 60, 'Processing logic') + T(260, 100, 'gates + memory', 'middle', 'sm') + L('340,55', '400,55') + R(400, 35, 110, 40, 'Output (LEDs)'), 'Block diagram of a digital system') }],
  sv: [{ q: 'How many different values can 8 bits hold? What is the largest unsigned number?', a: `2⁸ = 256 values, from 0 to 255 (1111 1111).` }],
  mk: ['Saying "digital means binary only": digital means discrete values; binary (two values) is the most common case.', 'Mixing up positive and negative logic when a question mentions active-low signals.'],
  can: ['Define digital and analog signals with one example each', 'List 4 advantages of digital systems', 'Explain positive and negative logic']
});

add({
  id: 'numconv', ch: 'c1', co: 'CO1', title: 'Number systems and conversion',
  ex: `<p>Every number system has a <b>base (radix) r</b> and uses digits 0 to r − 1. Binary (r = 2) uses 0, 1; octal (8) uses 0–7; decimal (10) uses 0–9; hexadecimal (16) uses 0–9 and A–F (A = 10 … F = 15).</p>
<p><b>Any base → decimal:</b> multiply each digit by its place value rⁱ and add. Places left of the point are r⁰, r¹, r²…; right of the point are r⁻¹, r⁻²…</p>
<p><b>Decimal → any base:</b> for the integer part, keep dividing by r and read the remainders from bottom to top. For the fraction part, keep multiplying by r and read the integer parts from top to bottom.</p>
<p><b>Shortcuts:</b> binary ↔ octal: group 3 bits; binary ↔ hex: group 4 bits. Always group outward from the binary point (left side to the left, right side to the right) and pad with 0s. Octal ↔ hex: go through binary.</p>`,
  defs: [['Radix / base', 'Number of distinct digits in a number system.'], ['Weight (place value)', 'rⁱ for digit position i (i = 0 just left of the point).'], ['MSB / LSB', 'Most significant (leftmost) / least significant (rightmost) bit.']],
  f: ['(N)ᵣ = dₙ₋₁rⁿ⁻¹ + … + d₁r + d₀ + d₋₁r⁻¹ + d₋₂r⁻² + …', 'Integer → base r: repeated ÷ r, remainders read upward', 'Fraction → base r: repeated × r, integer parts read downward', 'Binary→Octal: groups of 3 · Binary→Hex: groups of 4'],
  tb: [{ c: 'Keep this table in memory', h: ['Dec', 'Binary', 'Octal', 'Hex'], r: Array.from({ length: 16 }, (_, i) => [i, BIN(i, 4), i.toString(8), i.toString(16).toUpperCase()]) }],
  sv: [
    { q: 'Convert (437.625)₁₀ to binary, octal and hex. <span class="src">Monthly Assignment 1</span>', a: `437 ÷ 2 → remainders (bottom-up) 1 1 0 1 1 0 1 0 1 → <b>110110101</b>. 0.625 × 2 = 1.25 → 1, 0.25 × 2 = 0.5 → 0, 0.5 × 2 = 1.0 → 1 → <b>.101</b>.<br>Binary: <b>(110110101.101)₂</b><br>Octal: 110 110 101 . 101 → <b>(665.5)₈</b><br>Hex: 0001 1011 0101 . 1010 → <b>(1B5.A)₁₆</b>` },
    { q: 'Convert (72.45)₁₀, (0.4475)₁₀ and (52)₁₀ to binary. <span class="src">WA1</span>', a: `72 = 64 + 8 → <b>1001000</b>. 0.45: ×2 → 0.9 (0), 1.8 (1), 1.6 (1), 1.2 (1), 0.4 (0), 0.8 (0), 1.6 (1)… → <b>.0111001…</b> So 72.45 ≈ (1001000.0111001)₂.<br>0.4475: 0.895 (0), 1.79 (1), 1.58 (1), 1.16 (1), 0.32 (0), 0.64 (0), 1.28 (1) → <b>(0.0111001…)₂</b><br>52 = 32 + 16 + 4 → <b>(110100)₂</b>` },
    { q: 'Convert (752.34)₈ to hexadecimal.', a: `Octal → binary (3 bits each): 111 101 010 . 011 100<br>Regroup in 4s from the point: 0001 1110 1010 . 0111 0000 → <b>(1EA.7)₁₆</b>. Check: 752₈ = 490 = 1EA₁₆ ✓` },
    { q: 'Convert (39.4)₁₆ to decimal.', a: `3×16 + 9 + 4×16⁻¹ = 48 + 9 + 0.25 = <b>57.25</b>` },
    { q: 'Convert (89.75)₁₀ to base 5 and base 12.', a: `Base 5: 89 ÷ 5 = 17 r4, 17 ÷ 5 = 3 r2, 3 → <b>324</b>. 0.75 × 5 = 3.75 → 3, 0.75 × 5 → 3 … → <b>(324.333…)₅</b><br>Base 12: 89 = 7×12 + 5 → <b>75</b>; 0.75 × 12 = 9 → <b>(75.9)₁₂</b>` },
    { q: 'Find R if (125)ᴿ = (203)₅. <span class="src">WA1</span>', a: `(203)₅ = 2×25 + 0 + 3 = 53. So R² + 2R + 5 = 53 → R² + 2R − 48 = 0 → (R + 8)(R − 6) = 0 → <b>R = 6</b>.` },
    { q: 'Find x if (211)ₓ = (152)₈. <span class="src">WA1</span>', a: `(152)₈ = 64 + 40 + 2 = 106. 2x² + x + 1 = 106 → 2x² + x − 105 = 0 → x = (−1 + √841)/4 = (−1 + 29)/4 = <b>7</b>.` },
    { q: 'Find X and Y if (11X1Y)₈ = (12C9)₁₆. <span class="src">WA1</span>', a: `12C9₁₆ = 0001 0010 1100 1001₂. Regroup in 3s from the right: 001 001 011 001 001 → (11311)₈. Compare with 11X1Y → <b>X = 3, Y = 1</b>.` },
    { q: 'The roots of x² − 11x + 13 = 0 are 2 and 4. Find the base. <span class="src">WA1</span>', a: `In base b: 11 = b + 1 and 13 = b + 3. Sum of roots = 6 = b + 1 → b = 5. Product = 8 = b + 3 → b = 5 ✓. <b>Base 5</b>.` }
  ],
  mk: ['Reading division remainders top-down (they must be read bottom-up).', 'Grouping fraction bits from the left end instead of from the point outward.', 'Using digit 8 in octal or writing 10 instead of A in hex.', 'Stopping a non-terminating fraction without saying "approximately" (≈).'],
  can: ['Convert decimal integer and fraction to binary', 'Convert between binary, octal and hex by grouping', 'Solve unknown-radix problems']
});

add({
  id: 'complements', ch: 'c1', co: 'CO1', title: 'Complements and subtraction',
  ex: `<p>Computers subtract by <b>adding a complement</b>. Each base r has two complements:</p>
<ul><li><b>(r − 1)'s complement</b> (1's in binary, 9's in decimal, 7's in octal, 15's in hex): subtract every digit from r − 1. In binary just flip every bit.</li>
<li><b>r's complement</b> (2's, 10's, 8's, 16's): the (r − 1)'s complement + 1. In binary: copy bits from the right up to and including the first 1, then flip the rest.</li></ul>
<p><b>M − N with (r − 1)'s complement:</b> add M + (r−1)'s comp of N. If an end carry appears, add it back to the LSB (end-around carry) — the answer is positive. If no carry, the answer is negative: take the (r − 1)'s complement of the sum and put a minus sign.</p>
<p><b>M − N with r's complement:</b> add M + r's comp of N. If an end carry appears, <b>discard</b> it — positive answer. If no carry, the answer is negative: take the r's complement of the sum and put a minus sign.</p>
<p>Both numbers must have the <b>same number of digits</b> before you complement (pad N with leading zeros).</p>`,
  defs: [["(r−1)'s complement of N (n digits)", '(rⁿ − 1) − N'], ["r's complement of N", "rⁿ − N = (r−1)'s complement + 1 (and 0 for N = 0)"], ['End-around carry', "The carry out of the MSB that is added to the LSB in (r−1)'s complement subtraction."]],
  f: ["(r−1)'s comp = (rⁿ − 1) − N", "r's comp = rⁿ − N", "1's comp: flip all bits · 2's comp: 1's comp + 1"],
  tb: [{ c: 'Which rule to apply', h: ['Method', 'Carry produced', 'No carry'], r: [["(r−1)'s", 'Add carry to LSB → result positive', "Result negative: −[(r−1)'s comp of sum]"], ["r's", 'Discard carry → result positive', "Result negative: −[r's comp of sum]"]] }],
  sv: [
    { q: "649 − 387 using 9's complement.", a: `9's comp of 387 = 612. 649 + 612 = 1261 → carry 1 → 261 + 1 = <b>262</b>.` },
    { q: "379 − 814 using 9's complement.", a: `9's comp of 814 = 185. 379 + 185 = 564, no carry → negative. 9's comp of 564 = 435 → <b>−435</b>.` },
    { q: "72532 − 3250 using 10's complement.", a: `Pad: 03250. 10's comp = 96750. 72532 + 96750 = 169282 → discard carry → <b>69282</b>.` },
    { q: "7523 − 4567 using 10's complement. <span class='src'>WA3</span>", a: `10's comp of 4567 = 5433. 7523 + 5433 = 12956 → discard carry → <b>2956</b>.` },
    { q: "11001 − 10010 using 2's complement. <span class='src'>WA3</span>", a: `2's comp of 10010 = 01110. 11001 + 01110 = 1 00111 → discard carry → <b>00111 = 7</b> (25 − 18 = 7 ✓).` },
    { q: "38 − 75 using 2's complement (8 bits). <span class='src'>Monthly Assignment 1</span>", a: `38 = 00100110, 75 = 01001011, 2's comp of 75 = 10110101.<br>00100110 + 10110101 = 11011011, no carry → negative. 2's comp of 11011011 = 00100101 = 37 → <b>−37</b>.` },
    { q: "(6918)₁₆ − (1916)₁₆ using 15's complement.", a: `15's comp of 1916 = E6E9. 6918 + E6E9 = 1 5001 → end-around carry → 5001 + 1 = <b>(5002)₁₆</b>.` }
  ],
  mk: ["Forgetting to pad the subtrahend with zeros to the same length before complementing.", "Adding the carry back in the r's complement method (it must be discarded).", "Forgetting the minus sign and the re-complement when no carry occurs."],
  can: ["Find 1's, 2's, 9's, 10's, 7's, 8's, 15's, 16's complements", "Subtract using (r−1)'s complement with end-around carry", "Subtract using r's complement"]
});

add({
  id: 'signed', ch: 'c1', co: 'CO1', title: 'Signed number representation',
  ex: `<p>To store negative numbers we use the <b>MSB as the sign bit</b>: 0 = positive, 1 = negative. Positive numbers look the same in all three methods; only negative numbers differ.</p>
<ul><li><b>Sign-magnitude (SM):</b> sign bit + magnitude. −5 (4 bits) = 1101.</li>
<li><b>1's complement:</b> flip all bits of +N. −5 = 1010.</li>
<li><b>2's complement:</b> 1's complement + 1. −5 = 1011. Used by all computers because there is only one zero and plain binary addition just works.</li></ul>
<p>To read a negative 2's-complement number, take the 2's complement again to get the magnitude. Example: 1111 1111 1111 0101 → 0000 0000 0000 1011 = 11, so it is −11.</p>
<p><b>Sign extension:</b> to make a 2's complement number longer, copy the sign bit to the left (1011 → 1111 1011, still −5). That is why 11001, 1001 and 111001 all mean −7.</p>
<p><b>Overflow:</b> adding two numbers of the same sign gives a result of the opposite sign. Detect it with V = Cₙ ⊕ Cₙ₋₁ (carry into MSB XOR carry out of MSB).</p>`,
  defs: [['Sign bit', 'MSB; 0 for positive, 1 for negative.'], ['Overflow', 'Result too large for the available bits; sign of the result is wrong.'], ['Sign extension', 'Repeating the sign bit to increase width without changing value.']],
  f: ['SM and 1\'s comp range (n bits): −(2ⁿ⁻¹ − 1) to +(2ⁿ⁻¹ − 1)', "2's comp range: −2ⁿ⁻¹ to +(2ⁿ⁻¹ − 1)", 'Overflow V = Cₙ ⊕ Cₙ₋₁'],
  tb: [{ c: '4-bit signed values', h: ['Decimal', 'Sign-mag', "1's comp", "2's comp"], r: [['+7', '0111', '0111', '0111'], ['+1', '0001', '0001', '0001'], ['+0', '0000', '0000', '0000'], ['−0', '1000', '1111', '—'], ['−1', '1001', '1110', '1111'], ['−5', '1101', '1010', '1011'], ['−7', '1111', '1000', '1001'], ['−8', '—', '—', '1000']] }],
  sv: [
    { q: 'Represent +24 and −24 in 8-bit SM, 1\'s and 2\'s complement.', a: `+24 = 00011000 in all three.<br>−24: SM <b>10011000</b>, 1's <b>11100111</b>, 2's <b>11101000</b>.` },
    { q: 'Represent +93 and −45 in 8-bit SM, 1\'s and 2\'s complement. <span class="src">Monthly Assignment 1</span>', a: `+93 = <b>01011101</b> (all three).<br>45 = 00101101 → −45: SM <b>10101101</b>, 1's <b>11010010</b>, 2's <b>11010011</b>.` },
    { q: 'Represent +29 and −49 in signed 2\'s complement (8 bits). <span class="src">WA3</span>', a: `+29 = <b>00011101</b>. 49 = 00110001 → flip 11001110 → +1 → <b>11001111</b>.` },
    { q: 'What decimal value is 1111 1111 1111 0101 in 2\'s complement? <span class="src">GATE</span>', a: `MSB = 1 → negative. 2's comp → 0000 0000 0000 1011 = 11 → <b>−11</b>.` },
    { q: 'Add +5 and +4 in 4-bit 2\'s complement. Is there overflow?', a: `0101 + 0100 = 1001 → sign bit 1 although both inputs are positive. C₄ = 0, C₃ = 1 → V = 1 → <b>overflow</b> (9 does not fit in −8…+7).` }
  ],
  mk: ['Taking the 2\'s complement of a positive number when asked to "represent" it — positives stay unchanged.', 'Forgetting there are two zeros in SM and 1\'s complement but only one in 2\'s complement.', 'Using the wrong range: 8-bit 2\'s complement is −128 to +127, not −127.'],
  can: ['Write a number in SM, 1\'s and 2\'s complement', 'Read a negative 2\'s complement number', 'State ranges and detect overflow']
});

add({
  id: 'float', ch: 'c1', co: 'CO1', title: 'Floating-point representation (IEEE 754)',
  ex: `<p>Very large or very small numbers (like 6.02 × 10²³) are stored in <b>scientific notation in binary</b>: <b>± 1.M × 2ᴱ</b>. The number is stored in three fields: sign, exponent, mantissa (fraction).</p>
<p><b>Normalisation:</b> move the binary point until exactly one 1 is left of it (1.xxx). Because that leading 1 is always there, it is not stored — it is the <b>hidden bit</b>.</p>
<p><b>Biased exponent:</b> instead of storing a signed exponent, store E + bias. Single precision bias = 127, double precision bias = 1023.</p>
<p><b>Steps to convert a decimal number:</b> (1) write it in binary; (2) normalise to 1.M × 2ᵉ; (3) sign bit S; (4) stored exponent = e + 127; (5) mantissa = bits after the point, padded with 0s to 23 bits.</p>`,
  defs: [['Mantissa (significand)', 'The fraction bits after the leading 1.'], ['Bias', 'Constant added to the true exponent so it is stored as an unsigned number (127 single, 1023 double).'], ['Normalised number', 'A number written as 1.M × 2ᵉ.'], ['Hidden bit', 'The leading 1 of a normalised number, not stored.']],
  f: ['Value = (−1)ˢ × 1.M × 2^(E − 127)  (single, 32 bits: 1 + 8 + 23)', 'Value = (−1)ˢ × 1.M × 2^(E − 1023)  (double, 64 bits: 1 + 11 + 52)', 'E = 0, M = 0 → zero · E = 255, M = 0 → ±∞ · E = 255, M ≠ 0 → NaN'],
  tb: [{ c: 'Formats', h: ['Format', 'Sign', 'Exponent', 'Mantissa', 'Bias', 'Precision'], r: [['Single (32)', '1', '8', '23', '127', '≈ 7 decimal digits'], ['Double (64)', '1', '11', '52', '1023', '≈ 15–16 digits']] }],
  dg: [{ c: 'IEEE 754 single precision layout (draw this in the exam).', s: () => SV(560, 90, R(10, 20, 40, 40, 'S') + R(50, 20, 150, 40, 'Exponent (8)') + R(200, 20, 350, 40, 'Mantissa / fraction (23)') + T(30, 78, 'bit 31', 'middle', 'sm') + T(125, 78, 'bits 30–23', 'middle', 'sm') + T(375, 78, 'bits 22–0', 'middle', 'sm'), 'IEEE 754 single precision fields') }],
  sv: [
    { q: 'Represent −13.625 in IEEE 754 single precision.', a: `13.625 = 1101.101₂ = 1.101101 × 2³.<br>S = 1, E = 3 + 127 = 130 = 10000010, M = 10110100000000000000000.<br><b>1 10000010 10110100000000000000000</b> = (C15A0000)₁₆` },
    { q: 'Represent 0.75 in IEEE 754 single precision.', a: `0.75 = 0.11₂ = 1.1 × 2⁻¹. S = 0, E = −1 + 127 = 126 = 01111110, M = 1000…0.<br><b>0 01111110 10000000000000000000000</b> = (3F400000)₁₆` },
    { q: 'Decode 0 10000001 01000000000000000000000.', a: `S = 0, E = 129 → e = 2, M = .01 → 1.01₂ × 2² = 101₂ = <b>+5</b>.` }
  ],
  mk: ['Storing the leading 1 in the mantissa field (it is hidden).', 'Forgetting to add the bias (127) to the exponent.', 'Writing the exponent of a negative power without the bias: 2⁻¹ is stored as 126, not as −1.'],
  can: ['Draw the single/double precision layout', 'Convert a decimal number to IEEE 754 single precision', 'Decode an IEEE 754 bit pattern']
});

add({
  id: 'codes', ch: 'c2', co: 'CO2', title: 'Binary codes: BCD, 2421, excess-3, Gray, ASCII',
  ex: `<p>A <b>code</b> is a rule for writing digits or characters as groups of bits.</p>
<ul><li><b>Weighted codes</b> give each bit position a weight; the digit = sum of weights where the bit is 1. Examples: <b>8421 (BCD)</b>, 2421, 5421, 8 4 −2 −1.</li>
<li><b>Non-weighted codes</b> have no position weights: <b>excess-3</b> (BCD + 3) and <b>Gray code</b>.</li></ul>
<p><b>BCD:</b> write every decimal digit separately in 4 bits. 1010–1111 are invalid. BCD is not the same as plain binary: 12 in BCD = 0001 0010, in binary = 1100.</p>
<p><b>Self-complementing codes</b> (2421, 8 4 −2 −1, excess-3): flipping all bits of a digit gives its 9's complement. <b>Gray code</b> changes only one bit between consecutive numbers (cyclic / unit-distance code) — used in K-maps and shaft encoders.</p>
<p><b>Binary → Gray:</b> first Gray bit = first binary bit; each next Gray bit = (this binary bit) XOR (previous binary bit). <b>Gray → binary:</b> first bit same; each next binary bit = (this Gray bit) XOR (previous <i>binary</i> bit).</p>
<p><b>ASCII</b> is a 7-bit alphanumeric code (128 characters). 'A' = 65 = 1000001, 'a' = 97, '0' = 48.</p>`,
  defs: [['BCD (8421)', 'Each decimal digit coded as its 4-bit binary value.'], ['Weighted code', 'Each bit position has a fixed weight.'], ['Excess-3', 'BCD code of (digit + 3); non-weighted, self-complementing.'], ['Gray code', 'Unit-distance code: consecutive values differ in exactly one bit.'], ['Self-complementing code', "The 1's complement of a code word is the code word of the 9's complement digit."], ['Sequential code', 'Each code word is one more than the previous in binary (8421, excess-3).'], ['Alphanumeric code', 'Code for letters, digits and symbols, e.g. ASCII, EBCDIC.']],
  f: ['Excess-3 = BCD + 0011', 'Gray: g₁ = b₁, gᵢ = bᵢ ⊕ bᵢ₋₁', 'Binary: b₁ = g₁, bᵢ = gᵢ ⊕ bᵢ₋₁', 'BCD addition: if sum > 9 or carry → add 0110'],
  tb: [{ c: 'Decimal digit codes', h: ['Dec', '8421', '2421', '5421', '8 4 −2 −1', 'Excess-3', 'Gray'], r: [[0, '0000', '0000', '0000', '0000', '0011', '0000'], [1, '0001', '0001', '0001', '0111', '0100', '0001'], [2, '0010', '0010', '0010', '0110', '0101', '0011'], [3, '0011', '0011', '0011', '0101', '0110', '0010'], [4, '0100', '0100', '0100', '0100', '0111', '0110'], [5, '0101', '1011', '1000', '1011', '1000', '0111'], [6, '0110', '1100', '1001', '1010', '1001', '0101'], [7, '0111', '1101', '1010', '1001', '1010', '0100'], [8, '1000', '1110', '1011', '1000', '1011', '1100'], [9, '1001', '1111', '1100', '1111', '1100', '1101']] }],
  dg: [{ c: 'Binary → Gray conversion using XOR gates (4 bits).', s: () => { const X = [30, 150, 270, 390]; let s = ''; X.forEach((x, i) => { s += T(x, 18, 'b' + (3 - i)); if (i == 0) { s += L(`${x},26`, `${x},160`) + T(x, 178, 'g3'); return; } s += L(`${x},26`, `${x},109`, `${x + 14},109`) + D(X[i - 1], 60) + L(`${X[i - 1]},60`, `${x - 20},60`, `${x - 20},127`, `${x + 14},127`) + G('XOR', x + 10, 100) + L(`${x + 58},118`, `${x + 70},118`, `${x + 70},160`) + T(x + 70, 178, 'g' + (3 - i)); }); return SV(500, 190, s, 'Binary to Gray converter'); } }],
  sv: [
    { q: 'Write 9021 in 2421 and 5421 code. <span class="src">WA2</span>', a: `2421: 9 = 1111, 0 = 0000, 2 = 0010, 1 = 0001 → <b>1111 0000 0010 0001</b><br>5421: 9 = 1100, 0 = 0000, 2 = 0010, 1 = 0001 → <b>1100 0000 0010 0001</b>` },
    { q: 'Write 5839 in BCD and 7294 in 2421. <span class="src">Monthly Assignment 1</span>', a: `BCD: <b>0101 1000 0011 1001</b>. 2421: 7 = 1101, 2 = 0010, 9 = 1111, 4 = 0100 → <b>1101 0010 1111 0100</b>.` },
    { q: 'Write 5847 in excess-3 and decode 1000 1011 0110 1100. <span class="src">Monthly Assignment 1</span>', a: `5847 → add 3 to each digit: 8, 11, 7, 10 → <b>1000 1011 0111 1010</b>.<br>Decode: 8−3, 11−3, 6−3, 12−3 → <b>5839</b>.` },
    { q: 'Convert binary 10110110 and 11010101 to Gray code.', a: `10110110: 1, 1⊕0=1, 0⊕1=1, 1⊕1=0, 1⊕0=1, 0⊕1=1, 1⊕1=0, 1⊕0=1 → <b>11101101</b><br>11010101 → <b>10111111</b>` },
    { q: 'Convert Gray 1011 to binary.', a: `b₁ = 1; b₂ = 0 ⊕ 1 = 1; b₃ = 1 ⊕ 1 = 0; b₄ = 1 ⊕ 0 = 1 → <b>1101</b>` },
    { q: 'Add 8 + 7 in BCD.', a: `1000 + 0111 = 1111 > 9 → add 0110 → 1 0101 → <b>0001 0101</b> = 15.` }
  ],
  mk: ['Converting the whole decimal number to binary when BCD is asked — BCD codes each digit separately.', 'XOR-ing with the previous Gray bit instead of the previous binary bit when converting Gray → binary.', 'Writing 5 in 2421 as 0101 (the self-complementing table uses 1011).'],
  can: ['Write the code table (8421, 2421, 5421, excess-3, Gray) from memory', 'Convert binary ↔ Gray', 'Name self-complementing, weighted and cyclic codes']
});

add({
  id: 'errdet', ch: 'c2', co: 'CO2', title: 'Error detection: parity and distance',
  ex: `<p>Noise can flip bits while data travels. A <b>parity bit</b> is one extra bit that makes the total number of 1s <b>even</b> (even parity) or <b>odd</b> (odd parity). The receiver counts the 1s again; if the count is wrong, an error is detected.</p>
<p>Parity detects any <b>odd number</b> of flipped bits (1, 3, …) but misses an even number (2 flips cancel out), and it cannot tell <i>which</i> bit is wrong, so it cannot correct. It is used in serial links (UART / RS-232) and memory.</p>
<p>The <b>Hamming distance</b> between two code words is the number of bit positions in which they differ. A code whose minimum distance is d<sub>min</sub> can <b>detect</b> d<sub>min</sub> − 1 errors and <b>correct</b> ⌊(d<sub>min</sub> − 1)/2⌋ errors.</p>
<p>An XOR tree generates parity: P = b₁ ⊕ b₂ ⊕ … (even parity bit).</p>`,
  defs: [['Even parity', 'Parity bit chosen so the total number of 1s is even.'], ['Odd parity', 'Parity bit chosen so the total number of 1s is odd.'], ['Hamming distance', 'Number of positions in which two code words differ.'], ['Error detecting code', 'Can tell that an error occurred.'], ['Error correcting code', 'Can locate and fix the error (e.g. Hamming code).']],
  f: ['Even parity bit P = b₁ ⊕ b₂ ⊕ … ⊕ bₙ', 'Detect d errors: d_min ≥ d + 1', 'Correct t errors: d_min ≥ 2t + 1'],
  sv: [{ q: 'Add an even and an odd parity bit to ASCII "A" = 1000001.', a: `There are two 1s. Even parity bit = <b>0</b> → 0 1000001. Odd parity bit = <b>1</b> → 1 1000001.` }, { q: 'Hamming distance between 1011010 and 1001011?', a: `Compare bit by bit: positions 3 and 7 differ → <b>distance 2</b>.` }],
  mk: ['Saying parity can correct an error.', 'Claiming parity detects 2-bit errors.'],
  can: ['Generate even/odd parity', 'Find Hamming distance and state detect/correct capability']
});

add({
  id: 'hamming', ch: 'c2', co: 'CO2', title: 'Hamming code (error correction)',
  ex: `<p>Hamming code adds several parity bits so that the receiver can find <b>which</b> bit is wrong and flip it back (single-bit error correction).</p>
<p><b>Rules (teacher's convention):</b> number the bit positions 1, 2, 3, … from the left. Parity bits sit at positions that are powers of 2: <b>1, 2, 4, 8</b>. Data bits fill the other positions (3, 5, 6, 7, 9, …).</p>
<ul><li>P1 checks positions whose binary number has bit 1 set: <b>1, 3, 5, 7, 9, 11</b></li>
<li>P2 checks: <b>2, 3, 6, 7, 10, 11</b></li><li>P4 checks: <b>4, 5, 6, 7, 12</b></li><li>P8 checks: <b>8, 9, 10, 11, 12</b></li></ul>
<p>Number of parity bits r must satisfy <b>2ʳ ≥ m + r + 1</b> (m data bits): 4 data → 3 parity (7-bit code); 8 data → 4 parity (12-bit code).</p>
<p><b>At the receiver:</b> recompute each check (C1, C2, C4 …) over its positions, including the parity bit. Write the syndrome C4 C2 C1. If it is 000 there is no error; otherwise its decimal value is the position of the wrong bit.</p>`,
  defs: [['Hamming code', 'Linear code that corrects single-bit errors using parity bits at power-of-2 positions.'], ['Syndrome', 'The check bits recomputed at the receiver; its value gives the error position.']],
  f: ['2ʳ ≥ m + r + 1', 'P1 ↔ 1,3,5,7,9,11 · P2 ↔ 2,3,6,7,10,11 · P4 ↔ 4,5,6,7,12 · P8 ↔ 8–12', 'Syndrome C₈C₄C₂C₁ (binary) = error position'],
  dg: [{ c: '(7,4) Hamming layout. Parity bits in red at positions 1, 2, 4.', s: () => { const n = ['P1', 'P2', 'D3', 'P4', 'D5', 'D6', 'D7']; let s = ''; n.forEach((t, i) => { s += R(10 + i * 70, 20, 64, 40, t, t[0] == 'P' ? 'acc' : ''); s += T(42 + i * 70, 80, i + 1, 'middle', 'sm'); }); return SV(510, 92, s, 'Hamming code bit positions'); } }],
  sv: [
    { q: 'Encode data 1001 in (7,4) even-parity Hamming code.', a: `D3 D5 D6 D7 = 1 0 0 1.<br>P1 = D3 ⊕ D5 ⊕ D7 = 1 ⊕ 0 ⊕ 1 = 0<br>P2 = D3 ⊕ D6 ⊕ D7 = 1 ⊕ 0 ⊕ 1 = 0<br>P4 = D5 ⊕ D6 ⊕ D7 = 0 ⊕ 0 ⊕ 1 = 1<br>Code (positions 1–7): <b>0 0 1 1 0 0 1</b>` },
    { q: 'Received 0101101 (even parity). Find and correct the error.', a: `Bits 1–7 = 0 1 0 1 1 0 1.<br>C1 = b1⊕b3⊕b5⊕b7 = 0⊕0⊕1⊕1 = 0<br>C2 = b2⊕b3⊕b6⊕b7 = 1⊕0⊕0⊕1 = 0<br>C4 = b4⊕b5⊕b6⊕b7 = 1⊕1⊕0⊕1 = 1<br>Syndrome C4C2C1 = 100 = <b>4</b> → bit 4 is wrong. Corrected: <b>0100101</b>, data = 0101.` },
    { q: '(7,4) Hamming code with odd parity for data 1011. <span class="src">Monthly Assignment 1</span>', a: `D3 D5 D6 D7 = 1 0 1 1. Odd parity: each group must have an odd number of 1s.<br>Group 1 (3,5,7): 1,0,1 → two 1s → P1 = 1<br>Group 2 (3,6,7): 1,1,1 → three → P2 = 0<br>Group 4 (5,6,7): 0,1,1 → two → P4 = 1<br>Code: <b>1 0 1 1 0 1 1</b>` },
    { q: 'Encode 8-bit data 01011011 into a 12-bit Hamming code (even parity). <span class="src">WA2</span>', a: `Data positions 3,5,6,7,9,10,11,12 = 0,1,0,1,1,0,1,1.<br>P1 (3,5,7,9,11) = 0⊕1⊕1⊕1⊕1 = 0<br>P2 (3,6,7,10,11) = 0⊕0⊕1⊕0⊕1 = 0<br>P4 (5,6,7,12) = 1⊕0⊕1⊕1 = 1<br>P8 (9,10,11,12) = 1⊕0⊕1⊕1 = 1<br>Code: <b>0 0 0 1 1 0 1 1 1 0 1 1</b>` },
    { q: 'A (12,8) Hamming code word 101101001110 is received. Find the error. <span class="src">Monthly Assignment 1</span>', a: `Bits 1–12: 1 0 1 1 0 1 0 0 1 1 1 0<br>C1 (1,3,5,7,9,11) = 1⊕1⊕0⊕0⊕1⊕1 = 0<br>C2 (2,3,6,7,10,11) = 0⊕1⊕1⊕0⊕1⊕1 = 0<br>C4 (4,5,6,7,12) = 1⊕0⊕1⊕0⊕0 = 0<br>C8 (8–12) = 0⊕1⊕1⊕1⊕0 = 1<br>Syndrome = 1000 = <b>8</b> → parity bit P8 is wrong; the data bits (3,5,6,7,9,10,11,12) = <b>10101110</b> are correct.` }
  ],
  mk: ['Numbering positions from the right when the teacher numbers from the left — state your convention in the answer.', 'Forgetting to include the parity bit itself when recomputing checks at the receiver.', 'Reading the syndrome as C1C2C4 instead of C4C2C1.'],
  can: ['Find number of parity bits with 2ʳ ≥ m + r + 1', 'Encode 4-bit and 8-bit data', 'Locate and correct a single-bit error']
});

add({
  id: 'gates', ch: 'c3', co: 'CO3', title: 'Logic gates: symbols, truth tables, ICs',
  ex: `<p>A <b>logic gate</b> is a small circuit that performs one Boolean operation. Learn each gate as a sentence:</p>
<ul><li><b>NOT</b>: output is the opposite of the input.</li><li><b>AND</b>: output 1 only when <i>all</i> inputs are 1.</li><li><b>OR</b>: output 1 when <i>any</i> input is 1.</li>
<li><b>NAND</b> = AND followed by NOT: output 0 only when all inputs are 1.</li><li><b>NOR</b> = OR followed by NOT: output 1 only when all inputs are 0.</li>
<li><b>XOR</b>: output 1 when the inputs are <i>different</i> (odd number of 1s).</li><li><b>XNOR</b>: output 1 when the inputs are <i>equal</i> (equivalence gate).</li></ul>
<p>Useful XOR facts: A ⊕ 0 = A, A ⊕ 1 = A' (so XOR is a <b>controlled inverter</b>), A ⊕ A = 0. A bubble (small circle) on a symbol always means NOT.</p>`,
  defs: [['Logic gate', 'Electronic circuit with one or more inputs and one output that implements a Boolean function.'], ['Truth table', 'Table listing the output for every input combination (2ⁿ rows for n inputs).'], ['Universal gate', 'A gate from which every other gate can be built (NAND, NOR).']],
  f: ["NOT: Y = A'", 'AND: Y = A·B', 'OR: Y = A + B', "NAND: Y = (A·B)'", "NOR: Y = (A + B)'", "XOR: Y = A ⊕ B = A'B + AB'", "XNOR: Y = A ⊙ B = AB + A'B'"],
  tb: [{ c: 'Two-input truth tables', h: ['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'], r: [[0, 0, 0, 0, 1, 1, 0, 1], [0, 1, 0, 1, 1, 0, 1, 0], [1, 0, 0, 1, 1, 0, 1, 0], [1, 1, 1, 1, 0, 0, 0, 1]] }, { c: 'Common TTL ICs', h: ['Gate', 'IC'], r: [['NOT (hex inverter)', '7404'], ['2-input AND', '7408'], ['3-input AND', '7411'], ['2-input NAND', '7400'], ['3-input NAND', '7410'], ['2-input OR', '7432'], ['2-input NOR', '7402'], ['3-input NOR', '7427'], ['2-input XOR', '7486'], ['XNOR', '74266']] }],
  dg: [{ c: 'All seven gate symbols with their expressions.', s: () => { const g = [['NOT', "Y = A'"], ['AND', 'Y = AB'], ['OR', 'Y = A + B'], ['NAND', "Y = (AB)'"], ['NOR', "Y = (A+B)'"], ['XOR', 'Y = A ⊕ B'], ['XNOR', 'Y = A ⊙ B']]; let s = ''; g.forEach((x, i) => s += gateCell(x[0], 30 + (i % 4) * 160, 14 + Math.floor(i / 4) * 110, x[1])); return SV(660, 225, s, 'Logic gate symbols'); } }],
  sv: [{ q: 'Find Y for A = 1, B = 0, C = 1 in Y = (A ⊕ B)·C + (A + B)\'.', a: `A ⊕ B = 1; 1·C = 1; (A + B)' = 0; Y = 1 + 0 = <b>1</b>.` }, { q: 'How many rows does the truth table of a 4-input gate have?', a: `2⁴ = <b>16</b> rows.` }],
  mk: ['Drawing XOR without the extra curved line at the input side.', 'Forgetting the bubble on NAND/NOR outputs.', 'Thinking a 3-input XOR is 1 only when exactly one input is 1 — it is 1 for an odd number of 1s.'],
  can: ['Draw all 7 gate symbols', 'Write truth tables for all gates', 'Recall IC numbers 7400, 7402, 7404, 7408, 7432, 7486']
});

add({
  id: 'universal', ch: 'c3', co: 'CO3', title: 'Universal gates: NAND and NOR realisations',
  ex: `<p>NAND and NOR are called <b>universal gates</b> because NOT, AND and OR — and therefore any circuit — can be built from only NANDs (or only NORs). Factories like them because one type of gate is cheaper to make.</p>
<ul><li><b>NOT from NAND:</b> join both inputs: (A·A)' = A'.</li><li><b>AND from NAND:</b> NAND then a NAND-inverter.</li><li><b>OR from NAND:</b> invert each input, then NAND: (A'·B')' = A + B (De Morgan).</li></ul>
<p>The same with NOR: NOT = NOR with joined inputs; OR = NOR + NOR-inverter; AND = invert each input then NOR: (A' + B')' = AB.</p>
<p><b>Two-level shortcut:</b> any SOP expression (AND–OR) becomes <b>NAND–NAND</b> by replacing every gate with a NAND. Any POS (OR–AND) becomes <b>NOR–NOR</b>. A NAND with bubbled inputs is the same as an OR — that is why the shortcut works.</p>`,
  defs: [['Universal gate', 'A gate that alone can implement any Boolean function.'], ['Bubbled OR', 'OR gate with inverted inputs; equivalent to NAND.'], ['Bubbled AND', 'AND gate with inverted inputs; equivalent to NOR.']],
  f: ["(A·A)' = A'", "((AB)')' = AB", "(A'·B')' = A + B", "(A' + B')' = AB", 'SOP → NAND–NAND, POS → NOR–NOR'],
  tb: [{ c: 'Minimum gate counts', h: ['Function', 'NANDs', 'NORs'], r: [['NOT', 1, 1], ['AND', 2, 3], ['OR', 3, 2], ['NAND', 1, 4], ['NOR', 4, 1], ['XOR', 4, 5], ['XNOR', 5, 4]] }],
  dg: [{ c: 'NOT, AND and OR built only from NAND gates.', s: () => { let s = ''; s += L('20,40', '50,40') + D(50, 40) + L('50,40', '50,31', '70,31') + L('50,40', '50,49', '70,49') + G('NAND', 70, 22) + L('118,40', '140,40') + T(150, 45, "A'", 'start') + T(14, 45, 'A', 'end') + T(80, 100, 'NOT', 'middle', 'b');
      s += L('220,31', '250,31') + L('220,49', '250,49') + G('NAND', 250, 22) + L('298,40', '320,40') + D(320, 40) + L('320,40', '320,31', '334,31') + L('320,40', '320,49', '334,49') + G('NAND', 334, 22) + L('382,40', '398,40') + T(404, 45, 'AB', 'start') + T(214, 35, 'A', 'end') + T(214, 53, 'B', 'end') + T(310, 100, 'AND', 'middle', 'b');
      s += L('470,22', '480,22') + D(480, 22) + L('480,22', '480,13', '490,13') + L('480,22', '480,31', '490,31') + G('NAND', 490, 4) + L('470,70', '480,70') + D(480, 70) + L('480,70', '480,61', '490,61') + L('480,70', '480,79', '490,79') + G('NAND', 490, 52) + L('538,22', '560,22', '560,37', '574,37') + L('538,70', '560,70', '560,55', '574,55') + G('NAND', 574, 28) + L('622,46', '640,46') + T(644, 51, 'A+B', 'start') + T(464, 27, 'A', 'end') + T(464, 75, 'B', 'end') + T(560, 110, 'OR', 'middle', 'b');
      return SV(690, 120, s, 'Gates realised with NAND'); } }],
  sv: [{ q: "Implement F = AB + CD using NAND gates only.", a: `F = ((AB + CD)')' = ((AB)'·(CD)')' by De Morgan. So: NAND(A,B) and NAND(C,D) feed a third NAND. <b>3 NAND gates</b> (NAND–NAND).` }, { q: "Implement F = (A + B)(C + D) using NOR gates only.", a: `F = ((A+B)' + (C+D)')'. Two NORs for the sums feed a third NOR. <b>3 NOR gates</b>.` }],
  mk: ['Building OR from NAND without inverting the inputs first.', 'Forgetting an extra inverter when the expression is not in pure two-level SOP/POS form.'],
  can: ['Draw NOT/AND/OR from NAND', 'Draw NOT/AND/OR from NOR', 'Convert an SOP to NAND–NAND']
});

add({
  id: 'boolean', ch: 'c3', co: 'CO3', title: 'Boolean algebra, De Morgan and duality',
  ex: `<p>Boolean algebra is ordinary algebra with only 0 and 1. "+" means OR, "·" means AND, and a prime (') means NOT. We use the laws to <b>simplify</b> expressions so the circuit needs fewer gates.</p>
<p><b>De Morgan's theorems:</b> break the bar, change the sign: (A + B)' = A'·B' and (A·B)' = A' + B'.</p>
<p><b>Duality:</b> every law stays true if you swap + ↔ · and 0 ↔ 1 (do not complement the variables). Example: A + 0 = A ⇔ A·1 = A.</p>
<p><b>Consensus theorem:</b> AB + A'C + BC = AB + A'C — the BC term is redundant.</p>
<p><b>Complement of a function:</b> apply De Morgan step by step, or take the dual and complement each literal.</p>`,
  defs: [['Literal', 'A variable or its complement (A or A\').'], ['Duality principle', 'A valid identity stays valid after swapping AND/OR and 0/1.'], ['Consensus term', 'In XY + X\'Z, the term YZ is the consensus and can be removed.']],
  f: ['A + 0 = A, A·1 = A', 'A + 1 = 1, A·0 = 0', 'A + A = A, A·A = A', "A + A' = 1, A·A' = 0", "(A')' = A", 'A(B + C) = AB + AC, A + BC = (A + B)(A + C)', 'A + AB = A, A(A + B) = A', "A + A'B = A + B, A(A' + B) = AB", "(A + B)' = A'B', (AB)' = A' + B'", "AB + A'C + BC = AB + A'C"],
  tb: [{ c: 'Laws and their duals', h: ['Law', 'OR form', 'AND form'], r: [['Identity', 'A + 0 = A', 'A·1 = A'], ['Null', 'A + 1 = 1', 'A·0 = 0'], ['Idempotent', 'A + A = A', 'A·A = A'], ['Complement', "A + A' = 1", "A·A' = 0"], ['Commutative', 'A + B = B + A', 'AB = BA'], ['Associative', 'A+(B+C) = (A+B)+C', 'A(BC) = (AB)C'], ['Distributive', 'A + BC = (A+B)(A+C)', 'A(B+C) = AB + AC'], ['Absorption', 'A + AB = A', 'A(A+B) = A'], ['De Morgan', "(A+B)' = A'B'", "(AB)' = A'+B'"]] }],
  sv: [
    { q: "Simplify (w' + y)(w' + y')(w + x + yz).", a: `(w' + y)(w' + y') = w' + yy' = w'. Then w'(w + x + yz) = w'w + w'x + w'yz = <b>w'(x + yz)</b>.` },
    { q: "Find the complement of F = xy'z + x'yz + xyz.", a: `F = z(xy' + x'y + xy) = z(x + y). F' = z' + (x + y)' = <b>z' + x'y'</b>.` },
    { q: 'Prove the consensus theorem AB + A\'C + BC = AB + A\'C. <span class="src">Monthly Assignment 1</span>', a: `BC = BC(A + A') = ABC + A'BC. So LHS = AB + ABC + A'C + A'BC = AB(1 + C) + A'C(1 + B) = <b>AB + A'C</b>.` },
    { q: "Simplify A + A'B + AB'.", a: `A + AB' = A; A + A'B = A + B → <b>A + B</b>.` },
    { q: "Write the dual of A + B'C = (A + B')(A + C).", a: `Swap + and ·: <b>A·(B' + C) = AB' + AC</b>.` }
  ],
  mk: ["Writing (A + B)' = A' + B' (the sign must change).", 'Complementing variables while taking the dual.', 'Thinking A + BC = (A + B)C — the second distributive law is A + BC = (A + B)(A + C).'],
  can: ['State and prove De Morgan\'s theorems', 'Simplify expressions with the laws', 'Find dual and complement of a function', 'Prove the consensus theorem']
});

add({
  id: 'minmax', ch: 'c3', co: 'CO3', title: 'Minterms, maxterms, SOP and POS',
  ex: `<p>A <b>minterm</b> is an AND term that contains every variable once and is 1 for exactly one row of the truth table. Write a variable plain if it is 1 in that row, primed if 0: row 101 → AB'C = m₅.</p>
<p>A <b>maxterm</b> is an OR term containing every variable that is 0 for exactly one row. Write a variable plain if it is 0, primed if 1: row 101 → (A' + B + C') = M₅.</p>
<p><b>Canonical SOP</b> = OR of the minterms where F = 1: F = Σm(…). <b>Canonical POS</b> = AND of the maxterms where F = 0: F = ΠM(…). The two index lists are complementary — every row number appears in exactly one of them.</p>
<p><b>Expanding to canonical form:</b> multiply a term missing variable X by (X + X') for SOP; add XX' to a sum missing X for POS, then distribute.</p>`,
  defs: [['Minterm (mᵢ)', 'Product term with all variables; equals 1 only for row i.'], ['Maxterm (Mᵢ)', 'Sum term with all variables; equals 0 only for row i.'], ['SOP', 'Sum (OR) of product (AND) terms.'], ['POS', 'Product (AND) of sum (OR) terms.'], ['Canonical form', 'SOP/POS where every term contains every variable.']],
  f: ["mᵢ' = Mᵢ", 'F = Σm(1s) = ΠM(0s)', "F' = Σm(0s of F)"],
  tb: [{ c: 'Three-variable minterms and maxterms', h: ['A B C', 'Minterm', 'Name', 'Maxterm', 'Name'], r: [["000", "A'B'C'", 'm0', 'A+B+C', 'M0'], ['001', "A'B'C", 'm1', "A+B+C'", 'M1'], ['010', "A'BC'", 'm2', "A+B'+C", 'M2'], ['011', "A'BC", 'm3', "A+B'+C'", 'M3'], ['100', "AB'C'", 'm4', "A'+B+C", 'M4'], ['101', "AB'C", 'm5', "A'+B+C'", 'M5'], ['110', "ABC'", 'm6', "A'+B'+C", 'M6'], ['111', 'ABC', 'm7', "A'+B'+C'", 'M7']] }],
  sv: [
    { q: "Express F = A + B'C in canonical SOP and POS.", a: `A = A(B + B')(C + C') = ABC + ABC' + AB'C + AB'C' → m7, m6, m5, m4. B'C = B'C(A + A') → m5, m1.<br><b>F = Σm(1, 4, 5, 6, 7)</b> and therefore <b>F = ΠM(0, 2, 3)</b>.` },
    { q: "Write F = (A + B)(A' + C) in canonical POS.", a: `(A + B) = (A + B + CC') → M0, M1. (A' + C) = (A' + C + BB') → M4, M6. <b>F = ΠM(0, 1, 4, 6)</b>, so F = Σm(2, 3, 5, 7).` }
  ],
  mk: ['Writing a maxterm with primes on the 0 variables (it is the opposite of minterms).', 'Listing the same index in both Σ and Π.'],
  can: ['Write minterm and maxterm for any row', 'Convert expressions to canonical SOP and POS', 'Convert Σ ↔ Π']
});

add({
  id: 'kmap', ch: 'c3', co: 'CO3', title: 'Karnaugh maps (2, 3, 4 variables, don\'t cares)',
  ex: `<p>A <b>K-map</b> is the truth table drawn as a grid in <b>Gray order (00, 01, 11, 10)</b> so that neighbouring cells differ in one variable. Grouping neighbouring 1s removes that variable.</p>
<p><b>Grouping rules:</b> (1) groups must be rectangles of 1, 2, 4, 8 or 16 cells; (2) make groups as <b>large</b> as possible; (3) use as <b>few</b> groups as possible; (4) the map wraps around — left edge touches right edge, top touches bottom, and the four corners are neighbours; (5) a cell may be in several groups; (6) a don't-care (X) can be treated as 1 if it makes a group bigger, otherwise ignore it.</p>
<p><b>Reading a group:</b> keep only the variables that do not change inside the group. A group of 2ᵏ cells removes k variables.</p>
<p><b>POS from a K-map:</b> group the <b>0s</b> to get F' in SOP, then apply De Morgan to get F in POS.</p>
<p>A <b>prime implicant</b> is a group that cannot be made larger; an <b>essential prime implicant</b> covers a 1 no other group covers — it must be in the answer.</p>`,
  defs: [['Implicant', 'A product term that is 1 only where F is 1 (or X).'], ['Prime implicant', 'An implicant that cannot be enlarged.'], ['Essential prime implicant', 'A prime implicant that covers at least one 1 no other prime implicant covers.'], ["Don't care (X / d)", 'An input combination that never occurs or whose output does not matter.']],
  f: ['Group of 2ᵏ cells eliminates k variables', '4-var map cell index = 8A + 4B + 2C + D'],
  dg: [
    { c: "PYQ Q11: F = Σ(1,3,7,11,15) + d(0,2,5). Red group yz (column 11), blue group w'z using X at 5.", s: () => KMAP(4, [1, 3, 7, 11, 15], [0, 2, 5], [[3, 7, 15, 11], [1, 3, 5, 7]], ['w', 'x', 'y', 'z']) },
    { c: "F = Σ(0,1,4,5,8,12) = A'C' + C'D'", s: () => KMAP(4, [0, 1, 4, 5, 8, 12], [], [[0, 1, 4, 5], [0, 4, 12, 8]]) }
  ],
  sv: [
    { q: 'Simplify F(w,x,y,z) = Σ(1,3,7,11,15) + d(0,2,5) and draw the gates. <span class="src">PYQ 2025-26 Q11 (4 marks)</span>', a: `Column yz = 11 holds 3, 7, 15, 11 → quad <b>yz</b>.<br>Minterm 1 is left. Group 1, 3, 5, 7 (using X at 5) → <b>w'z</b> (or group 0, 1, 2, 3 with X at 0, 2 → w'x').<br><b>F = yz + w'z</b> (equally correct: F = yz + w'x').<br>Gates: AND(y, z), AND(w', z) → OR. One NOT for w' → 2 AND + 1 OR + 1 NOT.` },
    { q: 'Simplify F = Σ(0,1,4,5,8,12).', a: `Quad 0,1,4,5 → A'C'. Quad 0,4,12,8 (column CD = 00) → C'D'. <b>F = A'C' + C'D'</b>` },
    { q: 'Simplify F = Σ(2,3,4,5) for three variables.', a: `2,3 → A'B; 4,5 → AB'. <b>F = A'B + AB' = A ⊕ B</b>` },
    { q: "Simplify F = Σ(2,4,10,12,14) + d(0,1,5,8). <span class='src'>WA5</span>", a: `All 1s have D = 0. Corners 0,2,8,10 → B'D'. Column-pair 0,4,12,8 → C'D'. Quad 8,10,12,14 → AD'.<br><b>F = B'D' + C'D' + AD'</b> (= D'(A + B' + C'))` },
    { q: 'Find the minimal POS of F = Σ(0,1,2,5,8,9,10).', a: `Group the 0s (3,4,6,7,11,12,13,14,15): F' = AB + CD + BD'.<br><b>F = (A' + B')(C' + D')(B' + D)</b>. (Minimal SOP: F = B'D' + B'C' + A'C'D.)` }
  ],
  mk: ['Writing the map in binary order 00 01 10 11 instead of Gray order 00 01 11 10.', 'Making groups of 3 or 6 cells.', 'Forgetting corner and edge wrap-around.', 'Including a group made only of don\'t cares.', 'Forgetting to complement when reading 0-groups for POS.'],
  can: ['Draw 2, 3 and 4-variable maps with correct labels', 'Group with wrap-around and don\'t cares', 'Get minimal SOP and POS', 'Identify essential prime implicants']
});

add({
  id: 'design', ch: 'c4', co: 'CO4', title: 'Combinational circuit design procedure',
  ex: `<p>A <b>combinational circuit</b> has outputs that depend only on the present inputs — no memory, no clock, no feedback. Adders, subtractors, comparators, MUX, DEMUX, encoders and decoders are all combinational.</p>
<p><b>Design steps</b> (write these in every design answer):</p>
<ol><li>Read the problem; decide the number of inputs and outputs and name them.</li><li>Write the truth table.</li><li>Write the Boolean expression for each output (Σm).</li><li>Simplify with K-maps / Boolean algebra.</li><li>Draw the logic diagram.</li></ol>`,
  defs: [['Combinational circuit', 'Logic circuit whose outputs at any time depend only on the inputs at that time.']],
  f: ['n inputs → 2ⁿ truth table rows'],
  dg: [{ c: 'Block diagram of a combinational circuit.', s: () => SV(420, 120, R(140, 20, 140, 80, 'Combinational logic') + L('40,40', '140,40') + L('40,60', '140,60') + L('40,80', '140,80') + T(30, 64, 'n inputs', 'end') + L('280,45', '380,45') + L('280,75', '380,75') + T(390, 64, 'm outputs', 'start'), 'Combinational circuit block') }],
  sv: [{ q: 'Design a circuit that outputs 1 when a 3-bit number is greater than 4.', a: `Inputs A B C, output F. F = 1 for 5, 6, 7 → F = Σ(5,6,7). K-map: 5,7 → AC; 6,7 → AB. <b>F = AB + AC = A(B + C)</b>.` }],
  mk: ['Skipping the truth table and jumping to the expression — you lose marks for steps.'],
  can: ['List the 5 design steps', 'Design a simple circuit from a word problem']
});

add({
  id: 'adders', ch: 'c4', co: 'CO4', title: 'Half/full adder and half/full subtractor',
  ex: `<p><b>Half adder (HA):</b> adds two bits A and B. Sum S = A ⊕ B, carry C = AB. It cannot accept a carry from a previous stage — that is why it is "half".</p>
<p><b>Full adder (FA):</b> adds three bits A, B and the incoming carry Cin. S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B) (= AB + BCin + ACin). A full adder = <b>two half adders + one OR gate</b>.</p>
<p><b>Half subtractor (HS):</b> computes A − B. Difference d = A ⊕ B, borrow b = A'B (borrow when A = 0, B = 1).</p>
<p><b>Full subtractor (FS):</b> A − B − Bin. D = A ⊕ B ⊕ Bin, Bout = A'B + Bin(A ⊕ B)' (= A'B + A'Bin + BBin). FS = two half subtractors + OR gate.</p>`,
  defs: [['Half adder', 'Adds two 1-bit numbers; outputs sum and carry.'], ['Full adder', 'Adds three bits (A, B, Cin); outputs sum and carry-out.'], ['Half subtractor', 'Subtracts two bits; outputs difference and borrow.'], ['Full subtractor', 'Subtracts B and borrow-in from A; outputs difference and borrow-out.']],
  f: ['HA: S = A ⊕ B, C = AB', 'FA: S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B)', "HS: d = A ⊕ B, b = A'B", "FS: D = A ⊕ B ⊕ Bin, Bout = A'B + Bin(A ⊕ B)'"],
  tb: [{ c: 'Half adder and half subtractor', h: ['A', 'B', 'S', 'C', 'd', 'b'], r: [[0, 0, 0, 0, 0, 0], [0, 1, 1, 0, 1, 1], [1, 0, 1, 0, 1, 0], [1, 1, 0, 1, 0, 0]] }, { c: 'Full adder and full subtractor', h: ['A', 'B', 'Cin/Bin', 'S', 'Cout', 'D', 'Bout'], r: [[0, 0, 0, 0, 0, 0, 0], [0, 0, 1, 1, 0, 1, 1], [0, 1, 0, 1, 0, 1, 1], [0, 1, 1, 0, 1, 0, 1], [1, 0, 0, 1, 0, 1, 0], [1, 0, 1, 0, 1, 0, 0], [1, 1, 0, 0, 1, 0, 0], [1, 1, 1, 1, 1, 1, 1]] }],
  dg: [
    { c: 'Half adder: one XOR and one AND gate.', s: () => SV(330, 150, T(22, 44, 'A', 'end') + T(22, 62, 'B', 'end') + L('28,40', '154,40') + L('28,58', '154,58') + D(80, 40) + L('80,40', '80,100', '150,100') + D(105, 58) + L('105,58', '105,118', '150,118') + G('XOR', 150, 31) + G('AND', 150, 91) + L('198,49', '260,49') + L('190,109', '260,109') + T(266, 54, 'S = A ⊕ B', 'start') + T(266, 114, 'C = AB', 'start'), 'Half adder circuit') },
    { c: 'Full adder from gates (two half adders + OR).', s: () => SV(470, 200, T(22, 33, 'A', 'end') + T(22, 51, 'B', 'end') + T(22, 121, 'Cin', 'end') + L('28,29', '124,29') + L('28,47', '124,47') + G('XOR', 120, 20) + L('168,38', '244,38') + G('XOR', 240, 29) + L('28,117', '240,117') + D(220, 117) + L('220,117', '220,56', '244,56') + L('288,47', '400,47') + T(406, 52, 'S', 'start') + D(200, 38) + L('200,38', '200,99', '240,99') + G('AND', 240, 90) + D(70, 29) + L('70,29', '70,149', '120,149') + D(90, 47) + L('90,47', '90,167', '120,167') + G('AND', 120, 140) + L('280,108', '310,108', '310,129', '334,129') + L('160,158', '320,158', '320,147', '334,147') + G('OR', 330, 120) + L('372,138', '400,138') + T(406, 143, 'Cout', 'start'), 'Full adder circuit') }
  ],
  sv: [{ q: 'Show that a full adder can be built from two half adders and an OR gate.', a: `HA1 adds A, B → S₁ = A ⊕ B, C₁ = AB. HA2 adds S₁ and Cin → S = A ⊕ B ⊕ Cin, C₂ = Cin(A ⊕ B). OR: Cout = C₁ + C₂ = <b>AB + Cin(A ⊕ B)</b>, which matches the K-map result AB + BCin + ACin.` }, { q: 'Derive the full subtractor borrow from a K-map.', a: `Bout = 1 for rows 001, 010, 011, 111 → Σ(1,2,3,7). Groups: 1,3 → A'Bin; 2,3 → A'B; 3,7 → BBin. <b>Bout = A'B + A'Bin + BBin</b>.` }],
  mk: ['Writing half-subtractor borrow as AB\' (it is A\'B).', 'Using AND instead of OR to combine the two carries of a full adder.'],
  can: ['Write HA/FA/HS/FS truth tables', 'Derive S and Cout with K-maps', 'Draw HA and FA gate diagrams', 'Build FA from two HAs']
});

add({
  id: 'parallel', ch: 'c4', co: 'CO4', title: 'Parallel adder and adder–subtractor (mode control)',
  ex: `<p>A <b>4-bit parallel (ripple-carry) adder</b> chains four full adders: each carry-out feeds the next carry-in. It is simple, but the carry has to <b>ripple</b> through every stage, so it is slow for many bits.</p>
<p><b>Adder–subtractor:</b> add an XOR gate on every B input, controlled by a mode line M, and connect M to the first carry-in.</p>
<ul><li><b>M = 0:</b> B ⊕ 0 = B and Cin = 0 → <b>A + B</b>.</li><li><b>M = 1:</b> B ⊕ 1 = B' and Cin = 1 → A + B' + 1 = <b>A − B</b> (2's complement).</li></ul>
<p>Overflow (signed numbers) is V = C₄ ⊕ C₃. A <b>carry look-ahead</b> adder speeds things up with Gᵢ = AᵢBᵢ (generate), Pᵢ = Aᵢ ⊕ Bᵢ (propagate), Cᵢ₊₁ = Gᵢ + PᵢCᵢ.</p>`,
  defs: [['Ripple-carry adder', 'n full adders in cascade; carry passes stage by stage.'], ['Mode control (M)', 'Input selecting addition (M = 0) or subtraction (M = 1).'], ['Carry propagation delay', 'Time for the carry to travel through all stages.']],
  f: ['Bᵢ\' = Bᵢ ⊕ M, C₀ = M', 'M = 0: A + B · M = 1: A + B\' + 1 = A − B', 'V = Cₙ ⊕ Cₙ₋₁', 'Cᵢ₊₁ = Gᵢ + PᵢCᵢ'],
  dg: [{ c: '4-bit adder–subtractor: XOR on each B input, M also enters as C0.', s: () => { let s = L('10,30', '520,30') + T(526, 35, 'M', 'start'); for (let i = 0; i < 4; i++) { const x = 30 + i * 120, b = 3 - i; s += R(x, 100, 80, 50, 'FA' + b); s += `<circle cx="${x + 56}" cy="70" r="11"/>` + T(x + 56, 75, '⊕'); s += D(x + 66, 30) + L(`${x + 66},30`, `${x + 66},70`, `${x + 67},70`); s += L(`${x + 44},70`, `${x + 30},70`) + T(x + 30, 64, 'B' + b, 'end', 'sm') + L(`${x + 56},81`, `${x + 56},100`); s += L(`${x + 20},50`, `${x + 20},100`) + T(x + 20, 46, 'A' + b, 'middle', 'sm'); s += L(`${x + 40},150`, `${x + 40},176`) + T(x + 40, 192, 'S' + b, 'middle', 'sm'); if (i > 0) s += L(`${x},125`, `${x - 40},125`) + T(x - 20, 119, 'C' + (4 - i), 'middle', 'sm'); } s += L('510,125', '545,125', '545,30') + D(545, 30) + T(526, 140, 'C0 = M', 'start', 'sm') + L('30,125', '6,125') + T(6, 145, 'C4', 'start', 'sm'); return SV(600, 200, s, '4-bit adder subtractor'); } }],
  sv: [
    { q: 'Design a 2-bit adder/subtractor with mode control M (M = 0 add, M = 1 subtract). Explain with an example. <span class="src">PYQ 2025-26 Q10 (4 marks)</span>', a: `Use two full adders FA0, FA1. Each Bᵢ passes through an XOR gate with M: Bᵢ' = Bᵢ ⊕ M. M is also connected to C0 (carry-in of FA0). FA0's carry-out C1 feeds FA1; outputs S1 S0 and C2.<br>M = 0 → XORs pass B unchanged, C0 = 0 → S = A + B.<br>M = 1 → XORs invert B, C0 = 1 → S = A + B' + 1 = A − B.<br>Example A = 11, B = 01: M = 0 → 11 + 01 = 1 00 (C2 = 1, S = 00, i.e. 4). M = 1 → 11 + 10 + 1 = 1 10 → discard carry → <b>10 = 2</b> ✓ (3 − 1).` },
    { q: 'How long does a 4-bit ripple adder take if each FA carry delay is 20 ns?', a: `The carry may pass all 4 stages: <b>4 × 20 = 80 ns</b> worst case.` }
  ],
  mk: ['Forgetting to connect M to the first carry-in — without it you get 1\'s complement, not subtraction.', 'Putting the XOR on the A inputs instead of B.'],
  can: ['Draw a 4-bit ripple-carry adder', 'Draw the adder–subtractor and explain M', 'Do the PYQ 2-bit version']
});

add({
  id: 'multiplier', ch: 'c4', co: 'CO4', title: 'Binary multiplier',
  ex: `<p>Binary multiplication is "AND then add". For A = A1A0 and B = B1B0, the partial products are A0B0, A1B0 (first row) and A0B1, A1B1 (second row, shifted left). Adding them gives a 4-bit product C3C2C1C0.</p>
<p><b>2 × 2 multiplier:</b> 4 AND gates make the partial products and 2 half adders add them:</p>
<ul><li>C0 = A0B0</li><li>C1 = A1B0 ⊕ A0B1 (HA1 sum)</li><li>C2 = A1B1 ⊕ (A1B0·A0B1) (HA2 sum, with HA1 carry)</li><li>C3 = A1B1·A1B0·A0B1 = A1A0B1B0 (HA2 carry)</li></ul>
<p><b>General J × K multiplier</b> (J bits of one number, K of the other): J × K AND gates and (J − 1) adders of K bits; the product has J + K bits.</p>`,
  defs: [['Partial product', 'One multiplicand bit ANDed with one multiplier bit.']],
  f: ['2×2: C0 = A0B0, C1 = A1B0 ⊕ A0B1, C2 = A1B1 ⊕ A1B0A0B1, C3 = A1A0B1B0', 'J×K multiplier: J·K AND gates, (J − 1) K-bit adders, J + K output bits'],
  dg: [{ c: '2-bit × 2-bit multiplier with 4 AND gates and 2 half adders.', s: () => SV(520, 190, R(20, 20, 70, 34, 'A0B0') + R(120, 20, 70, 34, 'A1B0') + R(200, 20, 70, 34, 'A0B1') + R(300, 20, 70, 34, 'A1B1') + T(345, 14, 'AND gates', 'middle', 'sm') + L('55,54', '55,160') + T(55, 178, 'C0') + L('155,54', '155,90') + L('235,54', '235,90') + R(130, 90, 130, 40, 'HA1') + L('170,130', '170,160') + T(170, 178, 'C1') + L('230,130', '230,145', '300,145', '300,90') + L('335,54', '335,90') + R(280, 90, 110, 40, 'HA2') + L('310,130', '310,160') + T(310, 178, 'C2') + L('370,130', '370,160') + T(370, 178, 'C3') + T(250, 155, 'carry', 'middle', 'sm'), '2 by 2 binary multiplier') }],
  sv: [{ q: 'Design a 2 × 2 multiplier with gates only. <span class="src">University question</span>', a: `Product truth table has 16 rows (A1A0B1B0). From it / the analysis: <b>C0 = A0B0, C1 = A1B0 ⊕ A0B1, C2 = A1B1 ⊕ A1B0A0B1, C3 = A1A0B1B0</b>. Gates: 4 AND for partial products, 2 XOR + 2 AND (two half adders).` }, { q: 'How many AND gates and full adders for a 3 × 3 multiplier? <span class="src">University question</span>', a: `J = K = 3 → 9 AND gates and (3 − 1) = 2 three-bit adders. Each 3-bit adder = 3 full adders (or 2 FA + 1 HA) → <b>9 AND gates, 6 full adders</b> (6-bit product).` }, { q: 'Multiplier for A (2-bit) × B (3-bit)?', a: `6 AND gates and one 3-bit adder (J − 1 = 1); product has 5 bits.` }],
  mk: ['Forgetting that C3 needs the carry from HA2, not a new AND of A1B1 only.', 'Giving the product fewer than J + K bits.'],
  can: ['Write the 2×2 multiplier equations', 'Draw it with AND gates and half adders', 'Count gates/adders for J×K']
});

add({
  id: 'comparator', ch: 'c4', co: 'CO4', title: 'Magnitude comparator',
  ex: `<p>A <b>magnitude comparator</b> compares two binary numbers A and B and gives three outputs: A > B, A = B, A < B (exactly one is 1).</p>
<p><b>1-bit:</b> A > B when A = 1, B = 0 → AB'. A < B → A'B. A = B → A ⊙ B (XNOR).</p>
<p><b>Multi-bit idea:</b> compare from the MSB. Let xᵢ = Aᵢ ⊙ Bᵢ (1 when bits are equal). A = B only when every xᵢ = 1. A > B if the MSB says A is bigger, <i>or</i> the MSBs are equal and the next bit says A is bigger, and so on.</p>`,
  defs: [['Magnitude comparator', 'Combinational circuit that compares two numbers and indicates >, = or <.'], ['xᵢ', 'Equality bit Aᵢ ⊙ Bᵢ = AᵢBᵢ + Aᵢ\'Bᵢ\'.']],
  f: ["1-bit: G = AB', E = A ⊙ B, L = A'B", "2-bit: E = x1x0, G = A1B1' + x1A0B0', L = A1'B1 + x1A0'B0", "4-bit: G = A3B3' + x3A2B2' + x3x2A1B1' + x3x2x1A0B0'", 'E = x3x2x1x0'],
  tb: [{ c: '1-bit comparator', h: ['A', 'B', 'A>B', 'A=B', 'A<B'], r: [[0, 0, 0, 1, 0], [0, 1, 0, 0, 1], [1, 0, 1, 0, 0], [1, 1, 0, 1, 0]] }],
  dg: [{ c: '1-bit comparator from gates.', s: () => SV(400, 190, T(22, 34, 'A', 'end') + T(22, 164, 'B', 'end') + L('28,30', '80,30') + L('28,160', '80,160') + D(60, 30) + L('60,30', '60,107', '200,107') + D(70, 160) + L('70,160', '70,125', '200,125') + G('NOT', 80, 12) + G('NOT', 80, 142) + L('118,30', '140,30') + D(140, 30) + L('140,30', '140,27', '200,27') + L('28,30', '28,30') + L('60,30', '60,9', '200,9') + L('118,160', '150,160') + D(150, 160) + L('150,160', '150,159', '200,159') + L('70,160', '70,177', '200,177') + G('AND', 200, 0) + G('XNOR', 196, 98) + G('AND', 200, 150) + L('240,18', '290,18') + T(296, 23, "A>B = AB'", 'start') + L('252,116', '290,116') + T(296, 121, 'A=B', 'start') + L('240,168', '290,168') + T(296, 173, "A<B = A'B", 'start') + L('140,30', '140,45') , '1-bit comparator') }],
  sv: [{ q: 'Write the outputs of a 2-bit comparator for A = 10, B = 01.', a: `x1 = A1 ⊙ B1 = 1 ⊙ 0 = 0. G = A1B1' + … = 1·1 = <b>1</b>, E = 0, L = 0 → A > B ✓.` }],
  mk: ['Forgetting the xᵢ "equal so far" factor in lower-bit terms.', 'Using XOR for equality (XNOR is equality).'],
  can: ['Draw the 1-bit comparator', 'Write 2-bit and 4-bit comparator equations']
});

add({
  id: 'mux', ch: 'c4', co: 'CO4', title: 'Multiplexer (MUX) and function implementation',
  ex: `<p>A <b>multiplexer</b> is a <b>data selector</b>: many data inputs, one output, and select lines that choose which input reaches the output. A 2ⁿ:1 MUX has 2ⁿ data inputs and n select lines. Think of a rotary switch.</p>
<p><b>4:1 MUX:</b> Y = S1'S0'I0 + S1'S0I1 + S1S0'I2 + S1S0I3 — each data input is ANDed with "its" minterm of the select lines.</p>
<p><b>Implementing a function with a MUX:</b></p>
<ul><li><b>2ⁿ:1 MUX for n variables:</b> put the variables on the select lines; connect each data input Iᵢ to the value of F in row i (0 or 1).</li>
<li><b>2ⁿ⁻¹:1 MUX for n variables (the exam favourite):</b> put the first n − 1 variables on select lines. Take rows in pairs (same select values, last variable = 0 and 1). For each pair the data input is <b>0, 1, C or C'</b>: both 0 → 0; both 1 → 1; F = C → C; F = C' → C'.</li></ul>
<p><b>Bigger MUX from smaller:</b> a tree. 4:1 from three 2:1; 8:1 from two 4:1 + one 2:1; 16:1 from five 4:1 or two 8:1 + one 2:1. The LSB select lines go to the first stage, the MSB select line(s) to the last stage. An N:1 MUX needs N − 1 two-input MUXes.</p>`,
  defs: [['Multiplexer', 'Combinational circuit that selects one of 2ⁿ inputs and routes it to a single output using n select lines.'], ['Select lines', 'Control inputs that choose which data input appears at the output.'], ['Enable', 'Input that turns the whole MUX on/off.']],
  f: ["2:1: Y = S'I0 + SI1", "4:1: Y = S1'S0'I0 + S1'S0I1 + S1S0'I2 + S1S0I3", '2ⁿ:1 MUX → n select lines', 'N:1 from 2:1 MUX → N − 1 MUXes'],
  tb: [{ c: '4:1 MUX function table', h: ['S1', 'S0', 'Y'], r: [[0, 0, 'I0'], [0, 1, 'I1'], [1, 0, 'I2'], [1, 1, 'I3']] }, { c: '4:1 MUX acting as gates (data inputs I0–I3, A B on S1 S0)', h: ['Gate', 'I0', 'I1', 'I2', 'I3'], r: [['AND', 0, 0, 0, 1], ['OR', 0, 1, 1, 1], ['XOR / HA sum', 0, 1, 1, 0], ['XNOR', 1, 0, 0, 1], ['HA carry', 0, 0, 0, 1], ['HS borrow', 0, 1, 0, 0]] }],
  dg: [
    { c: '2:1 MUX from gates: Y = S\'I0 + S·I1.', s: () => SV(380, 180, T(22, 33, 'I0', 'end') + T(22, 121, 'I1', 'end') + T(22, 155, 'S', 'end') + L('28,29', '150,29') + L('28,117', '150,117') + L('28,151', '70,151', '70,99', '150,99') + D(50, 151) + L('50,151', '50,47', '90,47') + G('NOT', 90, 29) + L('128,47', '150,47') + G('AND', 150, 20) + G('AND', 150, 90) + L('190,38', '230,38', '230,61', '264,61') + L('190,108', '230,108', '230,79', '264,79') + G('OR', 260, 52) + L('302,70', '330,70') + T(336, 75, 'Y', 'start'), '2 to 1 multiplexer gate circuit') },
    { c: '8:1 MUX from two 4:1 MUX and one 2:1 MUX (S1 S0 to first stage, S2 to the last).', s: () => { let s = R(60, 10, 90, 110, '4:1 MUX') + R(60, 150, 90, 110, '4:1 MUX') + R(250, 95, 80, 80, '2:1'); for (let i = 0; i < 4; i++) { s += L(`20,${25 + i * 25}`, `60,${25 + i * 25}`) + T(16, 30 + i * 25, 'I' + i, 'end', 'sm'); s += L(`20,${165 + i * 25}`, `60,${165 + i * 25}`) + T(16, 170 + i * 25, 'I' + (i + 4), 'end', 'sm'); } s += L('150,65', '200,65', '200,115', '250,115') + L('150,205', '200,205', '200,155', '250,155') + L('330,135', '380,135') + T(386, 140, 'Y', 'start') + L('105,120', '105,136') + L('105,260', '105,280') + T(105, 296, 'S1 S0 (both)', 'middle', 'sm') + L('290,175', '290,210') + T(290, 226, 'S2', 'middle', 'sm'); return SV(420, 300, s, '8 to 1 MUX from 4 to 1 MUXes'); } }
  ],
  sv: [
    { q: 'Implement F(A,B,C) = Σ(1,2,6,7) using (a) 8:1 MUX (b) 4:1 MUX.', a: `(a) A B C on S2 S1 S0; I0…I7 = 0 1 1 0 0 0 1 1.<br>(b) A B on S1 S0. Pairs: AB = 00 → F(C=0,1) = 0,1 → <b>I0 = C</b>; 01 → 1,0 → <b>I1 = C'</b>; 10 → 0,0 → <b>I2 = 0</b>; 11 → 1,1 → <b>I3 = 1</b>.` },
    { q: 'Implement F(A,B,C) = Σ(1,3,5,6) using a 4:1 MUX.', a: `AB = 00 → 0,1 → C; 01 → 0,1 → C; 10 → 0,1 → C; 11 → 1,0 → C'. <b>I0 = I1 = I2 = C, I3 = C'</b>.` },
    { q: 'Implement F(A,B,C,D) = Σ(1,3,4,11,12,13,14,15) using an 8:1 MUX.', a: `A B C on selects, D as data. Pairs (m₂ₖ, m₂ₖ₊₁): 000 → 0,1 → D; 001 → 0,1 → D; 010 → 1,0 → D'; 011 → 0,0 → 0; 100 → 0,0 → 0; 101 → 0,1 → D; 110 → 1,1 → 1; 111 → 1,1 → 1.<br><b>I0..I7 = D, D, D', 0, 0, D, 1, 1</b>` },
    { q: 'Implement F = Σ(0,2,3,5,7,8,10,13,15) using an 8:1 MUX. <span class="src">Assignment 2</span>', a: `ABC selects, D data: 000 → 1,0 → D'; 001 → 1,1 → 1; 010 → 0,1 → D; 011 → 0,1 → D; 100 → 1,0 → D'; 101 → 1,0 → D'; 110 → 0,1 → D; 111 → 0,1 → D.<br><b>I0..I7 = D', 1, D, D, D', D', D, D</b>` },
    { q: "Implement F = A'B + BC + AC' with a 4:1 MUX. <span class='src'>Assignment 2</span>", a: `Truth table (ABC): 000:0 001:0 010:1 011:1 100:1 101:0 110:1 111:1. With A B on selects: <b>I0 = 0, I1 = 1, I2 = C', I3 = 1</b>.` },
    { q: 'Implement a full adder using two 8:1 MUX. <span class="src">Assignment 2 / lecture</span>', a: `A B Cin on the select lines of both. Sum MUX: I0..I7 = <b>0 1 1 0 1 0 0 1</b> (Σ1,2,4,7). Carry MUX: I0..I7 = <b>0 0 0 1 0 1 1 1</b> (Σ3,5,6,7).` },
    { q: 'How many 4:1 MUX are needed for a 16:1 MUX? <span class="src">Lecture</span>', a: `First stage: 16/4 = 4 MUX (S1 S0); second stage: 1 MUX (S3 S2). <b>5 MUX</b>.` }
  ],
  mk: ['Putting the LSB select lines on the last stage of a MUX tree.', 'Mixing the order of pairs: the pair is (row with last variable 0, row with last variable 1).', 'Writing C when the pattern is 1,0 (that is C\').'],
  can: ['Draw 2:1, 4:1 and 8:1 MUX and write their equations', 'Implement a function with 2ⁿ:1 and 2ⁿ⁻¹:1 MUX', 'Build 8:1 / 16:1 from smaller MUXes', 'Use MUX as AND/OR/XOR/HA']
});

add({
  id: 'demux', ch: 'c4', co: 'CO4', title: 'Demultiplexer (DEMUX)',
  ex: `<p>A <b>demultiplexer</b> is the reverse of a MUX — a <b>data distributor</b>. One data input D is sent to one of 2ⁿ outputs chosen by n select lines; all other outputs are 0.</p>
<p><b>1:4 DEMUX:</b> Y0 = D·S1'S0', Y1 = D·S1'S0, Y2 = D·S1S0', Y3 = D·S1S0.</p>
<p>A <b>decoder with an enable input</b> works as a DEMUX: feed the data into the enable and the select lines into the decoder inputs. Bigger DEMUXes are built as trees (1:8 from two 1:4 + one 1:2).</p>`,
  defs: [['Demultiplexer', 'Circuit that sends one input to one of 2ⁿ outputs selected by n select lines.']],
  f: ["1:2: Y0 = DS', Y1 = DS", "1:4: Yᵢ = D·(minterm i of S1S0)", '1:2ⁿ DEMUX → n select lines'],
  tb: [{ c: '1:4 DEMUX', h: ['S1', 'S0', 'Y3', 'Y2', 'Y1', 'Y0'], r: [[0, 0, 0, 0, 0, 'D'], [0, 1, 0, 0, 'D', 0], [1, 0, 0, 'D', 0, 0], [1, 1, 'D', 0, 0, 0]] }],
  dg: [{ c: '1:4 DEMUX block: D goes to the output selected by S1 S0.', s: () => { let s = R(120, 20, 110, 130, '1:4 DEMUX') + L('40,85', '120,85') + T(34, 90, 'D', 'end'); for (let i = 0; i < 4; i++) s += L(`230,${40 + i * 30}`, `290,${40 + i * 30}`) + T(296, 45 + i * 30, 'Y' + i, 'start'); s += L('155,150', '155,180') + L('195,150', '195,180') + T(155, 196, 'S1') + T(195, 196, 'S0'); return SV(340, 205, s, '1 to 4 demultiplexer'); } }],
  sv: [{ q: 'Design a 1:8 DEMUX. <span class="src">Assignment 2</span>', a: `Select S2 S1 S0, outputs Yᵢ = D·mᵢ: Y0 = D S2'S1'S0', …, Y7 = D S2S1S0. Needs 8 four-input AND gates and 3 NOT gates (or two 1:4 DEMUX fed by a 1:2 DEMUX on S2).` }],
  mk: ['Leaving unselected outputs undefined — they must be 0.', 'Confusing DEMUX (1 input, many outputs) with decoder (n inputs, 2ⁿ outputs, no data line).'],
  can: ['Draw 1:2, 1:4, 1:8 DEMUX and tables', 'Explain decoder-with-enable as DEMUX']
});
