// Vinculum, built from ~/Documents/git/vinculum with `node build.mjs`. Edit it there.

// ---------- Vinculum rules engine (no DOM) ----------
// Every real box "n + 1/slot" holds a 3x3 room. Doors: middle of the right side and middle of the bottom,
// because that is where a denominator goes. The centre tile is the slot, and a box inside a room is ALWAYS in
// the slot: pushed in, it slides straight there; pushed right or down from there, it slides all the way out.
// Only the player ever stands on the other eight tiles.
// A half box, "n + slot/2", has its slot on top of the bar, so its doors are on the right and at the TOP.
// Level: { rows, boxes: {A:1, B:'k', a:'A'}, goals: {'1':'√2'}, on: {A:'1'}, in: {B:'A'}, hint: ['At the gate', 1, 3] }
//   fn: true makes it a level about functions: blocks like '=x² + 1', boxes '1+∫', '1−∫' and '∫', and doors, '|'.
//   hint: words, then the fraction to build. Without it, the hint is the goal written out, which says nothing if that's a single block.
//   box def: '=2', '=∞' or '=ε' = a plain number block, solid: no fraction, no room, nothing goes in; number = real box; 'h1' = half box, 1 + slot/2; 'k' = counter box (2, 4, 6…); another key = ghost of that box.
// State: [player, ...boxes], each a global cell id: first the board's cells, then 9 per real box.
const DIRS = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] };
const DK = ['U', 'D', 'L', 'R'], OPP = [1, 0, 3, 2];
const RULES = { gates: true, swallow: true, ghosts: true, takeOut: true };
const WALL = -1, EXIT = -2;
const EPS = Number.MIN_VALUE;                                          // ε, the smallest number there is: 1/ε = ∞ and 1/∞ = ε

const isHalf = d => /^h\d+$/.test(d);

// ---------- functions ----------
// In a level with `fn: true` the blocks are functions, not numbers. A function is kept as its derivatives at 0:
// x² is 0, 0, 2 then 0s, eˣ is 1, 1, 1… and sin x is 0, 1, 0, −1 over and over. So f′ drops the first one, and ∫, which
// starts from 0, puts a 0 in front. Written as "pre|per": what comes first, then four that repeat forever.
const fnKey = (pre, per) => {
  pre = pre.slice(); per = per.slice();
  while (pre.length && pre[pre.length - 1] === per[3]) { per.unshift(per.pop()); pre.pop(); }
  return pre.join() + '|' + per.join();
};
const fnRead = f => f.split('|').map(q => q ? q.split(',').map(Number) : []);
const slope = f => { const [pre, per] = fnRead(f); return pre.length ? fnKey(pre.slice(1), per) : fnKey([], [...per.slice(1), per[0]]); };
const area = f => { const [pre, per] = fnRead(f); return fnKey([0, ...pre], per); };
const POWERS = ['', 'x', 'x²', 'x³', 'x⁴', 'x⁵', 'x⁶', 'x⁷', 'x⁸'], FACT = [1, 1, 2, 6, 24, 120, 720, 5040, 40320];
// The same function as a·eˣ + b·e⁻ˣ + c·cos x + d·sin x + a polynomial, by powers.
function fnParts(f) {
  const [pre, per] = fnRead(f), n = pre.length, q = [0, 1, 2, 3].map(i => per[((i - n) % 4 + 4) % 4]);
  const a = (q[0] + q[1] + q[2] + q[3]) / 4, b = (q[0] - q[1] + q[2] - q[3]) / 4, c = (q[0] - q[2]) / 2, d = (q[1] - q[3]) / 2;
  return { a, b, c, d, poly: pre.map((v, i) => v - q[i % 4]) };
}
const fnAt = (f, x) => { const { a, b, c, d, poly } = fnParts(f); return a * Math.exp(x) + b * Math.exp(-x) + c * Math.cos(x) + d * Math.sin(x) + poly.reduce((t, v, i) => t + v / FACT[i] * x ** i, 0); };
function fnText(f, rising) {     // rising: smallest power first, the way a Taylor series is written
  const { a, b, c, d, poly } = fnParts(f), out = [];
  const put = (n, m, name) => { if (!n) return; const g = gcd(n, m), p = Math.abs(n) / g, q = m / g; out.push([n < 0, (p === 1 && name ? '' : p) + name + (q === 1 ? '' : '/' + q)]); };
  put(a * 4, 4, 'eˣ'); put(b * 4, 4, 'e⁻ˣ'); put(c * 2, 2, 'cos x'); put(d * 2, 2, 'sin x');
  const ps = poly.map((v, i) => i); if (!rising) ps.reverse(); for (const i of ps) put(poly[i], FACT[i], POWERS[i]);
  if (!out.length) return '0';
  if (out[0][0]) { const k = out.findIndex(t => !t[0]); if (k > 0) out.unshift(...out.splice(k, 1)); }      // 1 − cos x, not −cos x + 1
  return out.map(([neg, t], i) => (i ? neg ? ' − ' : ' + ' : neg ? '−' : '') + t).join('');
}
function parseFn(s) {
  const seq = new Array(12).fill(0);
  for (const [, sign, t] of s.replace(/^(?![−])/, '+ ').replace(/^−/, '− ').matchAll(/([+−]) (.+?)(?= [+−] |$)/g)) {
    const m = t.match(/^(\d*)(eˣ|e⁻ˣ|cos x|sin x|x[²³⁴⁵⁶]?)?(?:\/(\d+))?$/), k = (sign === '−' ? -1 : 1) * (m[1] || 1) / (m[3] || 1), p = POWERS.indexOf(m[2] ?? '');
    const at = { 'eˣ': () => 1, 'e⁻ˣ': i => i % 2 ? -1 : 1, 'cos x': i => [1, 0, -1, 0][i % 4], 'sin x': i => [0, 1, 0, -1][i % 4] }[m[2]] ?? (i => i === p ? FACT[p] : 0);
    for (let i = 0; i < 12; i++) seq[i] += k * at(i);
  }
  return fnKey(seq.slice(0, 8), seq.slice(8));
}
// Boxes that hold a function: 1 + ∫slot, 1 − ∫slot or just ∫slot.
const OPS = { '1+∫': [1, 1], '1−∫': [1, -1], '∫': [0, 1] };
// The first n derivatives at 0 of the outermost of these boxes, given what's in the innermost.
const throughBoxes = (ops, seq, n) => { for (let i = ops.length - 1; i >= 0; i--) { const [c, k] = ops[i]; seq = [c, ...seq.map(v => k * v)].slice(0, n); } return seq; };
const fnChain = (L, s, i) => {
  const boxes = [], ops = []; let b = i;
  for (;;) {
    const o = L.orig[b]; if (L.plain[o]) return { boxes: [...boxes, b], ops, end: s[L.fnAt[o]] };
    const seen = boxes.findIndex(q => L.orig[q] === o); if (seen >= 0) return { boxes, ops, loop: seen };
    boxes.push(b); ops.push(L.op[o]); b = contentOf(L, s, o); if (b < 0) return { boxes, ops, open: true };
  }
};
function fnValue(L, s, i) {
  const { ops, end, loop, open } = fnChain(L, s, i), N = 24; if (open) return { v: NaN, text: '?', open };
  let seq;
  if (loop === undefined) { const [pre, per] = fnRead(end); seq = throughBoxes(ops, Array.from({ length: N }, (_, j) => j < pre.length ? pre[j] : per[(j - pre.length) % 4]), N); }
  else { const all = ops.slice(); while (all.length < N + ops.length) all.push(...ops.slice(loop)); seq = throughBoxes(all, new Array(N).fill(0), N); }   // every ∫ settles one more, so this is exact
  const v = fnKey(seq.slice(0, 16), seq.slice(16, 20)); return { v, n: fnAt(v, 1), text: fnText(v) };
}

function parseLevel(def) {
  const h = def.rows.length, w = Math.max(...def.rows.map(r => r.length)), N = w * h;
  const keys = Object.keys(def.boxes), wall = new Uint8Array(N);
  const orig = keys.map((k, i) => { const d = def.boxes[k]; return typeof d === 'string' && d !== 'k' && d[0] !== '=' && !isHalf(d) && !(d in OPS) ? keys.indexOf(d) : i; });
  const half = keys.map((k, i) => isHalf(def.boxes[keys[orig[i]]]));
  const plain = keys.map(k => String(def.boxes[k])[0] === '=');
  const num = keys.map((k, i) => def.fn ? null : plain[i] ? parseGoal(def.boxes[k].slice(1)) : half[i] ? +def.boxes[keys[orig[i]]].slice(1) : def.boxes[keys[orig[i]]]);
  // Function blocks change as they go through doors, so what each one is now comes after the positions in the state.
  const op = keys.map((k, i) => OPS[def.boxes[keys[orig[i]]]]), fnAt = [], fns = [];
  if (def.fn) keys.forEach((k, i) => { if (plain[i]) { fnAt[i] = 1 + keys.length + fns.length; fns.push(parseFn(def.boxes[k].slice(1))); } });
  const base = keys.map(() => -99);                    // plain blocks keep this: no cell ever matches it
  let total = N; const roomOf = new Array(N).fill(-1);
  keys.forEach((k, i) => { if (orig[i] === i && !plain[i]) { base[i] = total; total += 9; for (let c = 0; c < 9; c++) roomOf.push(i); } });
  keys.forEach((k, i) => (base[i] = base[orig[i]]));
  const start = new Array(keys.length + 1).fill(-999), goals = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = def.rows[y][x] ?? '#', p = y * w + x, b = keys.indexOf(c);
    if (c === '#') wall[p] = 1;
    else if (c === '@') start[0] = p;
    else if (b >= 0) { start[b + 1] = p; if (def.on?.[c]) goals.push({ cell: p, name: def.goals[def.on[c]] }); }
    else if (def.goals[c]) goals.push({ cell: p, name: def.goals[c] });
  }
  for (const k in def.in || {}) start[keys.indexOf(k) + 1] = base[keys.indexOf(def.in[k])] + 4;
  // Gates: a box may only be pushed onto this tile if its value fits, e.g. gates: {'<': '<2'}
  const gates = new Map();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = def.gates?.[def.rows[y][x]]; if (q) gates.set(y * w + x, { text: q, less: q[0] === '<', value: parseGoal(q.slice(1)) }); }
  goals.forEach(g => (g.value = def.fn ? parseFn(g.name) : parseGoal(g.name)));
  // A door is the left edge of its tile. Pushed through to the right a function becomes its slope, f′. To the left, its area, ∫.
  const doors = new Set(); if (def.fn) def.rows.forEach((r, y) => [...r].forEach((c, x) => { if (c === '|') doors.add(y * w + x); }));
  start.push(...fns);
  const nb = [];
  for (let c = 0; c < total; c++) {
    const r = roomOf[c];
    nb.push(DK.map(k => {
      const [dx, dy] = DIRS[k];
      if (r < 0) return wall[c] || wall[c + dy * w + dx] !== 0 ? WALL : c + dy * w + dx;
      const q = c - base[r], x = q % 3 + dx, y = Math.floor(q / 3) + dy;
      if (x > 2) return y === 1 ? EXIT : WALL;
      if (half[r] ? y < 0 : y > 2) return x === 1 ? EXIT : WALL;
      return x < 0 || y < 0 || y > 2 ? WALL : base[r] + y * 3 + x;
    }));
  }
  return { fn: !!def.fn, op, fnAt, doors, w, h, wall, keys, orig, num, plain, half, base, roomOf, nb, total, start, goals, gates, def };
}

function parseGoal(s) {
  const named = { 'φ': (1 + Math.sqrt(5)) / 2, '1/φ': (Math.sqrt(5) - 1) / 2, e: Math.E, 'π': 355 / 113, '∞': Infinity, 'ε': EPS };
  if (s in named) return named[s];
  const m = s.match(/^(?:(\d+)\+)?√(\d+)$/);
  if (m) return +(m[1] || 0) + Math.sqrt(+m[2]);
  const [p, q = 1] = s.split('/').map(Number);
  return p / q;
}

const at = (s, cell) => s.indexOf(cell);                              // 0 = player, i+1 = box i, -1 = nothing
const boxAt = (s, cell) => { const k = s.indexOf(cell, 1); return k < 0 ? -1 : k - 1; };
const contentOf = (L, s, o) => boxAt(s, L.base[o] + 4);

const fits = (L, s, i, cell, rules = RULES) => {
  const q = L.gates.size && rules.gates && L.gates.get(cell); if (!q) return true;
  const { v, hair = 0 } = valueOf(L, s, i), d = same(v, q.value) ? hair : v - q.value; return q.less ? d < 0 : d > 0;   // gates see a hair; goals round it off
};

// One move. Piece ids: 0 = player, i+1 = box i. Nothing is changed unless the whole move works.
function step(L, state, dir, rules = RULES) {
  const s = state.slice(), moves = [], busy = new Set();
  let depth = 0; step.refused = null;
  // The next cell over. A box leaving the slot skips the rest of its room: only the two sides with doors lead out.
  const beside = (e, c, d) => e && L.roomOf[c] >= 0 ? (d === 3 || d === (L.half[L.roomOf[c]] ? 0 : 1) ? EXIT : WALL) : L.nb[c][d];
  function push(e, d) {                       // slide piece e one step in direction d
    if (busy.has(e) || ++depth > 40) return false;
    busy.add(e);
    let from = s[e], t = beside(e, from, d), hops = [], n = 0;
    while (t === EXIT) {                      // out through a door: step off the box that holds this room
      if (e && !rules.takeOut || ++n > 6) { busy.delete(e); return false; }
      const o = L.roomOf[from]; hops.push({ exit: o }); from = s[o + 1]; t = beside(e, from, d);
    }
    const door = e && (d === 3 && L.doors.has(t) ? t : d === 2 && L.doors.has(from) ? from : -1), f = door > 0 && s[L.fnAt[e - 1]];
    if (door > 0 && (!L.plain[e - 1] || d === 2 && fnRead(f)[0].length > 5)) { step.refused = { cell: door, box: e - 1, door: L.plain[e - 1] ? 'big' : 'box' }; busy.delete(e); return false; }
    const to = t === WALL ? -1 : settle(e, t, d, hops);
    busy.delete(e);
    if (to < 0) return false;
    moves.push({ id: e, from: s[e], to, hops, d }); s[e] = to;
    if (door > 0) { const g = d === 3 ? slope(f) : area(f); s[L.fnAt[e - 1]] = g; moves[moves.length - 1].fn = [f, g]; }
    return true;
  }
  function settle(e, t, d, hops) {            // find where e ends up if it heads for cell t
    if (hops.length > 6) return -1;
    if (e && !fits(L, s, e - 1, t, rules)) { step.refused = { cell: t, box: e - 1 }; return -1; }
    const b = at(s, t);
    if (b < 0 || b === 0 && e === 0) return t;                                      // (walking into your own ghost: deeper, same spot)
    if (busy.has(b)) return -1;
    if (push(b, d)) return t;                                                      // 1. it slides
    const full = o => at(s, L.base[o - 1] + 4) >= 0;                               // one box per slot: a full box takes no more
    const up = L.half[b - 1];                                                      // its second door: top, or bottom
    if ((d === 2 || d === (up ? 1 : 0)) && !L.plain[b - 1] && !(e && full(b)) && (rules.ghosts || L.orig[b - 1] === b - 1)) {       // 2. e goes in through its door
      const cell = L.base[b - 1] + (e ? 4 : d === 2 ? 5 : up ? 1 : 7), h = [...hops, { enter: b - 1 }], r = settle(e, cell, d, h);
      if (r >= 0) { hops.splice(0, 99, ...h); return r; }
    }
    if (e && (d === 3 || d === (L.half[e - 1] ? 0 : 1)) && rules.swallow && !L.plain[e - 1] && !full(e)) {                              // 3. e's own door takes it in
      busy.add(b);
      const h = [{ enter: e - 1 }], r = settle(b, L.base[e - 1] + 4, OPP[d], h);
      busy.delete(b);
      if (r >= 0) {
        const was = s[b]; s[b] = r;
        if (!fits(L, s, e - 1, t, rules)) { s[b] = was; step.refused = { cell: t, box: e - 1 }; return -1; }   // its value just changed
        moves.push({ id: b, from: was, to: r, hops: h, d: OPP[d], swallow: true }); return t;
      }
    }
    return -1;
  }
  return push(0, DK.indexOf(dir)) ? { state: s, moves } : null;
}

// The layers starting at box i: a number n for n + 1/…, or { n, half: true } for n + …/2. loop = index the tail repeats from, or -1.
function chain(L, s, i, max = 60) {
  const terms = [], seen = new Map(); let o = L.orig[i], loop = -1, k = 0;
  const counter = [];
  while (terms.length < max) {
    if (L.num[o] === 'k') { k++; terms.push(2 * k); counter.push(terms.length - 1); }
    else {
      if (seen.has(o) && loop < 0) loop = seen.get(o);
      if (loop >= 0 && !counter.length && terms.length > 0 && seen.has(o)) return { terms, loop, counter: false };
      seen.set(o, terms.length); terms.push(L.half[o] ? { n: L.num[o], half: true } : L.num[o]);
    }
    const c = contentOf(L, s, o);
    if (c < 0) return { terms, loop: -1, counter: counter.length > 0, open: !L.plain[o] };   // open: it stops at an empty slot
    o = L.orig[c];
  }
  return { terms, loop: loop < 0 ? 0 : loop, counter: true };
}

// What the layers are worth if nothing comes after the last one.
const whole = t => t.half ? t.n : t;
function evalTerms(t) { let v = whole(t[t.length - 1]); for (let i = t.length - 2; i >= 0; i--) v = t[i].half ? t[i].n + v / 2 : t[i] + 1 / v; return v; }

const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };

// The same, exactly: p/q, and which side it's on if it isn't quite there. One over something flips the side; half of it doesn't.
function ratio(t) {
  const z = whole(t[t.length - 1]); let [p, q, hair] = z === Infinity ? [1, 0, 0] : z === EPS ? [0, 1, 1] : [z, 1, 0];
  for (let i = t.length - 2; i >= 0; i--) {
    if (t[i].half) [p, q] = [2 * t[i].n * q + p, 2 * q];
    else [p, q, hair] = [t[i] * p + q, p, q ? -hair : 1];
    if (!q) hair = 0;
    const g = gcd(p, q) || 1; p /= g; q /= g;
  }
  return { p, q, hair };
}

// Exact value: {v: number, text, frac:[p,q]?}
function valueOf(L, s, i) {
  if (L.fn) return fnValue(L, s, i);
  const { terms, loop, counter, open } = chain(L, s, i);
  if (open) return { v: NaN, text: '?', open };              // an unfinished fraction has no value: no goal or gate takes it
  if (loop < 0 && !counter || terms[terms.length - 1] === Infinity || terms[terms.length - 1] === EPS) {
    const { p, q, hair } = ratio(terms), text = q === 1 ? `${p}` : `${p}/${q}`;
    if (!q) return { v: Infinity, text: '∞' }; if (!p && hair) return { v: EPS, hair, text: 'ε' };
    return { v: p / q, hair, near: hair ? text : undefined, text, frac: q === 1 ? null : [p, q] };   // a hair off is shown as the number itself; only gates care
  }
  if (counter) {
    const v = evalTerms(terms);
    return { v, text: Math.abs(v - Math.E) < 1e-9 ? 'e' : v.toFixed(3) + '…' };
  }
  // Each layer is a fractional linear map, so a loop is one too. It's worth the number that map leaves alone: where you end up by falling in.
  const mat = ts => ts.reduce(([a, b, c, d], t) => t.half ? [a, 2 * (t.n * a + b), c, 2 * (t.n * c + d)] : [a * t + b, a, c * t + d, c], [1, 0, 0, 1]);
  const per = terms.slice(loop), pre = terms.slice(0, loop);
  if (per.every(n => n === 0)) return { v: NaN, text: '?' };
  const [a, b, c, d] = mat(per), [A, B, C, D] = mat(pre);
  if (!c) return d === a ? C ? fin(A, 0, C, 1) : { v: Infinity, text: '∞' } : fin(A * b + B * (d - a), 0, C * b + D * (d - a), 1);
  // y = (P + √N) / R, then x = (A y + B) / (C y + D)
  const P = a - d, N = P * P + 4 * b * c, R = 2 * c;
  const u = A * P + B * R, w = C * P + D * R;
  return fin(u * w - A * C * N, A * w - C * u, w * w - C * C * N, N);
}

function fin(p, q, r, N) { // (p + q√N) / r
  if (!r) return { v: Infinity, text: '∞' };
  let f = 1; for (let k = Math.floor(Math.sqrt(N)); k > 1; k--) if (N % (k * k) === 0) { f = k; break; }
  q *= f; N /= f * f; if (N === 1) { p += q; q = 0; } if (!N) q = 0;
  if (r < 0) { p = -p; q = -q; r = -r; }
  const g = gcd(gcd(p, q), r) || 1; p /= g; q /= g; r /= g;
  const v = (p + q * Math.sqrt(N)) / r;
  if (!q) return { v, text: r === 1 ? `${p}` : `${p}/${r}`, frac: r === 1 ? null : [p, r] };
  if (N === 5 && r === 2 && q === 1 && p === 1) return { v, text: 'φ' };
  if (N === 5 && r === 2 && q === 1 && p === -1) return { v, text: '1/φ' };
  const root = (Math.abs(q) === 1 ? '' : Math.abs(q)) + '√' + N;
  const top = p ? (q > 0 ? `${p}+${root}` : `${p}−${root}`) : (q < 0 ? '−' : '') + root;
  return { v, text: r === 1 ? top : p ? `(${top})/${r}` : `${top}/${r}`, frac: r === 1 ? null : [top, r] };
}

const same = (a, b) => a === b || Math.abs(a - b) < 1e-9;
const goalMet = (L, s, g) => { const b = boxAt(s, g.cell); return b >= 0 && same(valueOf(L, s, b).v, g.value); };
const isWon = (L, s) => L.goals.every(g => goalMet(L, s, g));

// Breadth-first by pushes: all the places the player can stroll to count as one position.
function solve(L, { rules = RULES, limit = 1e6, from = L.start } = {}) {
  const T = L.total + 1, key = L.fn ? (s, p) => p + ' ' + s.slice(1).join(' ') : (s, p) => { let k = p; for (let i = 1; i < s.length; i++) k = k * T + s[i]; return k; };
  const roam = s => {
    const seen = new Map([[s[0], '']]), q = [s], out = []; let low = s[0];
    for (const c of q) for (const d of DK) {
      const r = step(L, c, d, rules); if (!r) continue;
      if (r.moves.length > 1) out.push([r.state, seen.get(c[0]) + d]);
      else if (!seen.has(r.state[0])) { seen.set(r.state[0], seen.get(c[0]) + d); q.push(r.state); if (r.state[0] < low) low = r.state[0]; }
    }
    return [low, out];
  };
  if (isWon(L, from)) return { path: '', states: 1 };
  let [low, out] = roam(from); const seen = new Set([key(from, low)]);
  let q = [{ out, path: null }];
  while (q.length) {
    const nq = [];
    for (const n of q) for (const [s, seg] of n.out) {
      const link = { up: n.path, seg };
      if (isWon(L, s)) { let p = '', c = link; while (c) { p = c.seg + p; c = c.up; } return { path: p, states: seen.size }; }
      const [lo, o] = roam(s), k = key(s, lo); if (seen.has(k)) continue;
      seen.add(k); nq.push({ out: o, path: link });
    }
    if (seen.size > limit) return { path: null, states: seen.size, gaveUp: true };
    q = nq;
  }
  return { path: null, states: seen.size };
}

const HALF = { n: 1, half: true };   // one layer of 1 + …/2
const LEVELS = [
  { name: 'Inside', text: 'Swipe or use arrow keys. White blocks are plain numbers. Put the 2 in the box to make 1 + 1/2.',
    boxes: { A: 1, B: '=2' }, goals: { 1: '3/2' }, on: { A: '1' },
    rows: ['#######', '#.....#', '#A..B@#', '#.....#', '#######'] },
  { name: 'Line up', text: 'Shove a row against a wall and it collapses, left to right.',
    boxes: { A: 1, B: 2, C: '=3' }, goals: { 1: '10/7' },
    rows: ['########', '#......#', '#@AB.C1#', '#......#', '########'] },
  { name: 'Reversed', text: 'Things go in from the right or from below, just like writing a fraction.',
    boxes: { A: '=1', B: 2 }, goals: { 1: '3' },
    rows: ['######', '#1...#', '#....#', '#.AB.#', '#.@..#', '######'] },
  { name: 'Unpack', text: 'Walk in, get behind the 2, and push it out.', needs: 'takeOut',
    boxes: { A: 1, B: '=2' }, goals: { 1: '2' }, in: { B: 'A' }, hint: ['Push it out to the right, or down'],
    rows: ['######', '#1...#', '#.A..#', '#.@..#', '#....#', '######'] },
  { name: 'Full', text: 'A box holds one thing. While its slot is taken, nothing else fits.', needs: 'takeOut',
    boxes: { A: 1, B: 3, C: '=2' }, goals: { 1: '9/7' }, in: { C: 'A' },
    rows: ['######', '#....#', '#@.A.#', '#....#', '#1B..#', '######'] },
  { name: 'Infinity', text: 'Every slot has to be filled. ∞ fills one and adds almost nothing. Goals don’t notice.',
    boxes: { A: 2, I: '=∞' }, goals: { 1: '2' }, terms: { 2: [2, Infinity] },
    rows: ['######', '#....#', '#..I.#', '#1.A@#', '#....#', '######'] },
  { name: 'Make a 1', text: 'You need a plain 1. All you have is one with a slot.',
    boxes: { A: 1, B: 2, I: '=∞' }, goals: { 1: '3' }, terms: { 3: [2, 1, Infinity] },
    rows: ['######', '#...1#', '#.A.@#', '#.IB.#', '#....#', '######'] },
  { name: 'Epsilon', text: 'ε is the smallest number there is. So what is one over it?',
    boxes: { A: 1, E: '=ε' }, goals: { 1: '∞' }, terms: { '∞': [1, EPS] },
    rows: ['######', '#....#', '#..E@#', '#1.A.#', '######'] },
  { name: 'Itself', text: 'The dashed box is a ghost. It isn’t a copy: it is the other box.',
    boxes: { A: 1, a: 'A' }, goals: { 1: 'φ' }, on: { A: '1' },
    rows: ['#######', '#.....#', '#A..a@#', '#.....#', '#######'] },
  { name: 'Root', text: 'Only part of this one repeats.',
    boxes: { A: 1, B: 2, b: 'B' }, goals: { 1: '√2' },
    rows: ['#######', '#..@.1#', '#..b..#', '#..BA.#', '#.....#', '#######'] },
  { name: 'Smuggler', text: 'This gate only takes boxes worth less than 2. The 3 has no chance. Not by itself.', needs: 'takeOut',
    boxes: { A: 1, B: '=3' }, goals: { 1: '3' }, hint: ['At the gate', 1, 3], terms: { 3: [3] }, gates: { '<': '<2' },
    rows: ['#########', '#...#1..#', '#@AB<...#', '#...#...#', '#########'] },
  { name: 'Too light', text: 'This one only takes boxes worth more than 3/2. Yours has to grow.', needs: 'takeOut',
    boxes: { A: 1, a: 'A', I: '=∞' }, goals: { 1: 'φ' }, in: { I: 'A' }, gates: { '>': '>3/2' },
    rows: ['#########', '#.#.#...#', '#.A.>...#', '#.a@#...#', '#...#1..#', '#########'] },
  { name: 'Overflow', text: 'Get ε past a gate that wants more than 3.', needs: 'takeOut',
    boxes: { Z: '=ε', B: 3 }, goals: { 1: 'ε' }, hint: ['At the gate', 3, EPS], gates: { '>': '>3' },
    rows: ['#########', '#...#1..#', '#@Z.>...#', '#.B.#...#', '#...#...#', '#########'] },
  { name: 'Hair over', text: 'It has to be more than 2 here, and still count as 2 there. A goal won’t notice a hair. A gate will.',
    boxes: { A: 2, I: '=∞' }, goals: { 1: '2' }, terms: { 2: [2, Infinity] }, gates: { '>': '>2' },
    rows: ['#########', '#.@.#...#', '#.AI>...#', '#...#...#', '#...#..1#', '#########'] },
  { name: 'Hair under', text: 'Now it has to be less than 2, and still count as 2.',
    boxes: { A: 1, B: 1, I: '=∞' }, goals: { 1: '2' }, terms: { 2: [1, 1, Infinity] }, gates: { '<': '<2' },
    rows: ['#########', '#...#1..#', '#.AI<..##', '#.B.#...#', '#.@.#...#', '#########'] },
  { name: 'At a distance', text: 'The box is sealed in. Its ghost isn’t.', needs: 'ghosts',
    boxes: { A: 1, B: '=2', a: 'A' }, goals: { 1: '3/2' }, on: { A: '1' },
    rows: ['######', '#....#', '#aB..#', '#@#..#', '######', '###A##', '######'] },
  { name: 'Doorway', text: 'Go in through the ghost, and you’ll leave through its box.', needs: 'ghosts',
    boxes: { A: 1, B: '=2', a: 'A' }, goals: { 1: '3/2' },
    rows: ['#########', '#.@#1.B.#', '#.a#....#', '#..#..A.#', '#..#....#', '#########'] },
  { name: 'Two rooms', text: 'Finish it before you follow it.', needs: 'ghosts',
    boxes: { A: 1, B: 2, a: 'A', b: 'B' }, goals: { 1: '√2' },
    rows: ['#########', '#.b.#...#', '#.aB#.A.#', '#..@#1..#', '#########'] },
  { name: 'Disguise', text: 'Only boxes over 8/5 get through, but you need 3/2 on the other side.', needs: 'takeOut',
    boxes: { A: 1, a: 'A', B: '=2' }, goals: { 1: '3/2' }, gates: { '>': '>8/5' },
    rows: ['#########', '#...#...#', '#.A.>B.1#', '#.a.#...#', '#.@.#...#', '#########'] },
  { name: 'Squeeze', text: 'Above 3/2 and below 2. Only one arrangement fits.', needs: 'takeOut',
    boxes: { A: 1, B: 1, C: '=2' }, goals: { 1: '2' }, hint: ['At the gates', 1, 1, 2], gates: { '>': '>3/2', '<': '<2' },
    rows: ['##########', '#...##.1.#', '#.AC><...#', '#.B.##...#', '#@..##...#', '##########'] },
  { name: 'Shared', text: 'One answer is part of the other.',
    boxes: { A: 1, B: 1, C: '=2', a: 'A' }, goals: { 1: '3/2', 2: '5/3' },
    rows: ['#######', '#...2.#', '#.B.a.#', '#.@.A.#', '#..C.1#', '#######'] },
  { name: 'Round trip', text: 'Small enough to leave. Big enough to come back.', needs: 'takeOut',
    boxes: { A: 1, I: '=∞' }, goals: { 1: '∞' }, hint: ['On the way out', 1, Infinity], gates: { '<': '<2', '>': '>3' },
    rows: ['#########', '#.@.#...#', '#...<...#', '#.AI#...#', '#...#...#', '#####...#', '#...#...#', '#...>...#', '#1..#...#', '#########'] },
  { name: 'Long loop', text: 'This time it takes two boxes to go around.',
    boxes: { A: 1, B: 1, C: 2, b: 'B' }, goals: { 1: '√3' },
    rows: ['#######', '##.BC1#', '#.....#', '##..A@#', '#.b...#', '#.....#', '#######'] },
  { name: 'Archimedes', text: 'He proved π fits between these two gates. Find something else that does.',
    loose: '<', boxes: { A: 3, B: 7, C: '=16' }, goals: { 1: 'π' }, gates: { '>': '>223/71', '<': '<22/7' },
    rows: ['##########', '#....##..#', '#.A..><.1#', '#@CB.##..#', '#....##..#', '##########'] },
  // Halves, 1 + slot/2: an ascending continued fraction, which grows on top of the bar.
  { name: 'Still 2', text: 'This box is 1 plus half of what’s inside. The slot is on top now, so the door is, too.',
    boxes: { H: 'h1', B: '=2' }, goals: { 1: '2' }, on: { H: '1' }, terms: { 2: [HALF, 2] },
    rows: ['#####', '#.@.#', '#.B.#', '#...#', '#.H.#', '#####'] },
  { name: 'Halfway', text: 'From 1, this box takes you halfway to 2. Go halfway again.',
    boxes: { H: 'h1', G: 'h1', B: '=1' }, goals: { 1: '7/4' }, terms: { '7/4': [HALF, HALF, 1] },
    rows: ['######', '#..B1#', '#@...#', '#.H.G#', '#....#', '######'] },
  { name: 'Forever', text: 'Halfway, then halfway again. What if you never stop?', endless: true,
    boxes: { H: 'h1', h: 'H' }, goals: { 1: '2' }, terms: { 2: [HALF, HALF, HALF, HALF] },
    rows: ['######', '#1#..#', '#..h.#', '#..H.#', '#...@#', '######'] },
  { name: 'Same side', text: 'Half of a hair is still a hair, and it stays on the same side.',
    boxes: { H: 'h1', A: 1, I: '=∞' }, goals: { 1: '3/2' }, terms: { '3/2': [HALF, 1, Infinity] }, gates: { '>': '>3/2' },
    rows: ['##########', '#....#...#', '#.H.I>..1#', '#.@A.#...#', '#....#...#', '##########'] },
  { name: 'Both sides', text: 'Over 1 to get out. Under 1 to get back in. Same three blocks.',
    boxes: { Z: 0, A: 1, I: '=∞' }, goals: { 1: '1' }, terms: { 1: [0, 1, Infinity] }, gates: { '<': '>1', '>': '<1' },
    rows: ['#########', '#..##...#', '#..A<..##', '#@ZI#...#', '#...#...#', '#####..##', '#...#...#', '#..1>...#', '#...##..#', '#########'] },
  { name: 'Spell it', text: 'The +2 box grows by 2 every time you pass through it. Write it out, then shove.',
    boxes: { A: 2, B: 1, K: 'k', C: 1, b: 'B' }, goals: { 1: 'e' },
    path: 'DRRUUULLLDURRDRDLUULLDRURDLLLLLDRRRRR',
    rows: ['#########', '#.......#', '#...Kb..#', '#.AB.@C1#', '#.......#', '#########'] },
];
const MAIN = LEVELS.length;      // the game: continued fractions, below the bar and above it

// Extras: boxes and doors for functions. Not in the game, but `mount(element, { level: 'Taylor' })` still opens them.
LEVELS.push(
  // Functions. '|' is a door: pushed right a block becomes its slope, pushed left its area.
  { name: 'Slope', text: 'This door takes the slope of what you push through. The slope of x² is 2x.', fn: true, hint: ['Straight through, to the right'],
    boxes: { A: '=x²' }, goals: { 1: '2x' },
    rows: ['#######', '#..#..#', '#@A|..#', '#..#.1#', '#######'] },
  { name: 'Area', text: 'The other way, it takes the area under the curve, counted from 0.', fn: true, hint: ['Get behind it and push left'],
    boxes: { A: '=2x' }, goals: { 1: 'x²' },
    rows: ['########', '#..#...#', '#..|A..#', '#1@#...#', '########'] },
  { name: 'Lost', text: 'The slope only knows how steep it is, not how high.', fn: true, hint: ['x² + 1 → 2x → x²'],
    boxes: { A: '=x² + 1' }, goals: { 1: 'x²' },
    rows: ['#########', '#..1#...#', '#..A|...#', '#..@#...#', '#########'] },
  { name: 'Twice', text: 'Take the slope, then take it again. There’s another way back.', fn: true, hint: ['x² → 2x → 2'],
    boxes: { A: '=x²' }, goals: { 1: '2' },
    rows: ['#########', '#...#...#', '#...|...#', '#.A###1.#', '#..@....#', '#...#...#', '#########'] },
  { name: 'Unmoved', text: 'eˣ is its own slope, so going right does nothing. Going left does.', fn: true, hint: ['The area of eˣ, from 0, is eˣ − 1'],
    boxes: { A: '=eˣ' }, goals: { 1: 'eˣ − 1' },
    rows: ['#########', '#1..#...#', '##A@|...#', '#...#...#', '#.......#', '#########'] },
  { name: 'Add one', text: 'This box takes the area of what’s inside, then adds 1. It has a door built in.', fn: true, hint: ['1 + ∫ 2x = x² + 1'],
    boxes: { T: '1+∫', A: '=x²' }, goals: { 1: 'x² + 1' },
    rows: ['#########', '#...#...#', '#.A@|.T.#', '#...#..1#', '#########'] },
  { name: 'New constant', text: 'Trade the 3 for a 1.', fn: true, hint: ['x² + 3 → 2x, then 1 + ∫ 2x'],
    boxes: { T: '1+∫', A: '=x² + 3' }, goals: { 1: 'x² + 1' },
    rows: ['#########', '#...#...#', '#...|...#', '#@A.#...#', '#1T.....#', '#########'] },
  { name: 'Taylor', text: 'What is 1 plus its own area? Every time around adds one more piece.', fn: true, hint: ['Put the box inside itself'],
    boxes: { T: '1+∫', t: 'T' }, goals: { 1: 'eˣ' },
    rows: ['#######', '#.1..@#', '#..Tt.#', '#.....#', '#######'] },
  { name: 'Waves', text: 'One box is the area of the other. The other is 1 minus the area of the first.', fn: true, hint: ['1 − ∫ ∫ of itself'],
    boxes: { C: '1−∫', S: '∫', c: 'C' }, goals: { 1: 'cos x' },
    rows: ['#######', '#....##', '#.c...#', '#..@S.#', '#.C..1#', '#######'] },
);

// kit: canvas drawing in the same style as kit.css. No dependencies. All sizes are in CSS pixels.
// Call Kit.dpr = … after you scale your canvas, so lines and textures land on real screen pixels.
// `root` is any element that can see kit.css's variables.
const makeKit = (root = document.documentElement) => {
  const css = getComputedStyle(root), C = {};
  for (const k of ['bg', 'floor', 'raise', 'line', 'edge', 'mute', 'ink', 'amber', 'green', 'red', 'blue']) C[k] = css.getPropertyValue('--' + k).trim();
  const PIXEL = css.getPropertyValue('--pixel'), MONO = css.getPropertyValue('--mono'), [GRID, CAP, STRONG] = ['--grid', '--cap', '--strong'].map(k => +css.getPropertyValue(k));
  let dpr = 1;
  const snap = v => Math.round(v * dpr) / dpr, hair = (w = 1) => Math.max(1, Math.round(w * dpr)) / dpr;

  // 1-bit textures on an 8 x 8 tile. They tell things apart, so color never has to.
  const TEX = {
    solid: () => true, scan: (x, y) => y % 2 === 0, hatch: (x, y) => (x + y) % 4 === 0, grid: (x, y) => x % 4 === 0 || y % 4 === 0,
    cross: (x, y) => (x + y) % 4 === 0 || (x - y + 8) % 4 === 0, dots: (x, y) => x % 4 === (y % 4 === 0 ? 0 : 2) && y % 2 === 0,
    brick: (x, y) => y % 4 === 0 || (x + (y & 4)) % 8 === 0, bars: (x, y) => x % 2 === 0, check: (x, y) => (x + y) % 2 === 0,
  };
  // Ordered (Bayer) dither: how this style does shading, light, fog and every fade.
  const BAYER = Array.from({ length: 64 }, (_, i) => { let x = i & 7, y = i >> 3, v = 0; for (let b = 0; b < 3; b++) { v = v << 2 | ((x ^ y) & 1) << 1 | y & 1; x >>= 1; y >>= 1; } return v; });

  const cache = new Map();
  function tile(g, id, test, color, p) {
    const key = id + color + p; if (cache.has(key)) return cache.get(key);
    const c = document.createElement('canvas'); c.width = c.height = 8 * p; const q = c.getContext('2d'); q.fillStyle = color;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if (test(x, y)) q.fillRect(x * p, y * p, p, p);
    const pat = g.createPattern(c, 'repeat'); cache.set(key, pat); return pat;
  }
  function fill(g, pat, x, y, w, h, ox, oy) {
    pat.setTransform(new DOMMatrix([1 / dpr, 0, 0, 1 / dpr, snap(ox), snap(oy)])); g.fillStyle = pat; g.fillRect(snap(x), snap(y), snap(x + w) - snap(x), snap(y + h) - snap(y));
  }
  const dots = px => Math.min(32, Math.max(1, Math.round(px * dpr)));

  return {
    C, PIXEL, MONO, snap, hair, get dpr() { return dpr; }, set dpr(v) { dpr = v; },

    // Fill a rectangle with a texture. px = size of one texture pixel. ox, oy = where the pattern starts, so it moves with its owner.
    texture(g, name, x, y, w, h, { color = C.ink, px = 1, ox = x, oy = y } = {}) { const p = dots(px); fill(g, tile(g, name, TEX[name], color, p), x, y, w, h, ox, oy); },

    // Fill a rectangle with `amount` (0 to 1) of a color, as dither.
    dither(g, x, y, w, h, amount, { color = C.bg, px = 2, ox = 0, oy = 0 } = {}) {
      const n = Math.round(Math.min(1, Math.max(0, amount)) * 64), p = dots(px); if (n) fill(g, tile(g, 'b' + n, (a, b) => BAYER[b * 8 + a] < n, color, p), x, y, w, h, ox, oy);
    },

    // Text centred on x, y by its capitals. Big text snaps to sizes where every font pixel is a whole number of screen pixels.
    text(g, str, x, y, size, { color = C.ink, max = 0, font = PIXEL, weight = 400, crisp = false } = {}) {
      const set = s => { g.font = `${weight} ${s}px ${font}`; return g.measureText(str).width; };
      let w = set(size); if (max && w > max) w = set(size *= max / w);
      const k = GRID && Math.floor(size * dpr / GRID + .3); if (crisp && k >= 1) w = set(size = k * GRID / dpr);
      g.fillStyle = color; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
      const a = x - w / 2, b = y + size * CAP / 2; g.fillText(str, crisp ? snap(a) : a, crisp ? snap(b) : b); return w;
    },

    // A curve y = f(x) for x from -range to range, drawn in square pixels. Both axes have the same scale.
    plot(g, f, x, y, w, h, { color = C.ink, axis, px = 2, range = 3.3 } = {}) {
      const p = Math.max(1, Math.round(px * dpr)) / dpr, n = Math.floor(w / p), k = w / 2 / range, my = y + h / 2, L = snap(x), T = snap(y); let last = null;
      if (axis) { g.fillStyle = axis; g.fillRect(L, snap(my), n * p, 1 / dpr); g.fillRect(snap(x + w / 2), T, 1 / dpr, h); }
      g.fillStyle = color;
      for (let i = 0; i < n; i++) {
        const v = Math.round((my - f(((i + .5) / n * 2 - 1) * range) * k - T) / p), a = last === null || Math.abs(v - last) < 2 ? v : v > last ? last + 1 : last - 1; last = v;   // fill in steep parts
        const t = Math.max(0, Math.min(a, v)), b = Math.min(Math.floor(h / p) - 1, Math.max(a, v)); if (b >= t) g.fillRect(L + i * p, T + t * p, p, (b - t + 1) * p);
      }
    },

    // An outline that stays inside its rectangle.
    frame(g, x, y, w, h, { color = C.ink, line = 1, dash } = {}) {
      const l = hair(line), a = snap(x), b = snap(y); g.save(); g.strokeStyle = color; g.lineWidth = l; if (dash) g.setLineDash(dash);
      g.strokeRect(a + l / 2, b + l / 2, snap(x + w) - a - l, snap(y + h) - b - l); g.restore();
    },
    line(g, x1, y1, x2, y2, { color = C.edge, line = 1 } = {}) {   // horizontal or vertical
      const l = hair(line); g.fillStyle = color; g.fillRect(snap(Math.min(x1, x2)) - (x1 === x2 ? l / 2 : 0), snap(Math.min(y1, y2)) - (y1 === y2 ? l / 2 : 0), x1 === x2 ? l : Math.abs(x2 - x1), y1 === y2 ? l : Math.abs(y2 - y1));
    },
    // The little + where grid lines would meet.
    plus(g, x, y, r = 4, { color = C.line, line = 1 } = {}) { const l = hair(line), a = snap(x), b = snap(y); g.fillStyle = color; g.fillRect(a - r, b, r * 2 + l, l); g.fillRect(a, b - r, l, r * 2 + l); },

    // Corner brackets: "this spot matters". Goals, targets, selections.
    brackets(g, x, y, s, { color = C.ink, line = 2, len = .24 } = {}) {
      const l = hair(line), n = s * len, a = snap(x), b = snap(y), c = snap(x + s), d = snap(y + s); g.fillStyle = color;
      for (const [u, v, i, j] of [[a, b, 1, 1], [c, b, -1, 1], [a, d, 1, -1], [c, d, -1, -1]]) { g.fillRect(i > 0 ? u : u - n, j > 0 ? v : v - l, n, l); g.fillRect(i > 0 ? u : u - l, j > 0 ? v : v - n, l, n); }
    },

    // You. In every game: the one round thing, looking where it's headed. dir = [dx, dy]; stretch lengthens it along dir.
    player(g, cx, cy, s, dir = [0, -1], { color = C.ink, eye = C.bg, stretch = 0, crisp = false } = {}) {
      const N = 14, len = Math.hypot(...dir) || 1, dx = dir[0] / len, dy = dir[1] / len, k = Math.abs(dx) > Math.abs(dy) ? 1 : -1; let p = s * .66 / N;
      if (crisp && !stretch) { p = Math.max(1, Math.round(p * dpr)) / dpr; cx = snap(cx - p * N / 2) + p * N / 2; cy = snap(cy - p * N / 2) + p * N / 2; }
      g.save(); g.translate(cx, cy); g.scale(1 + stretch * k, 1 - stretch * k); g.translate(-p * N / 2, -p * N / 2);
      g.fillStyle = color; g.beginPath(); for (let y = 0; y < N; y++) { const w = Math.floor(Math.sqrt(47 - (y - 6.5) ** 2) + .5); g.rect((7 - w) * p, y * p, w * 2 * p, p); } g.fill();
      if (p * dpr >= .9) { const ex = Math.round(dx * 2), ey = Math.round(dy * 2) - (Math.abs(dy) < .5 ? 1 : 0); g.fillStyle = eye; g.fillRect((4 + ex) * p, (5 + ey) * p, 2 * p, 4 * p); g.fillRect((8 + ex) * p, (5 + ey) * p, 2 * p, 4 * p); }
      g.restore();
    },

    // A curved dashed wire between two points: these two are connected. bow = how far it swings out, as a share of its length.
    wire(g, x1, y1, x2, y2, { color = C.mute, px = 2, bow = .3, max = Infinity } = {}) {
      const len = Math.hypot(x2 - x1, y2 - y1) || 1, b = Math.min(len * bow, max), w = hair(px); g.save(); g.strokeStyle = color; g.lineWidth = w; g.setLineDash([w * 2.5, w * 2.5]);
      g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo((x1 + x2) / 2 - (y2 - y1) / len * b, (y1 + y2) / 2 + (x2 - x1) / len * b, x2, y2); g.stroke(); g.restore();
    },

    // A solid label sitting on y. Returns its height.
    tag(g, str, cx, y, { size = 13, bg = C.ink, color = C.bg, left = 0, right = Infinity } = {}) {
      g.font = `${STRONG} ${size}px ${MONO}`; const w = Math.ceil(g.measureText(str).width + size * .8), h = Math.round(size * 1.45), x = snap(Math.min(Math.max(cx - w / 2, left), right - w)), t = snap(y - h);
      g.fillStyle = C.bg; g.fillRect(x - 1, t - 1, w + 2, h + 2); g.fillStyle = bg; g.fillRect(x, t, w, h); this.text(g, str, x + w / 2, t + h / 2, size, { color, font: MONO, weight: STRONG }); return h;
    },

    // Square debris. age goes 0 to 1; the same seed always flies the same way.
    burst(g, x, y, r, age, { color = C.ink, n = 12, px = 3, seed = 1 } = {}) {
      if (age <= 0 || age >= 1) return; g.fillStyle = color; const e = 1 - (1 - age) ** 3;
      for (let i = 0; i < n; i++) { const q = Math.sin((i + seed) * 91.7) * 43758.5, f = q - Math.floor(q), a = (i + f) / n * 6.283, d = r * (.35 + .65 * f) * e, z = hair(px * (1 - age)); g.fillRect(snap(x + Math.cos(a) * d - z / 2), snap(y + Math.sin(a) * d - z / 2), z, z); }
    },
  };
};

const CSS_TEXT = "/* kit: a black-and-white, terminal-flavored look for small games. Rules are in STYLE.md. */\n\n:root, :host {\n  color-scheme: dark;\n  /* Surfaces and lines */\n  --bg: #000; --floor: #111; --raise: #1a1a1a; --line: #2e2e2e; --edge: #5e5e5e;\n  /* Text */\n  --mute: #a1a1a1; --ink: #ededed;\n  /* State. Never used to tell two things apart, only to say what is going on. */\n  --amber: #ffb224; --green: #62c073; --red: #ff6166; --blue: #52a8ff;\n\n  --mono: \"Geist Mono\", \"Pixel Extra\", ui-monospace, Menlo, monospace;\n  --pixel: \"Geist Pixel\", \"Pixel Extra\", \"Geist Mono\", ui-monospace, monospace;\n  --you: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14' shape-rendering='crispEdges'%3E%3Cpath d='M5 0h4v1h-4zM3 1h8v1h-8zM2 2h10v1h-10zM1 3h3v1h-3zM6 3h2v1h-2zM10 3h3v1h-3zM1 4h3v1h-3zM6 4h2v1h-2zM10 4h3v1h-3zM0 5h4v1h-4zM6 5h2v1h-2zM10 5h4v1h-4zM0 6h4v1h-4zM6 6h2v1h-2zM10 6h4v1h-4zM0 7h14v1h-14zM0 8h14v1h-14zM1 9h12v1h-12zM1 10h12v1h-12zM2 11h10v1h-10zM3 12h8v1h-8zM5 13h4v1h-4z'/%3E%3C/svg%3E\");\n  /* Geist Pixel is drawn on a grid of 26.316 pixels per em. Only these sizes land on the screen's own pixels. */\n  /* What the canvas needs to know about --pixel: its capital height and that grid, per em. For a font without a grid, --grid: 0. */\n  --cap: .722; --grid: 26.316; --strong: 600;\n  --px1: 26.316px; --px2: 52.632px; --px3: 78.947px; --px6: 157.895px;\n}\n* { box-sizing: border-box; margin: 0; }\nhtml, .k-app {\n  -webkit-tap-highlight-color: transparent; -webkit-text-size-adjust: 100%; overscroll-behavior: none;\n  background: var(--bg); color: var(--ink); font: 400 14px/1.5 var(--mono);\n}\n.k-pixel { font-family: var(--pixel); font-weight: 400; font-size: var(--px1); line-height: 1; }\n\n/* A frame of rows split by hairlines, with a + wherever two lines meet. */\n.k-frame { position: relative; border: solid var(--line); border-width: 0 1px 1px; }\n.k-row { position: relative; border-top: 1px solid var(--line); min-width: 0; }\n.k-frame::before, .k-frame::after, .k-row::before, .k-row::after {\n  content: \"\"; position: absolute; width: 9px; height: 9px; z-index: 1; pointer-events: none;\n  background: linear-gradient(var(--mute), var(--mute)) center / 9px 1px no-repeat, linear-gradient(var(--mute), var(--mute)) center / 1px 9px no-repeat;\n}\n.k-row::before, .k-row::after { top: -5px; }\n.k-frame::before, .k-frame::after { bottom: -5px; }\n.k-row::before, .k-frame::before { left: -5px; }\n.k-row::after, .k-frame::after { right: -5px; }\n\nbutton {\n  font: 500 14px/1 var(--mono); color: inherit; background: none; border: 0; border-radius: 0; padding: 0 12px;\n  min-height: 48px; min-width: 44px; cursor: pointer;\n  touch-action: manipulation; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none;\n}\nbutton:active:not(:disabled) { background: var(--ink); color: var(--bg); }\nbutton:disabled { color: var(--edge); cursor: default; }\nbutton:focus-visible { outline: 2px solid var(--blue); outline-offset: -2px; }\n@media (hover: hover) and (pointer: fine) { button:hover:not(:disabled, :active) { background: var(--raise); } }\n\n/* A row of equal buttons. <kbd> shows only where there is likely a keyboard. */\n.k-keys { display: flex; }\n.k-keys > button { flex: 1; white-space: nowrap; }\n.k-keys > button + button { border-left: 1px solid var(--line); }\nkbd { font: inherit; color: var(--mute); margin-left: .8ch; }\nbutton:active:not(:disabled) kbd, button:disabled kbd { color: inherit; }\n@media not ((hover: hover) and (pointer: fine)) { kbd { display: none; } }\n\n/* (you) / 08 Title */\n.k-path { display: flex; align-items: center; gap: 10px; min-width: 0; font-weight: 500; font-size: 15px; white-space: nowrap; }\n.k-path i { width: 1px; height: 20px; background: var(--edge); transform: rotate(20deg); flex: none; }\n/* The player as an icon: the same 14 x 14 sprite as Kit.player, so use multiples of 14px. */\n.k-you { display: inline-block; width: 14px; height: 14px; flex: none; background: currentColor; -webkit-mask: var(--you) center / contain no-repeat; mask: var(--you) center / contain no-repeat; }\n\n/* A listing, like `ls`. */\n.k-list { list-style: none; padding: 0; }\n.k-list button { display: flex; align-items: center; gap: 1.5ch; width: 100%; text-align: left; border-bottom: 1px solid var(--line); }\n.k-list .grow { flex: 1; }\n.k-ok { color: var(--green); } .k-dim { color: var(--mute); }\nbutton:active .k-ok, button:active .k-dim { color: inherit; }\n.k-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }\n:host { all: initial; display: block; }\n/* The game fills whatever element it's mounted in, and sizes itself by that element, not the window. */\n.k-app { position: relative; height: 100%; container: game / size; overflow: clip; outline: 0; }\n.k-app.active:not(.alone)::after { content: \"\"; position: absolute; inset: 0; z-index: 3; border: 2px solid var(--blue); pointer-events: none; }\n/* While a game is active its board takes swipes. The rest of it still scrolls the page. */\n.k-app.active #text, .k-app.active #panel { pointer-events: auto; }\n.k-app:not(.active, .page) canvas { touch-action: auto; }\ncanvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; }\n#ui {\n  height: 100%; pointer-events: none; max-width: 760px; margin: 0 auto;\n  padding: calc(var(--safe-top, 0px) + 12px) calc(var(--safe-right, 0px) + 12px) calc(var(--safe-bottom, 0px) + 12px) calc(var(--safe-left, 0px) + 12px);\n}\n#big.low { place-items: end center; padding: 0 0 calc(var(--safe-bottom, 0px) + 7cqh); }\n#ui.away { visibility: hidden; }\n#ui button { pointer-events: auto; }\n.k-frame { height: 100%; display: grid; grid-template: auto auto minmax(0,1fr) auto auto / minmax(0,1fr); }\n#bar { display: flex; }\n#menu { flex: 1; justify-content: flex-start; text-align: left; overflow: hidden; }\n#bar > button + button { border-left: 1px solid var(--line); }\n#bar svg { display: block; margin: auto; width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.6; }\n@container game (max-width: 400px) { #menu { gap: 8px; } }\n@container game (max-width: 360px) { #menu { gap: 7px; padding: 0 8px; font-size: 13px; } #menu .k-you, #menu i { display: none; } #tools kbd { display: none; } }\n#text { color: var(--mute); padding: 10px 12px; min-height: 63px; text-wrap: pretty; }\n#panel { height: clamp(112px, 20cqh, 168px); display: flex; align-items: center; justify-content: center; overflow: clip; overflow-clip-margin: 6px; }\n#eq { display: flex; align-items: center; gap: .5em; padding: 12px; font: 400 20px/1.2 var(--pixel); white-space: nowrap; transform-origin: center; }\n#eq .cf { display: inline-flex; align-items: flex-start; gap: .3em; }\n#eq .plus { line-height: 1.4; }\n#eq .fr { display: inline-flex; flex-direction: column; align-items: center; font-size: .94em; }\n#eq .fr > .one { line-height: 1.35; }\n#eq .fr > .den { border-top: 1px solid var(--ink); padding: .25em .15em 0; }\n#eq .up { align-items: flex-end; } #eq .up > .fr > .den { border-top: 0; border-bottom: 1px solid var(--ink); padding: 0 .15em .25em; }\n#eq .n { display: inline-block; min-width: 1.4em; padding: 0 .3em; line-height: 1.4; text-align: center; box-shadow: inset 0 0 0 1px var(--mute); }\n#eq .plain { background: var(--ink); color: var(--bg); box-shadow: none; }\n#eq .none { box-shadow: none; outline: 1px dashed var(--ink); outline-offset: -1px; }\n#eq .res { font-size: var(--px1); }\n#eq .dec { font: 400 14px/1 var(--mono); color: var(--mute); }\n.sf { display: inline-flex; flex-direction: column; text-align: center; vertical-align: middle; line-height: 1.1; }\n.sf > :first-child { border-bottom: max(1px, .05em) solid; }\n#eq .gap { width: 1em; }\n#hint.sure { color: var(--amber); }\n#count { color: var(--mute); margin-left: .8ch; } #undo:active #count { color: inherit; }\n\n#big { position: absolute; inset: 0; display: grid; place-items: start center; padding-top: calc(var(--safe-top, 0px) + 7cqh); pointer-events: none; opacity: 0; font: 400 var(--px3)/1 var(--pixel); font-variation-settings: \"ELSH\" var(--shape, 1); }\n#eq .fx { display: inline-flex; align-items: center; gap: .3em; padding: .22em .4em; box-shadow: inset 0 0 0 1px var(--mute); }\n#eq .fx .fx { font-size: .86em; }\n#big.fn { font-size: var(--px1); line-height: 1.3; text-align: center; }\n#big.fn > span { max-width: 92cqw; padding: 12px 16px; }\n.plot { display: block; width: min(60cqw, 300px, 66cqh); margin: 0 auto 10px; fill: none; stroke: var(--ink); stroke-width: 1.1; }\n.plot .axis { stroke: var(--line); stroke-width: .4; }\n.plot .goal { stroke: var(--mute); stroke-width: .7; stroke-dasharray: 1.6 1.6; }\n#big > span { background: var(--bg); border: 1px solid var(--ink); padding: .16em .3em; }\n@container game (min-width: 800px) and (min-height: 700px) { #big { font-size: var(--px6); } }\n\n#levels { position: absolute; inset: 0; z-index: 2; background: var(--bg); overflow-y: auto; overscroll-behavior: contain;\n  padding: calc(var(--safe-top, 0px) + 12px) calc(var(--safe-right, 0px) + 12px) calc(var(--safe-bottom, 0px) + 24px) calc(var(--safe-left, 0px) + 12px); }\n#levels[hidden] { display: none; }\n#levels .k-frame { display: block; height: auto; max-width: 736px; margin: 0 auto; }\n#levels .top { display: flex; align-items: center; justify-content: space-between; padding-left: 12px; }\n#levels h2 { font: 400 var(--px2)/1 var(--pixel); padding: 24px 12px 16px; }\n#levels p { color: var(--mute); padding: 0 12px 20px; max-width: 62ch; text-wrap: pretty; }\n#levels .k-you { margin-left: 1.2ch; vertical-align: -2px; }\n@container game (min-width: 700px) { #levels ol { display: grid; grid-template: repeat(15, auto) / 1fr 1fr; grid-auto-flow: column; } #levels li:nth-child(-n+15) { border-right: 1px solid var(--line); } }\n#levels li:last-child button { border-bottom: 0; }\n\n@container game (orientation: landscape) and (max-height: 520px) {\n  .k-app:not(.embed) {\n    #ui { max-width: none; }\n    #ui .k-frame { grid-template: auto auto minmax(0,1fr) auto / minmax(0,1.2fr) minmax(0,1fr); }\n    #stage { grid-row: 1 / -1; grid-column: 1; border-right: 1px solid var(--line); }\n    #bar, #text, #panel, #tools { grid-column: 2; }\n    #panel { height: auto; } #tools button { padding: 0 6px; font-size: 13px; }\n  }\n}\n/* One level inside an article: the board, the sum and the buttons. */\n.embed {\n  #bar, #text { display: none; }\n  #ui { padding: 0; max-width: none; }\n  .k-frame { border: 0; grid-template: minmax(0,1fr) auto auto / minmax(0,1fr); }\n  .k-frame::before, .k-frame::after, .k-row::before, .k-row::after { content: none; }\n  #stage { border-top: 0; }\n  #panel { height: 112px; }\n  #big { font-size: var(--px2); padding-top: 16px; }\n  #big.low { padding: 0 0 16px; }\n  #big.fn { font-size: 18px; }\n}\n";
const MARKUP = "<canvas id=\"c\" aria-label=\"Game board. Use the arrow keys to move.\" role=\"img\"></canvas>\n<div id=\"ui\"><div class=\"k-frame\">\n  <nav id=\"bar\" class=\"k-row\">\n    <button id=\"menu\" class=\"k-path\"></button>\n    <button id=\"prev\" aria-label=\"Previous level\"><svg viewBox=\"0 0 20 20\"><path d=\"M17 10H4M9 5l-5 5 5 5\"/></svg></button>\n    <button id=\"next\" aria-label=\"Next level\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 10h13M11 5l5 5-5 5\"/></svg></button>\n    <button id=\"mute\" aria-label=\"Sound\" aria-pressed=\"true\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 8v4h3l4 4V4L6 8z\"/><path id=\"wave\" d=\"M13 7.5v5M16 5v10\"/></svg></button>\n  </nav>\n  <p id=\"text\" class=\"k-row\"></p>\n  <div id=\"stage\" class=\"k-row\"></div>\n  <div id=\"panel\" class=\"k-row\"><div id=\"eq\" aria-hidden=\"true\"></div></div>\n  <div id=\"tools\" class=\"k-row k-keys\">\n    <button id=\"undo\">undo<span id=\"count\"></span><kbd>z</kbd></button>\n    <button id=\"reset\">restart<kbd>r</kbd></button>\n    <button id=\"hint\" aria-pressed=\"false\">show hint<kbd>g</kbd></button>\n  </div>\n</div></div>\n<div id=\"big\" aria-hidden=\"true\"><span></span></div>\n<section id=\"levels\" hidden aria-label=\"Levels\"><div class=\"k-frame\">\n  <div class=\"top k-row\"><span id=\"solved\"></span><button id=\"close\" aria-label=\"Close levels\">close<kbd>esc</kbd></button></div>\n  <div class=\"k-row\"><h2 id=\"lt\">Vinculum</h2><p id=\"lp\"></p></div><ol class=\"k-list k-row\"></ol>\n</div></section>\n<div class=\"k-sr\" aria-live=\"polite\" id=\"live\"></div>\n";
// Mounts the game in an element and keeps to it: its own styles (in a shadow root), its own size, and keys only while it's the active one.
// The active game is the one nearest the middle of the window, once scrolling settles. It has a border.
//   mount(element, { level: 'Smuggler' })   just that level, silent and without the header
//   mount(element)                          the whole game
//   page: true                              it owns the page: keys always work, and the level is in the URL
//   font: 'Iosevka', cap: .735              use this font for everything, with its capital height per em. The page has to load it
// Returns { destroy, … }.

// Shared by every game on the page, so a level solved in one is solved in all of them. Saved by level name.
const progress = {
  done: new Set(), sound: true, loaded: false, games: new Set(),
  load() {
    if (this.loaded) return; this.loaded = true;
    try {
      const names = JSON.parse(localStorage.vinculum4 || '[]'); LEVELS.forEach((l, i) => { if (names.includes(l.name)) this.done.add(i); });
      this.sound = localStorage.vinculumMute !== '1';
    } catch {}
  },
  save() { try { localStorage.vinculum4 = JSON.stringify([...this.done].map(i => LEVELS[i].name)); localStorage.vinculumMute = this.sound ? '0' : '1'; } catch {} },
  changed() { for (const f of this.games) f(); },
};
// Which game on the page is being played: no need to click into it.
const arena = {
  games: new Set(), active: null, timer: 0, ctl: null,
  add(game) {
    this.games.add(game);
    if (!this.ctl) {
      this.ctl = new AbortController(); const signal = this.ctl.signal, later = () => { clearTimeout(this.timer); this.timer = setTimeout(() => this.settle(), 90); };
      addEventListener('scroll', later, { signal, passive: true, capture: true }); addEventListener('resize', later, { signal });
      // Ahead of the page's own shortcuts, which can check `defaultPrevented`.
      addEventListener('keydown', e => { const t = e.composedPath()[0]; if (this.active && !t.isContentEditable && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) this.active.key(e); }, { signal, capture: true });
    }
    this.settle();
  },
  remove(game) {
    this.games.delete(game); if (this.active === game) this.active = null;
    if (this.games.size) return this.settle();
    this.ctl.abort(); this.ctl = null; clearTimeout(this.timer);
  },
  settle() {
    let best = null, near = Infinity; const modal = [...this.games].filter(g => g.host.closest(':modal'));
    for (const g of modal.length ? modal : this.games) {
      const r = g.app.getBoundingClientRect(), seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0), off = Math.abs((r.top + r.bottom - innerHeight) / 2);
      if (seen > .6 * Math.min(r.height, innerHeight) && off < near) { best = g; near = off; }
    }
    this.pick(best); best?.app.classList.toggle('alone', modal.length > 0);
  },
  pick(game) {
    if (game === this.active) return;
    this.active?.app.classList.remove('active'); this.active?.blur(); this.active = game; game?.app.classList.add('active');
  },
};
let ac;

function mount(host, { level, page = false, font, cap = .72 } = {}) {
progress.load();
const one = LEVELS.findIndex(l => l.name === level), root = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
root.innerHTML = `<style>${CSS_TEXT}</style><div class="k-app${one >= 0 ? ' embed' : ''}${page ? ' page' : ''}"${page ? '' : ` tabindex="0" role="group" aria-label="Vinculum${one >= 0 ? ', level ' + level : ''}. Use the arrow keys to move."`}>${MARKUP}</div>`;
const app = root.querySelector('.k-app'), $ = id => root.getElementById(id);
if (font) for (const [k, v] of Object.entries({ mono: font, pixel: font, cap, grid: 0, strong: 500 })) app.style.setProperty('--' + k, v);
// Everything outside the element is undone by destroy().
const ctl = new AbortController(), on = { signal: ctl.signal }, observers = []; let gone = false;
const watch = (o, ...els) => { observers.push(o); els.forEach(e => o.observe(e)); };

const cv = $('c'), g = cv.getContext('2d');
const Kit = makeKit(app), { C } = Kit, calm = matchMedia('(prefers-reduced-motion: reduce)');
// Each number has its own texture, so you can tell boxes apart when the digits are too small to read.
// Solid white is kept for plain number blocks: solid means nothing goes in.
const TEXTURE = { 0: null, 1: 'bars', 2: 'scan', 3: 'hatch', 4: 'grid', 6: 'cross', 7: 'dots', 8: 'brick' };
const show = n => n === Infinity ? '∞' : n === EPS ? 'ε' : String(n);
const texture = n => n in TEXTURE ? TEXTURE[n] : 'check';

// A box's face, in fractions of its side: the room starts at RX (same for y) and is 3 cells of CS.
// The strip left and above it carries "n + 1" and the bar.
const RX = .38, CS = .19, M = .05, BAR = .285;
// A half box is upside down: its room is above the bar, so it starts this far from the top.
const roomY = r => L.half[r] ? 1 - RX - CS * 3 : RX;

const { done } = progress; let sound = one < 0 && progress.sound;   // single levels are silent
// ---------- sound ----------
function tone(f, dur = .12, type = 'triangle', vol = .12, when = 0) {
  if (!sound) return;
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + when;
    o.type = type; o.frequency.setValueAtTime(f, t);
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(vol, t + .006); a.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(a).connect(ac.destination); o.start(t); o.stop(t + dur + .02);
  } catch {}
}
const pitch = v => Number.isNaN(v) ? 110 : 220 * (Number.isFinite(v) ? Math.min(Math.max(v, .25), 8) : 8);

const noteOf = v => pitch(v.n ?? v.v);     // a function sounds like its value at 1

// ---------- game state ----------
let idx = 0, L, state, past = [], queue = [], anim = null, focus = -1, asked = -1, showGoal = false;
let dive = null, intro = null, refusal = null, spark = null, face = [0, -1], bump = null, pops = {}, W = 0, H = 0, DPR = 1, raf = 0, stage, band;
const ghostView = document.createElement('canvas'); let fade = null;   // last frame, for cross-fades
const roomAt = (s, id) => L.roomOf[s[id]];
let door = null;                          // the last thing pushed through a door, if that was the last move
let sure = 0; const unsure = () => { clearTimeout(sure); sure = 0; };   // waiting for the second tap on the hint

function load(i) {
  idx = one >= 0 ? one : (i + MAIN) % MAIN; L = parseLevel(LEVELS[idx]);
  state = L.start.slice(); past = []; queue = []; anim = dive = bump = fade = refusal = door = null; pops = {}; focus = asked = -1; showGoal = false; unsure(); face = [0, -1]; spark = null;
  intro = calm.matches ? null : { t0: performance.now() };
  if (page) history.replaceState(null, '', '#' + (idx + 1));
  $('menu').innerHTML = `<span class="k-you"></span><i></i><span class="k-pixel">${String(idx + 1).padStart(2, '0')}</span><span>${LEVELS[idx].name}</span>`;
  $('menu').setAttribute('aria-label', `Level ${idx + 1}, ${LEVELS[idx].name}. Show all levels`);
  $('text').textContent = LEVELS[idx].text;
  $('ui').classList.remove('away'); $('big').style.opacity = 0;
  layout(); panel(); draw();
}

function snapshot(dur = 220) {
  if (calm.matches) return;
  ghostView.width = cv.width; ghostView.height = cv.height; ghostView.getContext('2d').drawImage(cv, 0, 0);   // (resizing also resets it)
  fade = { t0: performance.now(), dur };
}

function tryMove(dir) {
  if (dive) return finishDive();
  if (!$('levels').hidden) return;
  if (anim) { if (queue.length < 3) queue.push(dir); return; }
  face = DIRS[dir];
  const r = step(L, state, dir);
  refusal = step.refused; if (refusal) refusal.t0 = performance.now();
  if (!r) {
    bump = { d: DIRS[dir], t0: performance.now() }; tone(90, .07, 'sine', .14);
    if (refusal) { tone(140, .18, 'square', .05); showGoal = false; asked = -1; panel(); }
    return kick();
  }
  const me = r.moves.find(m => m.id === 0), before = labels(state), from = state, crossed = me.hops.length, big = r.moves.some(m => m.hops.length);
  const cam = crossed === 1 ? camera(me, from) : null;
  if (crossed && !cam) snapshot();
  if (String(state) !== String(r.state)) past.push(state);        // walking deeper into yourself changes nothing
  state = r.state;
  anim = { from, moves: r.moves, cam, blend: cam && 'enter' in me.hops[0] && L.orig[me.hops[0].enter] !== me.hops[0].enter, t0: performance.now(), dur: calm.matches ? 1 : cam ? 430 : big ? 230 : 110 };
  const after = labels(state);
  for (const k in after) if (after[k] !== before[k]) pops[k] = performance.now() + anim.dur * .7;
  const hit = r.moves.length > 1 ? r.moves[r.moves.length - 2] : null;
  if (hit) { const h = hit.hops[0]; focus = h && 'enter' in h ? h.enter : hit.id - 1; }
  const thru = r.moves.find(m => m.fn); door = thru ? { box: thru.id - 1, right: thru.d === 3, from: thru.fn[0], to: thru.fn[1] } : null;
  if (door) { const [p, q] = door.right ? [330, 494] : [494, 330]; tone(p, .14, 'triangle', .1, .04); tone(q, .3, 'triangle', .1, .13); }
  const filled = L.orig.findIndex((o, i) => o === i && contentOf(L, state, o) >= 0 && contentOf(L, from, o) !== contentOf(L, state, o));
  if (filled >= 0) { spark = { box: filled, t0: performance.now() + anim.dur * .8 }; if (!hit) focus = filled; tone(120, .08, 'square', .04); tone(noteOf(valueOf(L, state, filled)), .45, 'triangle', .14, .08); }
  else if (big && !crossed) { tone(150, .06, 'square', .035); tone(280, .12, 'sine', .07, .05); }
  else if (hit) tone(150, .06, 'square', .035);
  if (crossed) { const inn = 'enter' in me.hops[me.hops.length - 1]; tone(inn ? 294 : 440, .16, 'sine', .08); tone(inn ? 440 : 294, .22, 'sine', .08, .11); }
  else if (!hit) tone(260, .03, 'sine', .035);
  showGoal = false; asked = -1; panel();
  if (isWon(L, state)) win();
  kick();
}

// Label = value shown over a box, for every box with something in its slot.
function labels(s) { const o = {}; L.keys.forEach((_, i) => { if (contentOf(L, s, L.orig[i]) >= 0) o[i] = valueOf(L, s, i).text; }); return o; }

function back(to, dur) {
  if (roomAt(to, 0) !== roomAt(state, 0)) snapshot(160);
  const from = state; state = to; queue = []; bump = refusal = null;
  // Slide whatever stayed in its room; anything else just reappears where it was.
  const moves = to.map((c, id) => ({ id, from: from[id], to: c, hops: L.roomOf[c] === L.roomOf[from[id]] ? [] : [0, 0] })).filter(m => m.from !== m.to);
  anim = { from, moves, t0: performance.now(), dur: calm.matches ? 1 : dur }; showGoal = false; focus = asked = -1; panel(); kick();
}
function undo() { if (dive || !past.length) return; const to = past.pop(); tone(190, .05, 'sine', .06); back(to, 90); }
function reset() { if (dive || !past.length) return; past.push(state); tone(160, .12, 'sine', .08); const p = past; back(L.start.slice(), 220); past = p; panel(); }

// ---------- transforms ----------
// T = {x, y, u}: where a room's top-left cell corner is on screen, and how big a cell is.
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => 1 - (1 - t) ** 3, glide = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const local = c => { const r = L.roomOf[c]; if (r < 0) return [c % L.w, Math.floor(c / L.w)]; const q = c - L.base[r]; return [q % 3, Math.floor(q / 3)]; };
const cellR = (T, c) => { const [x, y] = local(c); return [T.x + (x + M) * T.u, T.y + (y + M) * T.u, (1 - 2 * M) * T.u]; };
const inner = ([x, y, s], b) => ({ x: x + RX * s, y: y + roomY(b) * s, u: CS * s });
const faceOf = (T, r) => { const s = T.u / CS; return [T.x - RX * s, T.y - roomY(r) * s, s]; };
const outer = (T, c, r) => { const [x, y, s] = faceOf(T, r), [cx, cy] = local(c), u = s / (1 - 2 * M); return { x: x - (cx + M) * u, y: y - (cy + M) * u, u }; };

// The resting camera for a room: the board fits the stage; a box fills it.
function fit(r) {
  if (r < 0) { const iw = L.w - 2, ih = L.h - 2, u = Kit.snap(Math.min((stage.width - 24) / iw, (stage.height - 32) / ih, 84)); return { x: Kit.snap(stage.left + (stage.width - u * iw) / 2 - u), y: Kit.snap(stage.top + 4 + (stage.height - u * ih) / 2 - u), u }; }
  const s = Math.min(stage.width - 24, stage.height - 24, 560); return inner([stage.left + (stage.width - s) / 2, stage.top + (stage.height - s) / 2, s], r);
}
// Zoom from T0 to T1 about the one point that stays put, at a steady rate.
function zoom(A, B, t) {
  const u = A.u * (B.u / A.u) ** t; if (Math.abs(B.u - A.u) < 1e-6 * A.u) return { x: lerp(A.x, B.x, t), y: lerp(A.y, B.y, t), u: A.u };
  const px = (A.x - B.x) / (B.u - A.u), py = (A.y - B.y) / (B.u - A.u); return { x: A.x + px * (A.u - u), y: A.y + py * (A.u - u), u };
}
// Walking through one door: anchor on the outer room and zoom until the box fills the stage (or the reverse).
function camera(m, from) {
  const h = m.hops[0], to = L.roomOf[m.to], was = L.roomOf[m.from];
  if ('enter' in h) { const c = from[h.enter + 1], r = L.roomOf[c]; return { r, A: fit(r), B: outer(fit(to), c, to) }; }
  const c = from[h.exit + 1]; return { r: L.roomOf[c], A: outer(fit(was), c, was), B: fit(L.roomOf[c]) };
}

function layout() {
  const box = app.getBoundingClientRect(), r = $('stage').getBoundingClientRect(); W = box.width; H = box.height; DPR = Math.min(devicePixelRatio || 1, 3);
  const w = Math.round(W * DPR), h = Math.round(H * DPR); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  stage = { left: r.left - box.left, top: r.top - box.top, right: r.right - box.left, width: r.width, height: r.height };
  band = [stage.left, stage.top, stage.width, stage.height]; Kit.dpr = DPR;
}

// ---------- drawing ----------
const still = () => !anim?.cam && !dive && !intro;   // only snap text to the pixel grid when nothing is zooming
const numeral = (txt, x, y, size, color, max) => Kit.text(g, txt, x, y, size, { color, max, crisp: still() });
function drawValue(name, frac, x, y, size, color, max) {
  if (!frac) return numeral(name, x, y, size, color, max);
  const s = size * .86, w = Math.max(numeral(frac[0], x, y - s * .52, s, color, max), numeral(frac[1], x, y + s * .52, s, color, max));
  Kit.line(g, x - w / 2, y, x + w / 2, y, { color, line: Math.max(1, s * .07) });
}

const moveOf = id => anim?.moves.find(m => m.id === id && (m.from !== m.to || m.hops.length));
// 'enter' / 'exit' if the piece only goes deeper / only comes out, through one box or several nested ones.
const via = m => m.hops.length && ['enter', 'exit'].find(k => m.hops.every(h => h && k in h));
// The room a piece is drawn in. While it goes through a door, that's the outer one.
function frameOf(id) { const m = moveOf(id); return m && via(m) === 'enter' ? roomAt(state, m.hops[0].enter + 1) : roomAt(state, id); }
// Its square within a room drawn with T.
function rectIn(id, T, t) {
  const m = moveOf(id); if (!m) return cellR(T, state[id]);
  const h = via(m), e = ease(t);
  if (!m.hops.length) return mix(cellR(T, m.from), cellR(T, m.to), e);
  if (!h) { const [x, y, s] = cellR(T, m.to), k = lerp(.4, 1, e); return [x + s * (1 - k) / 2, y + s * (1 - k) / 2, s * k]; }
  const chainIn = h === 'enter' ? m.hops.map(q => q.enter) : m.hops.map(q => q.exit).reverse();   // the boxes, outermost first
  const last = chainIn[chainIn.length - 1]; let R = rectIn(chainIn[0] + 1, T, t); chainIn.slice(1).forEach((b, i) => { R = cellR(inner(R, chainIn[i]), state[b + 1]); });
  return h === 'enter' ? mix(cellR(T, m.from), cellR(inner(R, last), m.to), e) : mix(cellR(inner(R, last), m.from), cellR(T, m.to), e);
}
const off = (x, y, s) => x > W || y > H || x + s < 0 || y + s < 0;

function drawRoom(r, T, k, t, now) {
  const u = T.u;
  if (r < 0) {
    const wall = c => L.wall[c] !== 0, cells = [];
    for (let cy = 1; cy < L.h - 1; cy++) for (let cx = 1; cx < L.w - 1; cx++) { const x = T.x + cx * u, y = T.y + cy * u; if (!off(x, y, u)) cells.push([cy * L.w + cx, x, y]); }
    for (const [c, x, y] of cells) if (wall(c)) Kit.texture(g, 'hatch', x, y, u, u, { color: C.line, px: 2, ox: T.x, oy: T.y }); else { g.fillStyle = C.floor; g.fillRect(x, y, u + .5, u + .5); }
    for (const [c, x, y] of cells) {
      if (wall(c)) continue; const [a, b, l, q] = [c - L.w, c + L.w, c - 1, c + 1].map(wall);
      if (a) Kit.line(g, x, y, x + u, y); if (b) Kit.line(g, x, y + u, x + u, y + u); if (l) Kit.line(g, x, y, x, y + u); if (q) Kit.line(g, x + u, y, x + u, y + u);
      if (!a && !l && !wall(c - L.w - 1)) Kit.plus(g, x, y, Math.min(4, u * .08), { color: C.edge });
    }
    for (const [c, x, y] of cells) { const gate = L.gates.get(c); if (gate) drawGate(gate, x, y, u, c, now); if (L.doors.has(c)) drawDoor(x, y, u, c, now); }
    drawGoals(T, t);
  } else {
    const s = u * 3, door = u * (1 - RX - CS * 3) / CS, x = T.x, y = T.y, up = L.half[r];
    g.fillStyle = C.floor; g.fillRect(x, y, s, s);
    g.fillRect(x + s - 1, y + u, door + 1.5, u); g.fillRect(x + u, up ? y - door - .5 : y + s - 1, u, door + 1.5);               // the two doors
    if (u > 5) {
      {
        const o = { color: C.ink, line: Math.min(2, u * .07) }, e = s + door;
        for (const l of [[0, up ? s : 0, s, up ? s : 0], [0, 0, 0, s], [s, 0, s, u], [s, u * 2, s, s], ...[[0, u], [u * 2, s]].map(([a, b]) => [a, up ? 0 : s, b, up ? 0 : s]), [s, u, e, u], [s, u * 2, e, u * 2], ...[u, u * 2].map(a => [a, up ? 0 : s, a, up ? -door : e])]) Kit.line(g, x + l[0], y + l[1], x + l[2], y + l[3], o);
      }
      if (u > 14) for (const a of [1, 2]) for (const b of [1, 2]) Kit.plus(g, x + a * u, y + b * u, Math.min(4, u * .08), { color: C.edge });
      // The slot. Empty, it's a dashed question: the fraction has no value until something goes in.
      // On a small box it fills the room so you can read it, and shrinks to its real size as you walk in.
      const empty = contentOf(L, state, r) < 0, q = u * (empty ? lerp(2.3, .76, Math.min(1, Math.max(0, (u - 16) / 28))) : .76), mid = u * 1.5;
      Kit.frame(g, x + mid - q / 2, y + mid - q / 2, q, q, { color: empty ? C.ink : u > 14 ? C.edge : C.mute, dash: empty && q > 6 ? [q * .16, q * .12] : undefined });
      if (empty && q > 6 && state[0] !== L.base[r] + 4) Kit.text(g, '?', x + mid, y + mid, q * .82, { color: C.ink, crisp: still() && q > 30 });
    }
  }
  if (u > 26 && u < Math.max(stage.width, stage.height) * .7) tethers(r, T, t);
  const ids = state.map((_, i) => i).filter(i => frameOf(i) === r), fly = i => { const m = moveOf(i); return m && m.hops.length ? 1 : 0; };
  ids.sort((a, b) => fly(a) - fly(b) || (b === 0 ? -1 : a === 0 ? 1 : a - b));
  for (const i of ids) { const q = rectIn(i, T, t); if (off(...q)) continue; if (i) drawBox(i - 1, q, k, t, now); else drawPlayer(q, t, now); }
}

// A box: solid "n + 1" and bar, with its room where the denominator goes. A plain number block is a solid tile with nothing to enter.
// A function: its name over its curve. Going through a door, the curve bends from one to the other.
function drawFn(f, x, y, s, { color, axis, m, t = 1 }) {
  const [a, b] = m?.fn ?? [f, f], e = m ? ease(t) : 1, small = s < 30, mid = x + s / 2;
  if (s > 5) Kit.text(g, fnText(e < .5 ? a : b), mid, y + s * (small ? .5 : .215), s * (small ? .6 : .3), { color, max: s * .84, crisp: still() && !m && !small });
  if (!small) Kit.plot(g, a === b ? v => fnAt(a, v) : v => lerp(fnAt(a, v), fnAt(b, v), e), x + s * .08, y + s * .38, s * .84, s * .55, { color, axis, px: Math.max(1, s * .03) });
}
// A door takes the slope on the way right and the area on the way left. It's the left edge of its tile.
function drawDoor(x, y, u, cell, now) {
  const age = refusal && refusal.cell === cell ? (now - refusal.t0) / 420 : 1, color = age < 1 ? C.red : C.ink; if (age < 1 && !calm.matches) x += Math.sin(age * 22) * (1 - age) * u * .06;
  Kit.texture(g, 'dots', x, y, u, u, { color: C.edge, px: 1.5 }); g.fillStyle = color; g.fillRect(Kit.snap(x - u * .035), Kit.snap(y), Kit.snap(u * .07), Kit.snap(u));
  g.fillStyle = C.bg; g.fillRect(Kit.snap(x + u * .12), Kit.snap(y + u * .08), Kit.snap(u * .78), Kit.snap(u * .84));
  numeral('f′→', x + u * .52, y + u * .3, u * .36, color); numeral('←∫', x + u * .5, y + u * .7, u * .36, color);
}
function drawBox(i, [x, y, s], k, t, now) {
  if (s < 1.4) return;
  const o = L.orig[i], ghost = o !== i, grow = L.num[o] === 'k'; if (grow) k++;
  if (L.plain[i]) {
    g.fillStyle = C.ink; g.fillRect(Kit.snap(x), Kit.snap(y), Kit.snap(x + s) - Kit.snap(x), Kit.snap(y + s) - Kit.snap(y));
    if (L.fn) return drawFn(state[L.fnAt[i]], x, y, s, { color: C.bg, axis: C.mute, m: anim?.moves.find(m => m.id === i + 1 && m.fn), t });
    if (s > 5) Kit.text(g, show(L.num[i]), x + s / 2, y + s / 2 - s * (L.num[i] === EPS || L.num[i] === Infinity ? .078 : 0), s * .82, { color: C.bg, max: s * .78, crisp: still() && s > 24 }); return;
  }
  const n = grow ? 2 * k : L.num[o], ink = C.ink, up = L.half[o], tex = L.fn ? null : up ? 'check' : texture(n), px = 2 ** Math.max(0, Math.round(Math.log2(s * DPR / 44))) / DPR;
  g.fillStyle = C.bg; g.fillRect(Kit.snap(x), Kit.snap(y), Kit.snap(x + s) - Kit.snap(x), Kit.snap(y + s) - Kit.snap(y));
  if (tex) Kit.texture(g, tex, x, y + (up ? 0 : s * .47), s, s * .53, { color: ghost ? C.edge : C.mute, px, ox: x, oy: y });
  if (s > 4) Kit.frame(g, x, y, s, s, { line: Math.min(3, s * .022), dash: ghost ? [s * .085, s * .065] : undefined });
  if (s > 8 && L.fn) {        // "1 + ∫", with the slot where the ∫ expects it
    const [c, sign] = L.op[o]; if (c) Kit.text(g, sign > 0 ? '1 +' : '1 −', x + s * .36, y + s * .2, s * .36, { color: ink }); Kit.text(g, '∫', x + s * .19, y + s * .64, s * .56, { color: ink });
  } else if (s > 8) {
    const by = y + s * (up ? 1 - BAR : BAR), a = s * .042, w = Math.max(1 / DPR, s * .024), px0 = x + s * .312, put = (txt, X, Y, size, max) => Kit.text(g, txt, X, Y, size, { color: ink, max });
    put(String(n), x + s * .148, by, s * .37, s * .235);
    g.fillStyle = ink; g.fillRect(px0 - a, by - w / 2, a * 2, w); g.fillRect(px0 - w / 2, by - a, w, a * 2);  g.fillRect(x + s * .385, by - w / 2, s * .555, w);
    put(up ? '2' : '1', x + s * .665, y + s * (up ? .845 : .155), s * .25);
    if (grow) { g.fillStyle = C.bg; g.fillRect(x + s * .035, y + s * .56, s * .31, s * .24); put('+2', x + s * .19, y + s * .68, s * .24, s * .26); }
  }
  drawRoom(o, inner([x, y, s], o), k, t, now);
}

// Gates are the one thing on the board with a color: they are waiting on a condition.
function drawGate(q, x, y, u, cell, now) {
  const age = refusal && refusal.cell === cell ? (now - refusal.t0) / 420 : 1, no = age < 1, color = no ? C.red : C.amber; if (no && !calm.matches) x += Math.sin(age * 22) * (1 - age) * u * .06;
  g.fillStyle = C.bg; g.fillRect(x, y, u, u); Kit.texture(g, no ? 'check' : 'dots', x, y, u, u, { color, px: 1.5 }); Kit.frame(g, x, y, u, u, { color, line: 2 });
  const [p, d] = q.text.slice(1).split('/'), pad = d ? .09 : .24; g.fillStyle = C.bg; g.fillRect(Kit.snap(x + u * .07), Kit.snap(y + u * pad), Kit.snap(u * .86), Kit.snap(u * (1 - 2 * pad)));
  numeral(q.text[0], x + u * .27, y + u * .5, u * .46, color); drawValue(p, d && [p, d], x + u * .66, y + u * .5, u * .46, color, u * .5);
}

function drawGoals(T, t) {
  for (const q of L.goals) {
    const [x, y, s] = cellR(T, q.cell), b = boxAt(state, q.cell), ok = b >= 0 && (!anim || t > .8) && goalMet(L, state, q); if (off(x, y, s)) continue;
    const e = b >= 0 ? T.u * .1 : 0; Kit.brackets(g, x - e, y - e, s + e * 2, { color: ok ? C.green : C.ink, line: ok ? 3 : 2 });
    if (b >= 0 && !anim) continue;
    if (L.fn) { drawFn(q.value, x + s * .06, y + s * .06, s * .88, { color: C.mute, axis: C.line }); continue; }
    const f = q.name.match(/^(\d+)\/(\d+)$/); drawValue(goalLabel(q.name), f && [f[1], f[2]], x + s / 2, y + s * .5, s * .46, C.mute, s * .8);
  }
}

// The piece in room r that box i is, or is somewhere inside of. -1 if it isn't in this room at all.
function holder(i, r) { for (let n = 0, id = i + 1; n < 9; n++) { const q = frameOf(id); if (q === r) return id; if (q < 0) return -1; id = q + 1; } return -1; }
function tethers(r, T, t) {
  L.keys.forEach((_, i) => {
    const o = L.orig[i]; if (o === i) return; const a = holder(i, r), b = holder(o, r); if (a < 0 || b < 0 || a === b) return;
    const p = rectIn(a, T, t), q = rectIn(b, T, t), x1 = p[0] + p[2] / 2, y1 = p[1] + p[2] / 2, x2 = q[0] + q[2] / 2, y2 = q[1] + q[2] / 2;
    const near = Math.hypot(x2 - x1, y2 - y1) < T.u * 1.6;      // side by side: loop out past their edges, or the curve would hide behind them
    Kit.wire(g, x1, y1, x2, y2, { px: Math.max(1.5, T.u * .035), bow: near ? 9 : .3, max: T.u * (near ? 1.4 : 1.1) });
  });
}

function drawPlayer([x, y, s], t, now) {
  if (bump) { const u = (now - bump.t0) / 130; if (u < 1 && u > 0) { const a = Math.sin(u * Math.PI) * s * .1; x += bump.d[0] * a; y += bump.d[1] * a; } }
  Kit.player(g, x + s / 2, y + s / 2, s, face, { stretch: anim && !anim.cam && !calm.matches ? Math.sin(t * Math.PI) * .12 : 0, crisp: still() });
}

function drawTags(r, T, t, now) {
  L.keys.forEach((_, i) => {
    if (roomAt(state, i + 1) !== r || contentOf(L, state, L.orig[i]) < 0) return;
    const born = pops[i] || 0; if (now < born) return;
    const [x, y, s] = rectIn(i + 1, T, t), ok = L.goals.some(q => q.cell === state[i + 1] && goalMet(L, state, q));
    const v = valueOf(L, state, i);
    Kit.tag(g, v.text, x + s / 2, y + 2, { size: Math.max(12, Math.min(s * .2, 18)), bg: ok ? C.green : v.open ? C.edge : C.ink, color: v.open ? C.ink : C.bg, left: stage.left + 4, right: stage.right - 4 });
  });
}

// Draw room r at T, starting from the biggest thing around it so its surroundings show too.
function drawWorld(r, T, t, now) {
  let k = 0, top = r, TT = T, n = 0;
  while (top >= 0 && n++ < 5) { const c = state[top + 1]; TT = outer(TT, c, top); top = L.roomOf[c]; }
  for (let q = top, m = 0; q >= 0 && m < 12; m++) { if (L.num[q] === 'k') k++; q = L.roomOf[state[q + 1]]; }
  if (top >= 0) { g.fillStyle = C.bg; g.fillRect(0, 0, W, H); }
  drawRoom(top, TT, k, t, now);
}

function draw(now = performance.now()) {
  let t = 1; if (anim) t = Math.max(0, Math.min(1, (now - anim.t0) / anim.dur));
  if (bump && now - bump.t0 > 130) bump = null;
  g.setTransform(DPR, 0, 0, DPR, 0, 0); g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  if (dive && now > dive.t0) { if (drawDive(now)) return; }
  else {
    g.save(); g.beginPath(); g.rect(...band); g.clip(); let veil = 0;
    if (intro) {
      const u = Math.max(0, (now - intro.t0) / 420); if (u >= 1) intro = null; else veil = 1 - u;
    }
    const cam = anim?.cam, r = cam ? cam.r : roomAt(state, 0), T = cam ? zoom(cam.A, cam.B, glide(t)) : fit(r);
    drawWorld(r, T, cam ? Math.min(1, t * 1.25) : t, now);
    if (!cam || t > .97) drawTags(cam ? roomAt(state, 0) : r, cam ? fit(roomAt(state, 0)) : T, t, now);
    if (spark && spark.box >= 0) { const age = (now - spark.t0) / 420; if (age >= 1 || calm.matches) spark = null; else if (!cam && roomAt(state, spark.box + 1) === r) { const q = rectIn(spark.box + 1, T, t); Kit.burst(g, q[0] + q[2] / 2, q[1] + q[2] / 2, q[2] * 1.05, age, { px: 5, n: 14 }); } }
    if (veil) Kit.dither(g, ...band, veil, { px: 6 });
    g.restore();
  }
  if (fade) {                                                 // the old frame falls apart, one dither level at a time
    const u = (now - fade.t0) / fade.dur;
    if (u >= 1) fade = null;
    else { const q = ghostView.getContext('2d'); q.setTransform(DPR, 0, 0, DPR, 0, 0); q.globalCompositeOperation = 'destination-out'; Kit.dither(q, 0, 0, W, H, u, { px: 4 }); g.save(); g.beginPath(); g.rect(...band); g.clip(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(ghostView, 0, 0); g.restore(); }
  }
  if (anim && t >= 1) { if (anim.blend && !dive) snapshot(200); anim = null; const m = queue.shift(); if (m && !dive) tryMove(m); }
}
const popping = now => Object.values(pops).some(p => now < p + 220);
function kick() { if (!raf && !gone) raf = requestAnimationFrame(frame); }
function frame() { raf = 0; const now = performance.now(); draw(now); if (anim || dive || intro || bump || fade || spark || refusal && now - refusal.t0 < 420 || queue.length || popping(now)) kick(); }

// ---------- winning: fall through the slots ----------
function win() {
  done.add(idx); progress.save(); progress.changed(); queue = [];
  const hit = L.goals.map(q => boxAt(state, q.cell)), box = hit.includes(focus) ? focus : hit[0], fc = L.fn && fnChain(L, state, box), ch = fc ? { terms: fc.boxes, loop: fc.loop ?? -1 } : chain(L, state, box), finite = ch.loop < 0 && !ch.counter;
  const deep = finite ? ch.terms.length : ch.counter ? 9 : fc ? 6 + fc.ops.length : 6, ids = [box];            // the boxes we fall through, outermost first
  while (ids.length < deep) ids.push(contentOf(L, state, L.orig[ids[ids.length - 1]]));
  let terms = ch.terms.slice(); if (!finite) { const per = terms.slice(Math.max(ch.loop, 0)); while (terms.length < deep) terms = terms.concat(per); terms = terms.slice(0, deep); }
  // For functions, what each layer adds: cut off below it, with nothing in its slot. This is the Taylor series.
  const steps = fc && ids.map((b, j) => {
    if (finite && j === deep - 1) return { f: valueOf(L, state, box).v, text: valueOf(L, state, box).text };
    const q = throughBoxes(ids.slice(0, j + 1).map(b => L.op[L.orig[b]]), new Array(24).fill(0), 24), f = fnKey(q.slice(0, 16), q.slice(16, 20)); return { f, text: fnText(f, true) };
  });
  $('big').classList.toggle('fn', L.fn);
  dive = { steps, box, ids, terms, finite, value: valueOf(L, state, box), t0: performance.now() + (anim?.dur || 0) + 420, shown: -1, dur: calm.matches ? 1100 : 900 + deep * 430 };
  $('live').textContent = `Solved. ${dive.value.text}`;
  [0, 4, 7].forEach((s, i) => tone(330 * 2 ** (s / 12), .35, 'triangle', .09, .12 + i * .07));
}
// A box repeated inside itself closes in on one point, at P of its side. PS is where that point sits in the slot.
const IN = CS * (1 - 2 * M), P = (RX + CS * (1 + M)) / (1 - IN), PS = (P - RX - CS) / CS;
// The nested boxes as squares inside the outermost one, whose side is 1, and the point to fall towards.
function shaft(ids) {
  let q = { x: 0, y: 0, s: 1 }; const all = [q];
  for (const b of ids.slice(0, -1)) all.push(q = { x: q.x + (RX + CS * (1 + M)) * q.s, y: q.y + (roomY(L.orig[b]) + CS * (1 + M)) * q.s, s: q.s * IN });
  const end = ids[ids.length - 1], up = L.half[L.orig[L.plain[end] && ids.length > 1 ? ids[ids.length - 2] : end]];
  return { all, fx: q.x + P * q.s, fy: q.y + (up ? 1 - P : P) * q.s, up };
}
function drawDive(now) {
  const u = Math.min(1, (now - dive.t0) / dive.dur), n = dive.ids.length;
  if (!dive.start) {
    let r = roomAt(state, 0), T = fit(r), i = 0; while (r >= 0 && i++ < 8) { const c = state[r + 1]; T = outer(T, c, r); r = L.roomOf[c]; }
    if (r >= 0) { snapshot(300); T = fit(-1); }
    dive.root = T; dive.start = cellR(T, state[dive.box + 1]); dive.shaft = shaft(dive.ids); $('ui').classList.add('away'); $('big').classList.toggle('low', dive.shaft.up);
  }
  const { all, fx, fy, up } = dive.shaft, [sx, sy, ss] = dive.start, big = Math.max(W, H), tile = L.plain[dive.ids[n - 1]], end = tile ? .9 * Math.min(W, H) / IN ** (n - 1) : dive.finite ? 1.7 * big / CS / IN ** (n - 1) : .9 * big / IN ** (n - 1);
  const e = u < .14 ? u * u / .28 : (u - .07) / .93, z = calm.matches ? 1 : (end / ss) ** e, w = Math.min(1, e * 2.2), s = ss * z;
  const px = lerp(sx + fx * ss, W * PS, w), py = lerp(sy + fy * ss, H * (up ? 1 - PS : PS), w), x = px - fx * s, y = py - fy * s;
  g.save();
  if (s < big * 6) { const q = s / ss; drawWorld(-1, { x: x - (sx - dive.root.x) * q, y: y - (sy - dive.root.y) * q, u: dive.root.u * q }, 1, now); }
  else {                                                   // far in: start from the nested box that fills the screen, to keep numbers small
    let j = 0, q = s, k = 0; while (j < n - 1 && q * IN > big * 6) { if (L.num[L.orig[dive.ids[j]]] === 'k') k++; j++; q *= IN; }
    drawBox(dive.ids[j], [px + (all[j].x - fx) * s, py + (all[j].y - fy) * s, q], k, 1, now);
  }
  g.restore();
  let at = 0; for (let j = 0, q = s; j < n; j++, q *= IN) if (q > big * .3) at = j; if (calm.matches) at = n - 1;
  const fin = dive.finite ? at === n - 1 && u > .25 : u > .82, key = fin ? 99 : at;
  if (key > dive.shown && (u > .12 || calm.matches)) {
    dive.shown = key; const ts = dive.terms.slice(0, at + 1);
    $('big').firstElementChild.innerHTML = dive.steps ? plotHTML(fin ? dive.value.v : dive.steps[at].f, dive.value.v) + (fin ? dive.value.text : dive.steps[at].text) : fin ? fracHTML(dive.value) : valueText(ts); $('big').style.opacity = 1;
    $('big').style.setProperty('--shape', fin ? 1 : [20, 40, 80][key % 3]);   // each step closer is set in another cut of Geist Pixel
    tone(fin ? noteOf(dive.value) : pitch(dive.steps ? fnAt(dive.steps[at].f, 1) : evalTerms(ts)), fin ? .9 : .3, 'triangle', .14);
  }
  const veil = Math.max(0, (u - .88) / .12); if (veil) Kit.dither(g, 0, 0, W, H, veil, { px: 6 });
  if (u >= 1) { finishDive(); return true; }
}
const solved = () => [...done].filter(i => i < MAIN).length;
function finishDive() {
  dive = null;
  if (one >= 0) return load(one);
  if (idx === MAIN - 1) { load(idx); openLevels(solved() === MAIN ? 'end' : ''); } else load(idx + 1);
}

// ---------- the written-out fraction ----------
const goalLabel = n => n === 'π' ? '≈π' : n;
const GOAL_TERMS = { '3/2': [1, 2], 'ε': [EPS], '1': [1], '2': [2], '∞': [Infinity], '3': [2, 1], '10/7': [1, 2, 3], '9/7': [1, 3, 2], 'φ': [1, 1, 1, 0], '√2': [1, 2, 2, 0], '5/3': [1, 1, 2], '5': [2, 0, 3], '√3': [1, 1, 2, 1, 2, 0], 'π': [3, 7, 16], e: [2, 1, 2, 1, 1, 4, 1, 1, 0] };
const ENDLESS = new Set(['φ', '√2', '√3', 'e']);
// The curve so far, over a dashed one of where it's heading.
function plotHTML(f, goal) {
  const line = f => { let d = '', on = false; for (let i = 0; i <= 80; i++) { const x = i / 80 * 6.6 - 3.3, y = -fnAt(f, x); if (Math.abs(y) > 2.4) { on = false; continue; } d += `${on ? 'L' : 'M'}${(x * 10).toFixed(1)} ${(y * 10).toFixed(1)}`; on = true; } return d; };
  return `<svg class="plot" viewBox="-33 -22 66 44"><path class="axis" d="M-33 0H33M0-22V22"/><path class="goal" d="${line(goal)}"/><path d="${line(f)}"/></svg>`;
}
// What's in a box of functions, written out.
function fnHTML(b) {
  const { ops, end, loop, open } = fnChain(L, state, b), all = loop === undefined ? ops : Array.from({ length: 3 }, (_, i) => ops[i < ops.length ? i : loop + (i - loop) % (ops.length - loop)]);
  const inside = open ? '<span class="n none">?</span>' : loop === undefined ? `<span class="n plain">${fnText(end)}</span>` : '…';
  return all.reduceRight((h, [c, k]) => `<span class="fx">${c ? `1 ${k > 0 ? '+' : '−'} ` : ''}∫ ${h}</span>`, inside);
}
const fracHTML = v => v.frac && !/[√(]/.test(v.text) ? `<span class="sf"><span>${v.frac[0]}</span><span>${v.frac[1]}</span></span>` : v.text;
function valueText(ts) { const { p, q, hair } = ratio(ts); return !q ? '∞' : !p && hair ? 'ε' : fracHTML({ text: `${p}`, frac: q === 1 ? null : [p, q] }); }
function cfHTML(ts, more, open, plain) {   // open: end on an empty slot. plain: the last term is a plain number block
  const [t, ...rest] = ts, n = whole(t), last = !rest.length && !more, chip = `<span class="n${plain && last && !t.half ? ' plain' : ''}">${show(n)}</span>`;
  if (last && !open && !t.half) return chip;   // open: this term's slot is empty
  const inside = rest.length ? cfHTML(rest, more, open, plain) : open ? '<span class="n none">?</span>' : t.half ? '…' : '⋱';
  return t.half ? `<span class="cf up">${chip}<span class="plus">+</span><span class="fr"><span class="den">${inside}</span><span class="one">2</span></span></span>`
    : `<span class="cf">${chip}<span class="plus">+</span><span class="fr"><span class="one">1</span><span class="den">${inside}</span></span></span>`;
}
const approx = v => v === EPS || Number.isInteger(v) || !Number.isFinite(v) ? '' : `<span class="dec">≈ ${v.toFixed(3)}</span>`;
function panel() {
  const eq = $('eq'), mine = roomAt(state, 0); let html = '';
  if (showGoal && L.def.hint) {
    const [say, ...t] = L.def.hint; html = `<span>${say}</span>` + (t.length ? `${cfHTML(t, false, false, true)}<span>${ratio(t).hair ? '≈' : '='}</span><span class="res">${valueText(t)}</span>` : '');
  } else if (showGoal) {
    html = [...new Set(L.goals.map(x => x.name))].map(n => {
      const end = L.def.endless || ENDLESS.has(n), t = L.def.terms?.[n] ?? (end ? GOAL_TERMS[n].slice(0, -1) : GOAL_TERMS[n]), f = n.match(/^(\d+)\/(\d+)$/);
      return `<span class="res">${fracHTML({ text: n, frac: f && [f[1], f[2]] })}</span><span>${n === 'π' || t.length > 1 && t[t.length - 1] === Infinity ? '≈' : '='}</span>${cfHTML(t.slice(0, n === 'e' ? 8 : 5), end, false, !end)}`;
    }).join('<span class="gap"></span>');
  } else if (refusal?.door && step.refused === refusal && bump) {
    html = `<span>${refusal.door === 'box' ? 'Only solid blocks fit through' : 'That’s as far as this door goes'}</span>`; $('live').textContent = eq.textContent;
  } else if (L.fn && door && mine < 0 && asked < 0) {
    html = `<span>${door.right ? 'Slope' : 'Area'} of</span><span class="n plain">${fnText(door.from)}</span><span>=</span><span class="res">${fnText(door.to)}</span>`;
    $('live').textContent = `${door.right ? 'Slope' : 'Area'} of ${fnText(door.from)} is ${fnText(door.to)}`;
  } else if (L.fn && (mine >= 0 || asked >= 0 || focus >= 0 && contentOf(L, state, L.orig[focus]) >= 0)) {
    const b = asked >= 0 ? asked : mine >= 0 ? mine : focus, v = valueOf(L, state, b);
    html = fnHTML(b) + (L.plain[b] ? '' : v.open ? '<span class="dec">fill the slot</span>' : `<span>=</span><span class="res">${v.text}</span>`);
    if (!dive) $('live').textContent = `${b === mine ? 'You are inside a box worth' : 'Box is'} ${v.open ? 'nothing yet, its slot is empty' : v.text}`;
  } else if (refusal && refusal.t0 > (anim?.t0 ?? 0) && step.refused === refusal && bump) {   // a gate said no: say why
    const q = L.gates.get(refusal.cell), v = valueOf(L, state, refusal.box), f = q.text.slice(1).split('/');
    html = v.open ? `<span>Fill the empty slot first</span>` : `${v.near ? `<span>Just ${v.hair > 0 ? 'over' : 'under'}</span>` : ''}<span class="res">${fracHTML(v)}</span><span>is not ${q.less ? 'less' : 'more'} than</span><span class="res">${fracHTML({ text: q.text.slice(1), frac: f[1] ? f : null })}</span>`;
    $('live').textContent = v.open ? 'Gate closed. Fill the empty slot first.' : `Gate closed. ${v.near ? `Just ${v.hair > 0 ? 'over' : 'under'} ` : ''}${v.text} is not ${q.less ? 'less' : 'more'} than ${q.text.slice(1)}`;
  } else if (mine >= 0 || asked >= 0 || focus >= 0 && contentOf(L, state, L.orig[focus]) >= 0) {   // the box you tapped, the one you're in, or the last one you filled
    const b = asked >= 0 ? asked : mine >= 0 ? mine : focus, ch = chain(L, state, b), v = valueOf(L, state, b), endless = ch.loop >= 0 || ch.counter && ch.terms.length > 20;
    let t = ch.terms; if (endless && !ch.counter) { const per = t.slice(ch.loop); while (t.length < 4) t = t.concat(per); }
    let last = b; for (let c, j = 0; j < 9 && (c = contentOf(L, state, L.orig[last])) >= 0; j++) last = c; const plain = L.plain[last];
    html = plain && last === b ? `${cfHTML(t, false, false, true)}<span class="dec">${v.v === Infinity ? 'the biggest number. 1/∞ is ε' : v.v === EPS ? 'the smallest number. 1/ε is ∞' : 'just a number, nothing goes in'}</span>` : `${cfHTML(endless ? t.slice(0, ch.counter ? 7 : 4) : t, endless, v.open, plain)}<span>${v.near ? '≈' : '='}</span><span class="res">${fracHTML(v)}</span>${v.open ? '<span class="dec">fill the slot</span>' : v.near ? `<span class="dec">just ${v.hair > 0 ? 'over' : 'under'}</span>` : approx(v.v)}`;
    if (!dive) $('live').textContent = `${b === mine ? 'You are inside a box worth' : 'Box is'} ${v.open ? 'nothing yet, its slot is empty' : (v.near ? `just ${v.hair > 0 ? 'over' : 'under'} ` : '') + v.text}`;
  } else html = `<span>Make</span>` + L.goals.map(x => { const f = x.name.match(/^(\d+)\/(\d+)$/); return `<span class="res">${fracHTML({ text: x.name, frac: f && [f[1], f[2]] })}</span>`; }).join('<span>and</span>') + (one >= 0 && done.has(idx) ? '<span class="k-ok">ok</span>' : '');
  eq.innerHTML = html; eq.style.transform = '';
  const Q = $('panel'), k = Math.min(1, Q.clientWidth / eq.offsetWidth, Q.clientHeight / eq.offsetHeight); if (k < 1) eq.style.transform = `scale(${k})`;
  $('undo').disabled = $('reset').disabled = !past.length;
  $('hint').firstChild.data = showGoal ? 'hide hint' : sure ? 'tap again' : 'show hint'; $('hint').classList.toggle('sure', !!sure); $('count').textContent = past.length || ''; $('hint').setAttribute('aria-pressed', showGoal);
}

// ---------- level list ----------
function openLevels(mode) {
  $('lt').textContent = mode === 'end' ? 'You built e.' : 'Vinculum';
  $('lp').textContent = mode === 'end'
    ? `That’s all ${MAIN}. Whole numbers and loops alone can only ever reach fractions and numbers made from a square root. It took a box that grows to get to e.`
    : 'A vinculum is the bar in a fraction. Every box is a number plus a fraction with a slot in it. An empty slot has no value, so fill every one.';
  $('solved').textContent = `${solved()}/${MAIN} solved`;
  $('levels').querySelector('ol').innerHTML = LEVELS.slice(0, MAIN).map((l, i) => `<li><button data-i="${i}" ${i === idx ? 'aria-current="true"' : ''}><span class="k-dim">${String(i + 1).padStart(2, '0')}</span><span class="grow">${l.name}${i === idx ? '<span class="k-you"></span>' : ''}</span><span class="k-pixel">${Object.values(l.goals).filter((v, j, a) => a.indexOf(v) === j).join(' ')}</span><span class="${done.has(i) ? 'k-ok' : 'k-dim'}">${done.has(i) ? 'ok' : '--'}<span class="k-sr">${done.has(i) ? ', solved' : ', not solved'}</span></span></button></li>`).join('');
  $('levels').hidden = false; $('ui').inert = true; $('levels').scrollTop = 0; $('close').focus({ preventScroll: true });
}
function closeLevels() { $('levels').hidden = true; $('ui').inert = false; }

// ---------- input ----------
let touch = null;
cv.addEventListener('pointerdown', e => {
  if (!e.isPrimary) return;
  try { cv.setPointerCapture(e.pointerId); } catch {}
  touch = { x: e.clientX, y: e.clientY, moved: false, skip: !!dive };
  if (dive && performance.now() > dive.t0) finishDive();
});
cv.addEventListener('pointermove', e => {
  if (!touch || touch.skip || !e.isPrimary) return;
  const dx = e.clientX - touch.x, dy = e.clientY - touch.y, need = touch.moved ? 44 : 22;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < need) return;
  touch.moved = true; touch.x = e.clientX; touch.y = e.clientY;
  tryMove(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : dy > 0 ? 'D' : 'U');
});
cv.addEventListener('pointerup', e => { const q = touch; touch = null; if (q && !q.skip && !q.moved && !dive && !anim) { const box = app.getBoundingClientRect(); tapAt(e.clientX - box.left, e.clientY - box.top); } });
cv.addEventListener('pointercancel', () => (touch = null));

// Tap beside yourself to step or push, tap open floor to walk there, tap a box to read it.
function tapAt(x, y) {
  const r = roomAt(state, 0), T = fit(r), w = r < 0 ? L.w : 3, h = r < 0 ? L.h : 3, cx = Math.floor((x - T.x) / T.u), cy = Math.floor((y - T.y) / T.u), [mx, my] = local(state[0]);
  const near = DK.find(d => mx + DIRS[d][0] === cx && my + DIRS[d][1] === cy); if (near) return tryMove(near);
  if (cx < 0 || cy < 0 || cx >= w || cy >= h) { if (r < 0) return; const dx = cx - mx, dy = cy - my; return tryMove(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : dy > 0 ? 'D' : 'U'); }
  const goal = (r < 0 ? 0 : L.base[r]) + cy * w + cx, b = boxAt(state, goal); if (b >= 0) { asked = b; showGoal = false; return panel(); }
  const from = new Map([[state[0], '']]), q = [state[0]];
  for (const c of q) DK.forEach((d, i) => { const n = L.nb[c][i]; if (n >= 0 && !from.has(n) && boxAt(state, n) < 0) { from.set(n, from.get(c) + d); q.push(n); } });
  const path = from.get(goal); if (path) { queue = [...path.slice(1)]; tryMove(path[0]); }
}

const KEYS = { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R', w: 'U', s: 'D', a: 'L', d: 'R' };
function onKey(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (!$('levels').hidden) { if (k === 'Escape') { e.preventDefault(); closeLevels(); } return; }
  if (KEYS[k]) { e.preventDefault(); tryMove(KEYS[k]); }
  else if (k === 'z' || k === 'u' || k === 'Backspace') { e.preventDefault(); undo(); }
  else if (k === 'r') reset();
  else if (k === 'm') $('mute').click();
  else if (k === 'g') { if (!e.repeat) $('hint').click(); }
  else if (k === 'Escape' && one < 0 && !host.closest(':modal')) openLevels();
}
let hold;
$('undo').addEventListener('pointerdown', () => { clearInterval(hold); hold = setTimeout(() => { hold = setInterval(undo, 110); }, 380); });
for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $('undo').addEventListener(ev, () => { clearTimeout(hold); clearInterval(hold); });
$('undo').onclick = undo; $('reset').onclick = reset;
$('hint').onclick = () => {                  // it gives the answer away, so it takes two taps
  const ask = !showGoal && !sure; showGoal = !showGoal && !!sure; unsure();
  if (ask) { sure = setTimeout(() => { sure = 0; panel(); }, 3000); $('live').textContent = 'Tap again to show the hint.'; }
  panel();
};
$('prev').onclick = () => load(idx - 1); $('next').onclick = () => load(idx + 1);
$('menu').onclick = () => openLevels(); $('close').onclick = closeLevels;
$('levels').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { closeLevels(); load(+b.dataset.i); kick(); } });
const paintMute = () => { $('wave').style.opacity = sound ? 1 : 0; $('mute').setAttribute('aria-pressed', sound); };
$('mute').onclick = () => { sound = progress.sound = !sound; progress.save(); paintMute(); tone(330, .1); };
for (const id of ['prev', 'next']) $(id).addEventListener('click', kick);
const me = { host, app, key: onKey, blur: () => root.activeElement?.blur() };
const relayout = () => { if (L) { layout(); panel(); draw(); } if (arena.active === me || host.closest(':modal')) arena.settle(); };
watch(new ResizeObserver(relayout), $('stage'), app); addEventListener('resize', relayout, on);
if (page) addEventListener('hashchange', () => { const n = parseInt(location.hash.slice(1)); if (n && n - 1 !== idx) { load(n - 1); kick(); } }, on);

paintMute();
const firstOpen = LEVELS.slice(0, MAIN).findIndex((_, i) => !done.has(i));
load(one >= 0 ? one : (page && parseInt(location.hash.slice(1)) || (firstOpen < 0 ? 0 : firstOpen) + 1) - 1); kick();
Promise.all([400, 600].map(w => document.fonts.load(`${w} 20px ${w === 400 ? Kit.PIXEL : Kit.MONO}`, '1φε√∞≈⋱∫′ˣ⁻⁴⁵⁶²→−'))).then(relayout);

if (page) addEventListener('keydown', onKey, { ...on, capture: true });
else { arena.add(me); for (const ev of ['pointerdown', 'focusin']) app.addEventListener(ev, () => arena.pick(me)); }
progress.games.add(panel);
return {
  destroy() { gone = true; ctl.abort(); if (!page) arena.remove(me); observers.forEach(o => o.disconnect()); cancelAnimationFrame(raf); clearInterval(hold); unsure(); progress.games.delete(panel); root.innerHTML = ''; },
  get level() { return LEVELS[idx].name; }, get moves() { return past.length; }, get busy() { return !!anim || queue.length > 0; }, get won() { return !!dive; },
};
}

export { mount };
