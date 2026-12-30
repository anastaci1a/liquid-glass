#!/usr/bin/env node
'use strict';
// reference-twin.js: executable twin of ../10-popup.md. Node, no dependencies.
// Run: node reference-twin.js > reference-twin.out (one check reads row 9.4 of the FLUID-SPEC.md beside this file)
// Every number printed is a golden value of the model. Section numbers refer to ../10-popup.md.

const TAU = 2 * Math.PI;
const S = 0.7;            // rootSettings.speed (spec 3.1)
const TICK = 0.016;       // timeline timer period, s (spec 4.2)
const HZ = 60;            // frame rate of the golden tables
const SCREEN_SCALE = 3;   // reference screen scale (melt finish tolerance, spec 3.4)
const SPR = {             // [damping ratio, response s] (spec 3.2)
  eject: [0.75, 0.5 * S], absorb: [0.8, 0.7 * S], kick: [1, 0.2 * S],
  smoothOn: [1, 0.1 * S], smoothOff: [1, 0.6 * S],
  lensOffGrow: [1, 0.6 * S], lensOffShrink: [1, 0.4 * S],
  blurOutStep: [1, 0.3 * S], blurInStep: [0.8, 0.45 * S],
};
const LENS = { h0: 20, a0: -0.001, k: 75, D: 250 };
const MELT = 20, KICK0 = -80, KICK1 = 40, XBLUR = 4;
const REACH = 2.8;        // a body's distance is drawn over its box grown by this many melts on every side (spec 6.2)
const adm = stored => Math.ceil(stored * S / TICK - 1e-9) * TICK;   // admission data time (spec 4.2)
const T01 = adm(0.1), T012 = adm(0.12), T015 = adm(0.15000000000000002), T03 = adm(0.3);

const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
const roundAway = x => x < 0 ? -Math.floor(-x + 0.5) : Math.floor(x + 0.5);   // nearest, ties away from zero (spec 5.1)
const f = (x, w = 9, d = 3) => (Object.is(x, -0) ? 0 : x).toFixed(d).padStart(w);

// ---------- springs (spec 3.3): closed form, value and velocity carried across retargets ----------
function step(x, v0, target, zeta, resp, dt) {
  const w = TAU / resp, e0 = x - target;
  if (zeta < 1) {
    const wd = w * Math.sqrt(1 - zeta * zeta), a = zeta * w;
    const c = Math.cos(wd * dt), s = Math.sin(wd * dt), ex = Math.exp(-a * dt);
    const B = (v0 + a * e0) / wd;
    return { x: target + ex * (e0 * c + B * s), v: ex * (v0 * c - (a * B + wd * e0) * s) };
  }
  const ex = Math.exp(-w * dt), B = v0 + w * e0;
  return { x: target + ex * (e0 + B * dt), v: ex * (v0 - w * B * dt) };
}
class Ch {
  constructor(x, tol = 1e-6, plain = false) { this.x = x; this.v = 0; this.t = 0; this.tg = x; this.z = 1; this.r = 1; this.done = true; this.tol = tol; this.plain = plain; this.snap = 0; }
  st(t) { return this.done ? { x: this.x, v: 0 } : step(this.x, this.v, this.tg, this.z, this.r, t - this.t); }
  to(t, tg, sp) { const s = this.st(t); this.x = s.x; this.v = s.v; this.t = t; this.tg = tg; this.z = sp[0]; this.r = sp[1]; this.done = false; }
  tick(t) {   // finish rule (spec 3.4), evaluated at frames only
    if (this.done) return this.x;
    const s = this.st(t);
    const a = (this.tg - s.x) + (this.plain ? 0 : s.v * 2 * this.z / (TAU / this.r));
    if (Math.abs(a) <= this.tol) { this.snap = Math.max(this.snap, Math.abs(this.tg - s.x)); this.x = this.tg; this.v = 0; this.t = t; this.done = true; return this.x; }
    return s.x;
  }
}

// ---------- geometry (spec 5) ----------
const mid = r => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
function centred(c, w, h) { const x = roundAway(c.x - w / 2), y = roundAway(c.y - h / 2); return { x, y, w, h }; }
function geom(c) {
  const A = c.A, Q = c.Q, R = A;                       // stock: the pivot is the trigger's own preview (spec 2.3)
  const Ds = Math.min(A.w, A.h), mR = mid(R), mQ = mid(Q);
  const p = { x: clamp(mR.x, A.x + R.w / 2, A.x + A.w - R.w / 2), y: clamp(mR.y, A.y + R.h / 2, A.y + A.h - R.h / 2) };
  const P = centred(p, Q.w, Q.w), k = 0.5 * R.h / Math.max(Q.w, Q.h);
  const rj = Ds * 0.25 * 0.5;
  const J = centred({ x: clamp(0.75 * mR.x + 0.25 * mQ.x, Q.x + rj, Q.x + Q.w - rj), y: clamp(0.75 * mR.y + 0.25 * mQ.y, Q.y + rj, Q.y + Q.h - rj) }, Ds, Ds);
  const cK = c.up ? 1 : 0;                              // the menu's list view keeps the edge at the trigger: its anchor y on a phone (spec 5.4)
  const sH = clamp((Q.h - 60) / 140, 0.5, 1);
  const tz = clamp((Q.h - 215) / 305, 0, 1), Z = (1 - tz) * 1.65 + tz * 1.2;
  return { A, Q, Ds, P, pc: mid(P), k, J, jc: mid(J), rj, cK, sH, K0: (2 * cK - 1) * KICK0 * sH, K1: (2 * cK - 1) * KICK1 * sH, Z,
    fOpen: Math.min(Math.min(Q.w, Q.h) / LENS.D, 1), fClose: Math.min(Ds / LENS.D, 1) };
}

// ---------- one flight owner: two slots, one timeline, one lens layer (spec 4 to 9) ----------
class Flight {
  constructor(c) { this.c = c; this.g = geom(c); this.ev = []; this.fresh(); }
  fresh() {   // Source installed directly on fresh slots (spec 4.3)
    const g = this.g, A = g.A, Q = g.Q, mA = mid(A);
    const slot = (w, h, cx, cy, sc, rad) => ({ w: new Ch(w), h: new Ch(h), cx: new Ch(cx), cy: new Ch(cy), sc: new Ch(sc), rad: new Ch(rad), ks: new Ch(sc), ka: new Ch(0) });
    this.s0 = slot(Q.w, Q.w, g.pc.x, g.pc.y, g.k, Q.w / 2);
    this.s1 = slot(A.w, A.h, mA.x, mA.y, 1, A.r);
    this.pm = new Ch(0); this.pt = new Ch(1);
    this.melt = new Ch(0, 1 / (SCREEN_SCALE * SCREEN_SCALE), true);
    this.lh = new Ch(LENS.h0, 0.0025); this.la = new Ch(LENS.a0, 0.0025);
    this.zs = new Ch(1); this.lb = new Ch(0);
  }
  restOpen() {   // static Open rest (spec 9.2); kick slot 1 as given
    const g = this.g, Q = g.Q, mQ = mid(Q), set = (ch, x) => { ch.x = x; ch.v = 0; ch.tg = x; ch.done = true; };
    const put = (s, w, h, cx, cy, sc, rad) => { set(s.w, w); set(s.h, h); set(s.cx, cx); set(s.cy, cy); set(s.sc, sc); set(s.rad, rad); set(s.ks, sc); set(s.ka, 0); };
    put(this.s0, Q.w, Q.h, mQ.x, mQ.y, 1, Q.r); put(this.s1, g.Ds, g.Ds, g.jc.x, g.jc.y, 0.25, g.Ds / 2);
    set(this.pm, 1); set(this.pt, 0); set(this.melt, 0); set(this.lh, 0); set(this.la, LENS.a0); set(this.zs, 1); set(this.lb, 0);
  }
  chans() { const o = []; for (const s of [this.s0, this.s1]) for (const k in s) o.push(s[k]); return o.concat([this.pm, this.pt, this.melt, this.lh, this.la, this.zs, this.lb]); }
  sched(t, fn) { this.ev.push({ t, fn }); this.ev.sort((a, b) => a.t - b.t); }
  admit(t) { while (this.ev.length && this.ev[0].t <= t + 1e-12) { const e = this.ev.shift(); e.fn(e.t); } }   // every action due at or before t runs at its own data time (spec 4.2)
  geo(t, s, sp, w, h, cx, cy, sc, rad) { s.w.to(t, w, sp); s.h.to(t, h, sp); s.cx.to(t, cx, sp); s.cy.to(t, cy, sp); s.sc.to(t, sc, sp); s.rad.to(t, rad, sp); s.ks.to(t, sc, sp); }
  open(t) {   // spec 4.4; a new morph first admits what is due, then drops every action not yet admitted, and resets no spring (spec 10)
    this.admit(t); this.ev = [];
    const g = this.g, Q = g.Q, mQ = mid(Q), E = SPR.eject;
    const body = (t, rad) => { this.geo(t, this.s0, E, Q.w, Q.h, mQ.x, mQ.y, 1, rad); this.geo(t, this.s1, E, g.Ds, g.Ds, g.jc.x, g.jc.y, 0.25, g.Ds / 2); };
    body(t, Q.w);                                                   // Expanded, Overrounded (Source and Collapsed Source are superseded in the drain)
    this.pm.to(t, 1, E); this.pt.to(t, 0, E);
    this.s0.ka.to(t, g.K0, SPR.kick);                               // Kick (slot 0 only)
    this.melt.to(t, MELT, SPR.smoothOn);                            // Smooth on
    this.lh.to(t, LENS.k * g.fOpen, E); this.la.to(t, Math.min(-LENS.k * g.fOpen, LENS.a0), E);   // Lens on, Change lensing dimension
    this.zs.to(t, g.Z, SPR.blurOutStep); this.lb.to(t, XBLUR, SPR.blurOutStep);                 // Blur out
    this.sched(t + T01, t => { body(t, Q.r); this.s0.ka.to(t, 0, E); });                        // Fully expanded, Unkick
    this.sched(t + T012, t => { this.lh.to(t, 0, SPR.lensOffGrow); this.la.to(t, LENS.a0, SPR.lensOffGrow); this.zs.to(t, 1, SPR.blurInStep); this.lb.to(t, 0, SPR.blurInStep); });
    this.sched(t + T03, t => this.melt.to(t, 0, SPR.smoothOff));
  }
  close(t) {  // spec 4.5
    this.admit(t); this.ev = [];
    const g = this.g, A = g.A, Q = g.Q, mA = mid(A), B = SPR.absorb;
    this.geo(t, this.s0, B, Q.w, Q.w, g.pc.x, g.pc.y, g.k, Q.w / 2);    // Fully expanded then Source, one drain
    this.geo(t, this.s1, B, A.w, A.h, mA.x, mA.y, 1, A.r);
    this.pm.to(t, 0, B); this.pt.to(t, 1, B);
    this.s0.ka.to(t, g.K0, SPR.kick); this.s1.ka.to(t, g.K1, B);         // Kick ejectee, Kick source
    this.melt.to(t, MELT, SPR.smoothOn);
    this.lh.to(t, LENS.k * g.fClose, B); this.la.to(t, Math.min(-LENS.k * g.fClose, LENS.a0), B);
    this.zs.to(t, g.Z, SPR.blurOutStep); this.lb.to(t, XBLUR, SPR.blurOutStep);
    this.sched(t + T01, t => { this.s0.ka.to(t, 0, B); this.melt.to(t, 0, SPR.smoothOff); this.lh.to(t, 0, SPR.lensOffShrink); this.la.to(t, LENS.a0, SPR.lensOffShrink); this.zs.to(t, 1, SPR.blurInStep); this.lb.to(t, 0, SPR.blurInStep); });
    this.sched(t + T015, t => this.s1.ka.to(t, 0, B));
  }
  frame(t) {
    this.admit(t);
    const g = this.g, body = s => {
      const w = s.w.tick(t), h = s.h.tick(t), sc = s.sc.tick(t), rad = s.rad.tick(t), ka = s.ka.tick(t), ks = s.ks.tick(t);
      return { cx: s.cx.tick(t), cy: s.cy.tick(t) + ka * ks, W: w * sc, H: h * sc, r: clamp(rad, 0, Math.min(w, h) / 2) * sc, sc, ka, ks, dy: ka * ks, lane: rad };
    };
    const b0 = body(this.s0), b1 = body(this.s1);
    const pm = this.pm.tick(t), pt = this.pt.tick(t), melt = this.melt.tick(t), lh = this.lh.tick(t), la = this.la.tick(t), zs = this.zs.tick(t), lb = this.lb.tick(t);
    const content = (p, flag, sc) => { const op = flag ? clamp(p, 0, 1) : clamp(p / 0.65, 0, 1), xb = flag ? Math.max(0, XBLUR * (1 - p)) : 0; return { op, xb, sb: Math.hypot(xb * sc * zs, Math.max(0, lb)) }; };
    return { t, b0, b1, pm, pt, melt, lh, la, zs, lb, zf: (zs - 1) / (g.Z - 1), c0: content(pm, this.c.Gm, b0.sc), c1: content(pt, this.c.Gb, b1.sc), frost: clamp(pm, 0, 1) };
  }
  idle() { return !this.ev.length && this.chans().every(c => c.done); }
}

// ---------- outline analysis (spec 6) ----------
function sd(b, x, y) {   // signed distance to a drawn rounded rectangle
  const qx = Math.abs(x - b.cx) - b.W / 2 + b.r, qy = Math.abs(y - b.cy) - b.H / 2 + b.r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - b.r;
}
function boundary(b, n = 720) {
  const pts = [], hw = b.W / 2 - b.r, hh = b.H / 2 - b.r;
  for (let i = 0; i < n; i++) { const a = TAU * i / n, cx = Math.cos(a), cy = Math.sin(a); pts.push([b.cx + Math.sign(cx) * hw + b.r * cx, b.cy + Math.sign(cy) * hh + b.r * cy]); }
  if (hw > 0 || hh > 0) for (let i = 0; i <= 40; i++) { const u = -1 + i / 20; pts.push([b.cx + u * hw, b.cy - b.H / 2], [b.cx + u * hw, b.cy + b.H / 2], [b.cx - b.W / 2, b.cy + u * hh], [b.cx + b.W / 2, b.cy + u * hh]); }
  return pts;
}
// relation of two drawn bodies: gap > 0 separate; nest 1 = a inside b, 2 = b inside a; depth = how far inside (pt)
function relation(a, b) {
  let minAB = Infinity, maxAB = -Infinity, minBA = Infinity, maxBA = -Infinity;
  for (const [x, y] of boundary(a)) { const d = sd(b, x, y); minAB = Math.min(minAB, d); maxAB = Math.max(maxAB, d); }
  for (const [x, y] of boundary(b)) { const d = sd(a, x, y); minBA = Math.min(minBA, d); maxBA = Math.max(maxBA, d); }
  const nest = maxAB <= 0 ? 1 : maxBA <= 0 ? 2 : 0;
  return { gap: Math.min(minAB, minBA), nest, depth: nest === 1 ? -maxAB : nest === 2 ? -maxBA : 0 };
}
// ---------- melt (spec 6.2, 6.5): the picture of distance, QuartzCore's passes over it, and the resolve ----------
const TAPS = {            // [offset, weight], each offset but 0 taken at + and -, in pixels of the picture read (spec 6.5)
  4: [[0, 0.18899369], [1.9716856, 0.16900714], [3.9435523, 0.12085755], [5.9157763, 0.06910989], [7.8885255, 0.03159967], [9.8619537, 0.01155237], [11.8362007, 0.00337652]],
  2: [[0, 0.25342491], [1.9513265, 0.20945647], [3.9035668, 0.11824646], [5.8575673, 0.04558462]],
};
const SHRUNK = { 4: v => v / 16 - 1.1025, 2: v => v / 4 - 2.56 };   // what is left of v after a shrink
function meltPlan(melt) {   // melt in pt -> the shrinks, the rounds of blur and v of each round
  const v0 = (melt * SCREEN_SCALE) ** 2, big = v0 > 100, shrinks = []; let v = v0;
  while (SHRUNK[4](v) >= (big ? 7.5 : 3.5)) { shrinks.push(4); v = SHRUNK[4](v); }
  while (v > (big ? 56.25 : 12.25)) { shrinks.push(2); v = SHRUNK[2](v); }
  const small = v <= 0.6, rounds = small ? 1 : Math.ceil(v / 37.21);
  return { v0, shrinks, size: shrinks.reduce((a, b) => a * b, 1), v, small, rounds, each: v / rounds };
}
function blurTaps(v) {
  const w = []; let sum = 0; for (let k = 0; k <= 13; k++) { w.push(Math.exp(-k * k / (2 * v))); sum += (k ? 2 : 1) * w[k]; }
  const n = w.map(x => x / sum), taps = [[n[1] / (n[0] / 2 + n[1]), 0.5]];
  for (let j = 1; j <= 6; j++) { const a = n[2 * j], b = n[2 * j + 1], s = a + b; if (s >= 0.002) { taps.push([2 * j + b / s, s]); taps[0][1] -= s; } }
  return taps;
}
const smallBlurOffset = v => { const e = Math.exp(-1 / (2 * v)); return 4 * e / (1 + 2 * e) ** 2; };
// the taps as one row of weights on whole pixels: small pixel i reads around f (i + 1/2), linear filter
function kernel(taps, f) {
  const at = new Map(), c = f / 2 - 0.5, add = (p, w) => { const i = Math.floor(p + 1e-12), u = p - i; at.set(i, (at.get(i) || 0) + w * (1 - u)); if (u > 1e-12) at.set(i + 1, (at.get(i + 1) || 0) + w * u); };
  for (const [o, w] of taps) if (o === 0) add(c, w); else { add(c + o, w); add(c - o, w); }
  const lo = Math.min(...at.keys()), hi = Math.max(...at.keys()), k = []; for (let i = lo; i <= hi; i++) k.push(at.get(i) || 0);
  return { lo, k: Float64Array.from(k) };
}
// one pass across (down: transposed). Beyond the edge the outermost pixel is repeated. Returns the picture turned by 90 degrees, so across then down is this twice
function passTurned(src, nx, ny, f, K) {
  const mx = Math.ceil(nx / f), out = new Float32Array(mx * ny), { lo, k } = K, n = k.length, half = n >> 1, last = n - 1, line = new Float64Array(nx + 2 * n + 2 * f), pad = n + f;
  for (let j = 0; j < ny; j++) {
    const row = j * nx; for (let i = 0; i < pad; i++) { line[i] = src[row]; line[pad + nx + i] = src[row + nx - 1]; }
    for (let i = 0; i < nx; i++) line[pad + i] = src[row + i];
    for (let i = 0; i < mx; i++) { let a = 0; const b = pad + f * i + lo; if (n & 1) a = k[half] * line[b + half]; for (let q = 0; q < half; q++) a += k[q] * (line[b + q] + line[b + last - q]); out[i * ny + j] = a; }
  }
  return { p: out, nx: ny, ny: mx };
}
const twice = (s, f, K) => { const a = passTurned(s.p, s.nx, s.ny, f, K); return passTurned(a.p, a.nx, a.ny, f, K); };
const acrossOnly = (s, f, K) => { const a = passTurned(s.p, s.nx, 1, f, K); return { p: a.p, nx: a.ny, ny: 1 }; };
function blurPicture(s, plan, pass = twice) {
  for (const f of plan.shrinks) s = pass(s, f, kernel(TAPS[f], f));
  const K = kernel(plan.small ? [[smallBlurOffset(plan.v), 0.5]] : blurTaps(plan.each), 1);   // the small blur's four corners, a quarter each, are one half at +- its offset across, then down
  for (let n = 0; n < plan.rounds; n++) s = pass(s, 1, K);
  return s;
}
// the blurred coverage: 1 in the grown boxes, 0 elsewhere. A box is a row times a column, so each is blurred by itself; two boxes are their sum less what both hold. null: 1 everywhere
function coverage(boxes, X, Y, nx, ny, plan) {
  if (boxes.some(g => g.x0 === X && g.y0 === Y && g.x1 === X + nx && g.y1 === Y + ny)) return null;
  const both = boxes.length > 1 ? [[-1, { x0: Math.max(...boxes.map(g => g.x0)), y0: Math.max(...boxes.map(g => g.y0)), x1: Math.min(...boxes.map(g => g.x1)), y1: Math.min(...boxes.map(g => g.y1)) }]] : [];
  const line = (n, a, b) => blurPicture({ p: new Float32Array(n).fill(1, a, Math.max(a, b)), nx: n, ny: 1 }, plan, acrossOnly).p;
  const parts = [...boxes.map(g => [1, g]), ...both].map(([w, g]) => [w, line(nx, g.x0 - X, g.x1 - X), line(ny, g.y0 - Y, g.y1 - Y)]);
  const mx = parts[0][1].length, my = parts[0][2].length, p = new Float32Array(mx * my);
  for (const [w, a, b] of parts) for (let j = 0; j < my; j++) for (let i = 0; i < mx; i++) p[j * mx + i] += w * a[i] * b[j];
  return { p, nx: mx, ny: my };
}
// the picture of distance before the blur: in every pixel of a body's grown box the least signed distance of the bodies drawn there; 0 where none is
function distances(bodies, boxes, X, Y, nx, ny) {
  const p = new Float32Array(nx * ny).fill(Infinity);
  bodies.forEach((b, q) => {
    const g = boxes[q], r = b.r, hh = b.H / 2 - r, i0 = g.x0 - X, i1 = g.x1 - X, across = new Float64Array(nx);
    for (let i = i0; i < i1; i++) across[i] = Math.abs((i + X + 0.5) / SCREEN_SCALE - b.cx) - b.W / 2 + r;
    for (let j = g.y0 - Y; j < g.y1 - Y; j++) {
      const qy = Math.abs((j + Y + 0.5) / SCREEN_SCALE - b.cy) - hh, qy2 = qy * qy;
      for (let i = i0, o = j * nx + i0; i < i1; i++, o++) { const qx = across[i], d = (qx > 0 && qy > 0 ? Math.sqrt(qx * qx + qy2) : qx > qy ? qx : qy) - r; if (d < p[o]) p[o] = d; }
    }
  });
  for (let o = 0; o < p.length; o++) if (p[o] > 1e9) p[o] = 0;
  return p;
}
// a value of a full-size pixel, enlarged linearly from the smallest picture
function enlarged(s, f, i, j) {
  const u = clamp((i + 0.5) / f - 0.5, 0, s.nx - 1), v = clamp((j + 0.5) / f - 0.5, 0, s.ny - 1), a = Math.floor(u), b = Math.floor(v), x = u - a, y = v - b, o = b * s.nx + a, r = x ? 1 : 0, l = y ? s.nx : 0;
  return (1 - y) * ((1 - x) * s.p[o] + x * s.p[o + r]) + y * ((1 - x) * s.p[o + l] + x * s.p[o + l + r]);
}
// the melted picture of a frame's bodies: at(i, j) = blurred distance / blurred coverage of the full-size pixel (i, j) counted from (X, Y), Infinity where the coverage is below 1/2. The outline is where it is 0.
// The boxes are rounded out to whole pixels. The way is not carried: the outline does not need it. blur: the passes of 6.5, or another blur to compare with
const pictures = new WeakMap();
function melted(bodies, melt, blur = blurPicture) {
  const kept = pictures.get(bodies[0]); if (kept && kept.other === bodies[1] && kept.blur === blur && kept.melt === melt) return kept;
  const m = REACH * melt, boxes = bodies.map(b => ({ x0: Math.floor((b.cx - b.W / 2 - m) * SCREEN_SCALE), y0: Math.floor((b.cy - b.H / 2 - m) * SCREEN_SCALE), x1: Math.ceil((b.cx + b.W / 2 + m) * SCREEN_SCALE), y1: Math.ceil((b.cy + b.H / 2 + m) * SCREEN_SCALE) }));
  const X = Math.min(...boxes.map(g => g.x0)), Y = Math.min(...boxes.map(g => g.y0)), nx = Math.max(...boxes.map(g => g.x1)) - X, ny = Math.max(...boxes.map(g => g.y1)) - Y;
  const plan = blur === blurPicture ? meltPlan(melt) : { size: 1, sigma: melt * SCREEN_SCALE }, d = blur({ p: distances(bodies, boxes, X, Y, nx, ny), nx, ny }, plan), c = blur === blurPicture ? coverage(boxes, X, Y, nx, ny, plan) : null;
  const at = (i, j) => { if (i < 0 || j < 0 || i >= nx || j >= ny) return Infinity; const w = c ? enlarged(c, plan.size, i, j) : 1; return w < 0.5 ? Infinity : enlarged(d, plan.size, i, j) / w; };
  const depth = (x, y) => -at(Math.floor(x * SCREEN_SCALE) - X, Math.floor(y * SCREEN_SCALE) - Y);   // + inside, at the pixel that holds the point
  const pic = { X, Y, at, depth, plan, other: bodies[1], blur, melt }; pictures.set(bodies[0], pic); return pic;
}
// connected parts of the melted outline (each of 1 pt^2 or more) and its box, on every nth pixel of the hard union's box and 1 pt around it
function outlineBox(m, bodies, nth) {
  const hard = { x0: Math.min(...bodies.map(b => b.cx - b.W / 2)), y0: Math.min(...bodies.map(b => b.cy - b.H / 2)), x1: Math.max(...bodies.map(b => b.cx + b.W / 2)), y1: Math.max(...bodies.map(b => b.cy + b.H / 2)) };
  const i0 = Math.floor((hard.x0 - 1) * SCREEN_SCALE) - m.X, j0 = Math.floor((hard.y0 - 1) * SCREEN_SCALE) - m.Y, h = nth / SCREEN_SCALE, nx = Math.ceil((hard.x1 - hard.x0 + 2) / h) + 1, ny = Math.ceil((hard.y1 - hard.y0 + 2) / h) + 1;
  const F = new Float64Array(nx * ny); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[j * nx + i] = m.at(i0 + i * nth, j0 + j * nth);
  const seen = new Uint8Array(nx * ny), st = []; let comps = 0;
  for (let s = 0; s < nx * ny; s++) if (F[s] <= 0 && !seen[s]) {
    let cnt = 0; st.push(s); seen[s] = 1; const go = q => { if (!seen[q] && F[q] <= 0) { seen[q] = 1; st.push(q); } };
    while (st.length) { const q = st.pop(), i = q % nx, j = (q - i) / nx; cnt++; if (i > 0) go(q - 1); if (i < nx - 1) go(q + 1); if (j > 0) go(q - nx); if (j < ny - 1) go(q + nx); }
    if (cnt * h * h >= 1) comps++;
  }
  const bb = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }, X = i => (m.X + i0 + i * nth + 0.5) / SCREEN_SCALE, Y = j => (m.Y + j0 + j * nth + 0.5) / SCREEN_SCALE;
  for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const q = j * nx + i, v = F[q]; if (v > 0) continue; const to = w => v / (v - w);   // the share of a step at which it is 0
    if (F[q - 1] > 0) bb.x0 = Math.min(bb.x0, X(i - to(F[q - 1]))); if (F[q + 1] > 0) bb.x1 = Math.max(bb.x1, X(i + to(F[q + 1])));
    if (F[q - nx] > 0) bb.y0 = Math.min(bb.y0, Y(j - to(F[q - nx]))); if (F[q + nx] > 0) bb.y1 = Math.max(bb.y1, Y(j + to(F[q + nx]))); }
  return { comps, bb, hard };
}

// ---------- content clip and lens composition (spec 7.1, 8.2, 8.5; invariant 3) ----------
const EPS = 1e-9;
// a slot's aperture zooms with its content: scale Ze about the aperture's top-centre (spec 2.9; the origin is gap Z1)
const zoomed = (b, ze) => ({ cx: b.cx, cy: b.cy - b.H / 2 + ze * b.H / 2, W: b.W * ze, H: b.H * ze, r: b.r * ze });
const within = (b, x, y, tol = 0) => { const qx = Math.abs(x - b.cx) - b.W / 2 + b.r, qy = Math.abs(y - b.cy) - b.H / 2 + b.r, r = b.r + tol; return qx > 0 && qy > 0 ? qx * qx + qy * qy <= r * r : Math.max(qx, qy) <= r; };
// the frame's draw list: one lens record over the union; the glass and both contents are drawn under it
function compose(fr) {
  const lens = { height: fr.lh, amount: fr.la, lambda: (Math.abs(fr.la) - 0.001) / LENS.k, bodies: [fr.b0, fr.b1], sigma: fr.melt };
  const item = (slot, b, c) => ({ slot, body: b, clip: zoomed(b, fr.zs), mask: lens, lens, op: c.op });
  return { lenses: [lens], glass: { bodies: [fr.b0, fr.b1], sigma: fr.melt, lens }, items: [item(0, fr.b0, fr.c0), item(1, fr.b1, fr.c1)] };
}
const sameOutline = (a, b) => a.sigma === b.sigma && a.bodies.length === b.bodies.length && a.bodies.every((x, i) => x === b.bodies[i]);
// inside test of an outline record (spec 6.2) on a 2 pt lattice; the hard union at melt 0
function outlineOf(rec) {
  const x0 = Math.min(...rec.bodies.map(b => b.cx - b.W / 2)), y0 = Math.min(...rec.bodies.map(b => b.cy - b.H / 2));
  if (rec.sigma === 0) return { x0, y0, at: (x, y) => rec.bodies.some(b => within(b, x, y)) };
  const m = melted(rec.bodies, rec.sigma); return { x0, y0, at: (x, y) => m.depth(x, y) >= 0 };
}

// ---------- material (spec 11): Localica grading on main 9dee2270, blur radius to sigma ----------
const TBL = [[2, 5.165593576], [2.625, 5.755008754], [3, 6.062170952]];
function glassBlurRadiusPx(density) { const k = clamp(density, 2, 3); const [a, b] = k <= 2.625 ? [TBL[0], TBL[1]] : [TBL[1], TBL[2]]; return (a[1] + (b[1] - a[1]) * (k - a[0]) / (b[0] - a[0])) / 0.1; }
function backdrop(frost, density) {
  const blur = glassBlurRadiusPx(density) * (0.2 + 0.8 * frost);          // LiquidGlass.kt:303-304, appearance blur 0.2
  const sc = clamp((blur - 1) / 5, 0, 1), res = 1 - 0.5 * (sc * sc * (3 - 2 * sc));   // :310-311
  const radius = blur * res, sigma = 0.57735 * radius + 0.5;               // BlurEffect radius -> Skia sigma, in recording pixels
  return { blur, res, radius, sigmaRec: sigma, sigmaPx: sigma / res, sigmaDp: sigma / res / density };
}
const blurRadiusForSigma = sigmaPx => sigmaPx > 0.5 ? (sigmaPx - 0.5) / 0.57735 : 0;

// ---------- cases (spec 13). Points, origin at the window's top-left, y down. Screen 393 x 852. ----------
const CASES = {
  'fixture':  { note: 'audit worked fixture (menu below the trigger: not stock placement; regression only)', A: { x: 328, y: 58, w: 44, h: 44, r: 22 }, Q: { x: 130, y: 110, w: 250, h: 300, r: 25 }, Gm: true, Gb: true },
  'circle':   { note: 'circle button to menu, stock covering placement (footage P1)', A: { x: 234, y: 47, w: 44, h: 44, r: 22 }, Q: { x: 33, y: 46, w: 252, h: 238, r: 26 }, Gm: true, Gb: true },
  'pill':     { note: 'pill button to menu, menu grows upward over the pill', A: { x: 137, y: 600, w: 120, h: 44, r: 22 }, Q: { x: 72, y: 407, w: 250, h: 238, r: 26 }, up: true, Gm: true, Gb: true },
  'picker':   { note: 'dropdown picker field to menu', A: { x: 24, y: 300, w: 200, h: 36, r: 10 }, Q: { x: 17, y: 299, w: 214, h: 196, r: 22 }, Gm: true, Gb: true },
  'toolbar':  { note: 'bottom toolbar item to menu, menu grows up and left', A: { x: 331, y: 790, w: 44, h: 44, r: 22 }, Q: { x: 130, y: 547, w: 252, h: 288, r: 26 }, up: true, Gm: true, Gb: true },
  'listitem': { note: 'plain (no glass) trailing button of a list row to a short menu', A: { x: 341, y: 420, w: 32, h: 32, r: 16 }, Q: { x: 128, y: 419, w: 252, h: 150, r: 26 }, Gm: true, Gb: false },
  'toolbar2': { note: 'second toolbar item, for the overlapping flights', A: { x: 275, y: 790, w: 44, h: 44, r: 22 }, Q: { x: 74, y: 547, w: 252, h: 288, r: 26 }, up: true, Gm: true, Gb: true },
};

// run a flight: cmds = [{t, kind}] at frame times; start = 'closed' | 'open'. One loop for both sampling rates: the frame runner (60 Hz) and the 1 ms scan
function run(name, cmds, start = 'closed', maxFrames = 400, pre = null, hz = HZ) {
  const fl = new Flight(CASES[name]); if (start === 'open') fl.restOpen(); if (pre) pre(fl);
  const frames = []; let ci = 0;
  for (let n = 0; n < maxFrames; n++) {
    const t = n / hz;
    while (ci < cmds.length && cmds[ci].t <= t + 1e-9) { fl[cmds[ci].kind](cmds[ci].t); ci++; }
    frames.push(fl.frame(t));
    if (ci >= cmds.length && fl.idle()) break;
  }
  return { fl, frames };
}
const scan = (name, cmds, start) => run(name, cmds, start, 451, null, 1000).frames;   // the 1 ms scan: one sample per millisecond, 0 to 450 ms

const out = []; const P = s => out.push(s);
let fails = 0; const check = (ok, label) => { if (!ok) fails++; P(`${ok ? 'PASS' : 'FAIL'}  ${label}`); return ok; };

// the number of parts alone, for the 1 ms scan. A body that holds the other and is no thinner than 2.6 melts is one part without a picture: the blurred distance of one convex body is convex, and below 0 in its middle
function partsOf(fr) {
  const rel = relation(fr.b0, fr.b1), o = rel.nest === 1 ? fr.b1 : fr.b0;
  if (fr.melt === 0) return { rel, comps: rel.gap > 0 ? 2 : 1 };
  return { rel, comps: rel.nest && Math.min(o.W, o.H) >= 2.6 * fr.melt ? 1 : outlineBox(melted([fr.b0, fr.b1], fr.melt), [fr.b0, fr.b1], SCREEN_SCALE).comps };
}
function analyse(fr, grid) {   // in0 / in1: is that slot's centre inside the melted outline
  const rel = relation(fr.b0, fr.b1); let comps = rel.gap > 0 ? 2 : 1, in0 = true, in1 = true;
  if (grid && fr.melt > 0) { const m = melted([fr.b0, fr.b1], fr.melt); comps = outlineBox(m, [fr.b0, fr.b1], SCREEN_SCALE).comps; in0 = m.depth(fr.b0.cx, fr.b0.cy) >= 0; in1 = m.depth(fr.b1.cx, fr.b1.cy) >= 0; }
  return { rel, comps, in0, in1, bridged: rel.gap > 0 && comps === 1 && in0 && in1 ? 1 : 0 };
}
function table(frames, grid, every = 1) {
  P(' fr    t ms | slot 0 drawn: cx       cy        W        H        r    scale   kickdy | slot 1 drawn: cx       cy        W        H        r    scale   kickdy |    melt   lens h   lens a |  menu p  op   xblur  scr-blur | trig p  op   xblur  scr-blur |     Ze  lens-blur |  frost  bd-sigma dp |  gap pt  nest comps');
  const an = [];
  frames.forEach((fr, n) => {
    const a = analyse(fr, grid); an.push(a);
    if (n % every && n !== frames.length - 1 && n !== frames.length - 2) return;
    const b = x => `${f(x.cx, 9)}${f(x.cy, 9)}${f(x.W, 9)}${f(x.H, 9)}${f(x.r, 9)}${f(x.sc, 8, 4)}${f(x.dy, 9)}`;
    const c = (p, x) => `${f(p, 7, 4)}${f(x.op, 6, 3)}${f(x.xb, 7, 3)}${f(x.sb, 9, 3)}`;
    P(`${String(n).padStart(3)}${f(fr.t * 1000, 8, 1)} |      ${b(fr.b0)} |      ${b(fr.b1)} |${f(fr.melt, 8, 4)}${f(fr.lh, 9, 4)}${f(fr.la, 9, 4)} |${c(fr.pm, fr.c0)} |${c(fr.pt, fr.c1)} |${f(fr.zs, 7, 4)}${f(fr.lb, 9, 4)}   |${f(fr.frost, 7, 4)}${f(backdrop(fr.frost, 3).sigmaDp, 10, 3)}    |${f(a.rel.gap, 8, 2)}${String(a.rel.nest).padStart(5)}${String(a.comps).padStart(5)}${a.bridged ? ' bridged' : ''}${a.in0 ? '' : ' slot-0-centre-out'}${a.in1 ? '' : ' slot-1-centre-out'}`);
  });
  return an;
}
const near = (a, b, tol) => Math.abs(a - b) <= tol;
const discInside = (b, Q, extra = 0) => -sd({ cx: Q.x + Q.w / 2, cy: Q.y + Q.h / 2, W: Q.w, H: Q.h, r: Q.r }, b.cx, b.cy) - Math.max(b.W, b.H) / 2 - extra;
const snapMax = fl => { const g = Math.max(...[fl.s0, fl.s1].flatMap(s => Object.values(s).map(c => c.snap)), fl.pm.snap, fl.pt.snap, fl.zs.snap, fl.lb.snap); return { geometry: g, melt: fl.melt.snap, lens: Math.max(fl.lh.snap, fl.la.snap) }; };

function staticClosed(fr, g, label) {
  const A = g.A, mA = mid(A), b0in = relation(fr.b0, fr.b1);
  check(near(fr.b1.cx, mA.x, 1e-6) && near(fr.b1.cy, mA.y, 1e-6) && near(fr.b1.W, A.w, 1e-6) && near(fr.b1.H, A.h, 1e-6) && near(fr.b1.r, A.r, 1e-6), `${label}: slot 1 is the static trigger body exactly`);
  check(b0in.nest === 1, `${label}: slot 0 circle (d ${f(fr.b0.W, 0, 3)}) lies inside the trigger body by ${f(b0in.depth, 0, 3)} pt, so the union is the trigger alone`);
  check(fr.melt === 0 && Math.abs(fr.la) <= 0.001 + 1e-9 && fr.zs === 1 && fr.lb === 0 && fr.b0.dy === 0 && fr.b1.dy === 0, `${label}: melt 0, displacement amount ${f(fr.la, 0, 4)}, zoom 1, blur 0, kick 0`);
  check(fr.pt === 1 && fr.pm === 0 && fr.frost === 0, `${label}: trigger content p 1, menu content p 0, material frost 0`);
}
function staticOpen(fr, g, label, strandedOk = false, stock = true) {
  const Q = g.Q, mQ = mid(Q), m = discInside(fr.b1, Q);
  check(near(fr.b0.cx, mQ.x, 1e-6) && near(fr.b0.cy, mQ.y, 1e-6) && near(fr.b0.W, Q.w, 1e-6) && near(fr.b0.H, Q.h, 1e-6) && near(fr.b0.r, Q.r, 1e-6), `${label}: slot 0 is the static menu body exactly`);
  if (stock || m >= 0) check(m >= 0, `${label}: droplet (d ${f(fr.b1.W, 0, 3)}, kick offset ${f(fr.b1.dy, 0, 3)}) lies inside the menu body by ${f(m, 0, 3)} pt, so the union is the menu alone`);
  else P(`NOTE  ${label}: droplet (d ${f(fr.b1.W, 0, 3)}, kick offset ${f(fr.b1.dy, 0, 3)}) reaches ${f(-m, 0, 3)} pt outside the menu body; this placement is not stock (the menu does not cover its trigger)`);
  check(fr.melt === 0 && Math.abs(fr.la) <= 0.001 + 1e-9 && fr.zs === 1 && fr.lb === 0 && fr.b0.dy === 0 && (strandedOk || fr.b1.dy === 0), `${label}: melt 0, displacement amount ${f(fr.la, 0, 4)}, zoom 1, blur 0, kick 0${strandedOk ? ' on slot 0 (slot 1 kick as reported)' : ''}`);
  check(fr.pm === 1 && fr.pt === 0 && fr.frost === 1, `${label}: menu content p 1, trigger content p 0, material frost 1`);
}
function snapReport(fl, label) { const s = snapMax(fl); check(s.geometry <= 1e-3 && s.melt <= 1 / 9 + 1e-12 && s.lens <= 0.01, `${label}: largest value step at a finish snap: geometry/content/zoom ${s.geometry.toExponential(2)}, melt ${f(s.melt, 0, 4)} pt, lens ${s.lens.toExponential(2)} (no visible step into the static frame)`); }
// the kick a flight takes (spec 5.4): c is the anchor y of the menu's list view, on a phone 0 when the menu grows down and 1 when it grows up.
// The expected sH, K0 and K1 are written out here from the case's rects; geom() is only compared with them.
function kickReport(c, label) {
  const g = geom(c), A = c.A, Q = c.Q, ratio = Math.min(Math.max((A.y + A.h / 2 - Q.y) / Q.h, 0), 1);
  const cE = c.up ? 1 : 0, sE = Math.min(Math.max((Q.h - 60) / 140, 0.5), 1), k0 = (2 * cE - 1) * -80 * sE, k1 = (2 * cE - 1) * 40 * sE;
  check(near(g.cK, cE, 1e-12) && near(g.sH, sE, 1e-12) && near(g.K0, k0, 1e-12) && near(g.K1, k1, 1e-12) && (ratio > 0.5) === (cE === 1), `${label}: phone, menu grows ${c.up ? 'up' : 'down'} from its trigger: c = ${cE}, sH ${sE.toFixed(4)}, K0 ${k0.toFixed(3)}, K1 ${k1.toFixed(3)}; in a tablet window wider than two menus c would be the trigger's place in the menu, ${ratio.toFixed(4)}, and K0 ${((2 * ratio - 1) * -80 * sE).toFixed(3)}`);
}
// invariant 3 on every frame of a flight: the content clip (spec 8.2) and the shared lens (spec 7.1)
function clipLensReport(frames, label) {
  let samples = 0, escapes = 0, hidden = 0, over = 0, overAt = 0, under = 0, lensOk = true, lam = 0, lamAt = 0, zoomOk = true, zoomFrames = 0, zePeak = 1, zeAt = 0; const shown = [0, 0];
  for (const fr of frames) {
    const comp = compose(fr), L = comp.lenses[0], G = outlineOf(comp.glass);
    lensOk = lensOk && comp.lenses.length === 1 && L.bodies.length === 2 && comp.glass.lens === L && sameOutline(L, comp.glass) && comp.items.every(it => it.lens === L && it.mask === L);
    if (L.lambda > lam) { lam = L.lambda; lamAt = fr.t; }
    const masks = comp.items.map(it => sameOutline(it.mask, comp.glass) ? G : outlineOf(it.mask));
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const b of [...comp.glass.bodies, ...comp.items.map(it => it.clip)]) { x0 = Math.min(x0, b.cx - b.W / 2); x1 = Math.max(x1, b.cx + b.W / 2); y0 = Math.min(y0, b.cy - b.H / 2); y1 = Math.max(y1, b.cy + b.H / 2); }
    for (let j = Math.floor((y0 - G.y0) / 2); G.y0 + 2 * j <= y1; j++) for (let i = Math.floor((x0 - G.x0) / 2); G.x0 + 2 * i <= x1; i++) {
      const x = G.x0 + 2 * i, y = G.y0 + 2 * j, glass = G.at(x, y); samples++;
      comp.items.forEach((it, k) => {
        const drawn = within(it.clip, x, y, EPS) && masks[k].at(x, y);   // inside the zoomed aperture and inside the mask
        if (drawn) shown[k]++;
        if (drawn && !glass) escapes++;
        if (fr.zs >= 1 && glass && within(it.body, x, y) && !drawn) hidden++;
      });
    }
    if (fr.zs !== 1) zoomFrames++;
    if (fr.zs > zePeak) { zePeak = fr.zs; zeAt = fr.t; }
    for (const it of comp.items) {
      const b = it.body, a = it.clip;   // the aperture is the drawn body scaled by Ze about its top-centre (spec 8.5); written out here, not taken from zoomed()
      zoomOk = zoomOk && near(a.W, b.W * fr.zs, EPS) && near(a.H, b.H * fr.zs, EPS) && near(a.r, b.r * fr.zs, EPS) && near(a.cx, b.cx, EPS) && near(a.cy - a.H / 2, b.cy - b.H / 2, EPS);
      if (fr.zs < 1) under = Math.max(under, (1 - fr.zs) * Math.max(it.body.W / 2, it.body.H));
      let o = 0; for (const [x, y] of boundary(it.clip, 360)) o = Math.max(o, Math.min(sd(fr.b0, x, y), sd(fr.b1, x, y)));
      if (o > over) { over = o; overAt = fr.t; }
    }
  }
  const ends = [frames[0], frames[frames.length - 1]].every(fr => { const comp = compose(fr); return fr.zs === 1 && Math.abs(comp.lenses[0].lambda) <= EPS && comp.items.every(it => ['cx', 'cy', 'W', 'H', 'r'].every(k => near(it.clip[k], it.body[k], EPS))) && comp.items.some(it => it.op === 1) && comp.items.some(it => it.op === 0); });
  check(escapes === 0 && hidden === 0, `${label}: content clip: ${frames.length} frames, ${samples} samples on a 2 pt lattice, ${shown[0]} inside the menu content's clip and ${shown[1]} inside the trigger content's; none of them lies outside the melted outline, and while Ze >= 1 no sample of a slot's body inside the outline is hidden by that slot's zoomed aperture`);
  check(ends, `${label}: content clip on the first and last frame: each slot's aperture is its static body exactly (Ze 1), one content at opacity 1 and the other at 0, lens strength 0`);
  check(zoomOk && zoomFrames > 0, `${label}: zoomed aperture: on each of ${frames.length} frames each slot's aperture is its drawn body scaled by Ze (width, height and corner radius x Ze, about the body's top-centre); Ze differs from 1 on ${zoomFrames} of them and peaks at ${f(zePeak, 0, 4)} at ${f(zeAt * 1000, 0, 1)} ms, so an unzoomed aperture fails`);
  check(lensOk, `${label}: shared lens: one lens record on each of ${frames.length} frames; the glass and both contents are drawn under it and masked by its field, which is the outline's own (both bodies, sigma = melt); lens strength peaks at ${f(lam, 0, 3)} at ${f(lamAt * 1000, 0, 1)} ms`);
  P(`      ${label}: the zoomed aperture reaches up to ${f(over, 0, 1)} pt outside the hard union (at ${f(overAt * 1000, 0, 1)} ms); the outline mask removes that part. While Ze < 1 the zoomed aperture is at most ${f(under, 0, 3)} pt inside its body's sides and bottom`);
}
function zoomReport(frames, label) {   // gap Z1: the window-origin reading of the decompiled fixed point
  let lit = 0, at = 0;
  for (const fr of frames) for (const b of [fr.b0, fr.b1]) { const d = (fr.zs - 1) * Math.hypot(b.cx, b.cy); if (d > lit) { lit = d; at = fr.t; } }
  P(`      ${label}: the window-origin reading would move the content centre up to ${f(lit, 0, 1)} pt off the glass (at ${f(at * 1000, 0, 0)} ms)`);
}
function pinchReport(frames, an, label) {
  const ev = []; let bridgedFrames = 0, maxRatio = 0, creaseMin = Infinity, creaseAt = -1, out0 = [], out1 = [], none = [];
  frames.forEach((fr, n) => {
    const a = an[n]; if (a.bridged) { bridgedFrames++; maxRatio = Math.max(maxRatio, a.rel.gap / fr.melt); }
    if (!a.in0) out0.push(n); if (!a.in1) out1.push(n); if (a.comps === 0) none.push(n);
    if (n && a.comps !== an[n - 1].comps) ev.push(`frame ${n} (${f(fr.t * 1000, 0, 1)} ms): parts ${an[n - 1].comps} -> ${a.comps}, hard gap ${f(a.rel.gap, 0, 2)} pt, melt ${f(fr.melt, 0, 2)} pt, gap/melt ${f(a.rel.gap / Math.max(fr.melt, 1e-9), 0, 2)}`);
    if (a.rel.nest === 0 && a.rel.gap <= 0 && fr.melt < creaseMin && fr.t > 0) { creaseMin = fr.melt; creaseAt = n; }
  });
  const span = a => a.length ? `frames ${a[0]} to ${a[a.length - 1]} (${a.length})` : 'none';
  P(`      ${label}: frames with the hard bodies apart but joined by the melt: ${bridgedFrames}${bridgedFrames ? ` (largest gap/melt ${f(maxRatio, 0, 2)})` : ''}; slot 1 centre outside the melted outline: ${span(out1)}; slot 0 centre outside: ${span(out0)}; no melted outline at all: ${span(none)}`);
  P(`      ${label}: changes in the number of parts: ${ev.length ? '' : 'none'}`);
  ev.forEach(e => P(`        ${e}`));
  P(`      ${label}: smallest melt while the hard bodies cross without nesting (a concave crease exists): ${creaseAt < 0 ? 'never crossing' : `${f(creaseMin, 0, 3)} pt at frame ${creaseAt} (${f(creaseMin * SCREEN_SCALE, 0, 2)} px at scale 3)`}`);
}
// 1 ms scan for pinch-off (gap Q3): does the melted outline ever split into two parts
function pinchScan(name, cmds, start, label, stock = true) {
  let prev = 1; const ev = [];
  scan(name, cmds, start).forEach((fr, n) => {
    const a = partsOf(fr);
    if (a.comps !== prev) { ev.push(`${n} ms: ${prev} -> ${a.comps} (hard gap ${f(a.rel.gap, 0, 2)} pt, melt ${f(fr.melt, 0, 2)} pt, gap/melt ${f(a.rel.gap / Math.max(fr.melt, 1e-9), 0, 2)})`); prev = a.comps; }
  });
  const text = `${label}: 1 ms scan, 0 to 450 ms: ${ev.length ? 'the melted outline changes its number of parts: ' + ev.join('; ') : 'the melted outline is one part at every sample (no pinch-off)'}`;
  if (stock) check(ev.length === 0, text); else P(`NOTE  ${text}`);
}
// a reversal (spec 10.1, 10.2): cmds = [the first command, the reversal]. The expected values come from two other runs: the unreversed flight and the 1 ms scan
const frameDev = (x, y) => Math.max(...['pm', 'pt', 'melt', 'lh', 'la', 'zs', 'lb'].map(k => Math.abs(x[k] - y[k])), ...['b0', 'b1'].flatMap(s => ['cx', 'cy', 'W', 'H', 'r', 'sc', 'ka', 'ks', 'lane'].map(k => Math.abs(x[s][k] - y[s][k]))));
function reversalReport(name, cmds, start, frames, label) {
  const n = Math.round(cmds[1].t * HZ), solo = run(name, [cmds[0]], start).frames, ms = scan(name, cmds, start);
  check(frameDev(frames[n], solo[n]) <= 1e-9, `${label}: the reversal's first frame (frame ${n}, ${f(cmds[1].t * 1000, 0, 1)} ms) equals the unreversed flight at that time on every channel (within 1e-9): each action due by then has run at its own time, and the new queue starts on the live values`);
  let dev = 0, common = 0; for (let m = 0; m < ms.length; m += 50) { dev = Math.max(dev, frameDev(ms[m], frames[Math.round(m * HZ / 1000)])); common++; }
  check(ms.length === 451 && common === 10 && dev <= 1e-9, `${label}: the frame runner and the 1 ms scan agree on every channel at each of their ${common} common times (every 50 ms, 0 to 450 ms; within 1e-9)`);
}
function shrinkReport(frames, label) {
  for (const n of [1, 2, 3]) {
    const fr = frames[n], m = outlineBox(melted([fr.b0, fr.b1], fr.melt), [fr.b0, fr.b1], 1), r = Math.min(fr.b1.W, fr.b1.H) / 2;
    P(`      ${label} frame ${n}: melt ${f(fr.melt, 0, 4)} pt; hard union box (${f(m.hard.x0, 0, 2)}, ${f(m.hard.y0, 0, 2)})-(${f(m.hard.x1, 0, 2)}, ${f(m.hard.y1, 0, 2)}); melted box (${f(m.bb.x0, 0, 2)}, ${f(m.bb.y0, 0, 2)})-(${f(m.bb.x1, 0, 2)}, ${f(m.bb.y1, 0, 2)}); pull-in left ${f(m.bb.x0 - m.hard.x0, 0, 2)} top ${f(m.bb.y0 - m.hard.y0, 0, 2)} right ${f(m.hard.x1 - m.bb.x1, 0, 2)} bottom ${f(m.hard.y1 - m.bb.y1, 0, 2)} pt; first order sigma^2/(2r) on slot 1 = ${f(fr.melt * fr.melt / (2 * r), 0, 2)} pt`);
  }
}
// finish and settle (spec 9.4). A flight has settled on the first frame from which, to its end, the melt is 0 and one body lies inside the other: the outline is then the outer body alone.
// outline = the largest distance between that body's outline and the static shape's over those frames; side = the largest offset of one of its four sides. The static shape is written out here from the case's rect
const outlineDist = (a, b) => { let d = 0; for (const [x, y] of boundary(a, 7200)) d = Math.max(d, Math.abs(sd(b, x, y))); for (const [x, y] of boundary(b, 7200)) d = Math.max(d, Math.abs(sd(a, x, y))); return d; };
const sideDist = (a, b) => Math.max(...[[-1, 'cx', 'W'], [1, 'cx', 'W'], [-1, 'cy', 'H'], [1, 'cy', 'H']].map(([s, c, w]) => Math.abs(a[c] + s * a[w] / 2 - b[c] - s * b[w] / 2)));
function settleReport(frames, an, open, g, label) {
  const R = open ? g.Q : g.A, rest = { cx: R.x + R.w / 2, cy: R.y + R.h / 2, W: R.w, H: R.h, r: R.r }, outer = open ? 'b0' : 'b1', end = frames.length - 1;
  const one = n => frames[n].melt === 0 && an[n].rel.nest === (open ? 2 : 1);
  let settle = end; while (settle > 0 && one(settle - 1)) settle--;
  let outline = 0, side = 0; for (let n = settle; n <= end; n++) { outline = Math.max(outline, outlineDist(frames[n][outer], rest)); side = Math.max(side, sideDist(frames[n][outer], rest)); }
  const ms = n => f(n * 1000 / HZ, 0, 1), was = frames[settle - 1] || frames[0];
  check(one(end) && settle > 0 && settle < end && outlineDist(frames[end][outer], rest) <= 1e-6 && side <= outline + 1e-9, `${label}: ends on frame ${end} (${ms(end)} ms); settled from frame ${settle} (${ms(settle)} ms): from there to the end the melt is 0 and slot ${open ? 1 : 0} lies inside slot ${open ? 0 : 1}, so the outline is slot ${open ? 0 : 1}'s body alone, at most ${f(outline, 0, 4)} pt from the static ${open ? 'menu' : 'trigger'}'s outline (largest side offset ${f(side, 0, 4)} pt), and it is that outline on the last frame; frame ${settle - 1} is not yet so (melt ${f(was.melt, 0, 4)} pt)`);
  return { end, settle, outline, side };
}

// ================= output =================
P('reference-twin.out: golden values of the Fluid popup model (FLUID-SPEC.md). Generated by reference-twin.js; do not edit.');
P(`node ${process.version}; speed s ${S}; frame rate ${HZ} Hz; admissions: stored 0.1 -> ${T01 * 1000} ms, 0.12 -> ${T012 * 1000} ms, 0.15 -> ${T015 * 1000} ms, 0.3 -> ${T03 * 1000} ms; reference screen scale ${SCREEN_SCALE}`);
P('Units: points and milliseconds unless marked. Window origin top-left, y down. "drawn" = on screen, after slot scale and kick. r = published corner radius, drawn.');
P('Columns: op = content opacity; xblur = cross-blur sigma in slot units; scr-blur = content blur sigma on screen (cross-blur x slot scale x Ze, combined with the lens-layer blur); Ze = content zoom; frost = material progress; bd-sigma = backdrop blur sigma at density 3; gap = distance between the two hard bodies (negative: they cross); nest 1 = slot 0 inside slot 1, 2 = slot 1 inside slot 0; comps = connected parts of the melted outline (distance of 0 or less after the melt, spec 6.2).');
P('');
P('# 0. Constants');
for (const [k, [z, r]] of Object.entries(SPR)) { const w = TAU / r; P(`spring ${k.padEnd(14)} zeta ${z}  response ${r.toFixed(4)} s  omega ${w.toFixed(3)} rad/s  D/K ${(2 * z / w).toFixed(5)} s`); }
P('');
P('# 1. Material: backdrop blur by frost (Localica main 9dee2270, ui/LiquidGlass.kt:40-43, 303-311; BlurEffect radius -> sigma = 0.57735 x radius + 0.5 in recording pixels)');
P('density  frost   blur px  resolution  effect radius  sigma rec px  sigma full px  sigma dp');
for (const d of [2, 2.625, 3]) for (const fr of [0, 0.25, 0.5, 0.75, 1]) { const b = backdrop(fr, d); P(`${f(d, 7, 3)}${f(fr, 7, 2)}${f(b.blur, 10, 4)}${f(b.res, 12, 3)}${f(b.radius, 15, 4)}${f(b.sigmaRec, 14, 4)}${f(b.sigmaPx, 15, 4)}${f(b.sigmaDp, 10, 4)}`); }
P('model blur sigma (pt) -> BlurEffect radius (px) at density 3: ' + [0.5, 1, 2, 3.2, 4].map(s => `${s} pt -> ${blurRadiusForSigma(s * 3).toFixed(3)} px`).join('; '));
P('');

const mainCases = ['fixture', 'circle', 'pill', 'picker', 'toolbar', 'listitem'];
P('# 2. Case geometry');
for (const name of Object.keys(CASES)) {
  const c = CASES[name], g = geom(c);
  P(`${name}: ${c.note}`);
  P(`  trigger A (${c.A.x}, ${c.A.y}, ${c.A.w}, ${c.A.h}) r ${c.A.r}; menu Q (${c.Q.x}, ${c.Q.y}, ${c.Q.w}, ${c.Q.h}) r ${c.Q.r}; menu contains trigger: ${c.Q.x <= c.A.x && c.Q.y <= c.A.y && c.Q.x + c.Q.w >= c.A.x + c.A.w && c.Q.y + c.Q.h >= c.A.y + c.A.h}; cross-blur flags Gm ${c.Gm} Gb ${c.Gb}`);
  P(`  Ds ${g.Ds}; P (${g.P.x}, ${g.P.y}, ${g.P.w}, ${g.P.h}) k ${g.k.toFixed(6)} drawn Source circle d ${(g.k * c.Q.w).toFixed(3)} at (${g.pc.x}, ${g.pc.y}); J (${g.J.x}, ${g.J.y}, ${g.J.w}, ${g.J.h}) drawn d ${(g.Ds / 4).toFixed(3)} at (${g.jc.x}, ${g.jc.y})`);
  P(`  kick c ${g.cK.toFixed(4)} sH ${g.sH.toFixed(4)} K0 ${g.K0.toFixed(3)} K1 ${g.K1.toFixed(3)}; zoom Z ${g.Z.toFixed(4)}; lens factor Open ${g.fOpen.toFixed(4)} Close ${g.fClose.toFixed(4)}`);
}
P('');

P('# 3. Open and Close from rest, every category');
const settled = { Open: [], Close: [] };
for (const name of mainCases) {
  const g = geom(CASES[name]);
  const o = run(name, [{ t: 0, kind: 'open' }]);
  P(`## ${name}: Open (fresh), ${o.frames.length} frames; all channels finished at frame ${o.frames.length - 1} (${f((o.frames.length - 1) * 1000 / HZ, 0, 1)} ms)`);
  const an = table(o.frames, true);
  staticClosed(o.frames[0], g, `${name} Open frame 0 (invariant 1)`);
  staticOpen(o.frames[o.frames.length - 1], g, `${name} Open last frame (invariants 1, 2)`);
  snapReport(o.fl, `${name} Open (invariant 1)`);
  clipLensReport(o.frames, `${name} Open (invariant 3)`);
  kickReport(CASES[name], `${name} Open (kick)`);
  zoomReport(o.frames, `${name} Open (gap Z1)`);
  pinchReport(o.frames, an, `${name} Open`);
  shrinkReport(o.frames, `${name} Open`);
  pinchScan(name, [{ t: 0, kind: 'open' }], 'closed', `${name} Open (gap Q3)`, name !== 'fixture');
  settled.Open.push({ name, ...settleReport(o.frames, an, true, g, `${name} Open (settle, spec 9.4)`) });
  const c = run(name, [{ t: 0, kind: 'close' }], 'open');
  P(`## ${name}: Close (from Open rest), ${c.frames.length} frames; all channels finished at frame ${c.frames.length - 1} (${f((c.frames.length - 1) * 1000 / HZ, 0, 1)} ms)`);
  const an2 = table(c.frames, true);
  staticOpen(c.frames[0], g, `${name} Close frame 0 (invariants 1, 2)`);
  staticClosed(c.frames[c.frames.length - 1], g, `${name} Close last frame (invariant 1)`);
  snapReport(c.fl, `${name} Close (invariant 1)`);
  clipLensReport(c.frames, `${name} Close (invariant 3)`);
  kickReport(CASES[name], `${name} Close (kick)`);
  zoomReport(c.frames, `${name} Close (gap Z1)`);
  pinchReport(c.frames, an2, `${name} Close`);
  pinchScan(name, [{ t: 0, kind: 'close' }], 'open', `${name} Close (gap Q3)`, name !== 'fixture');
  settled.Close.push({ name, ...settleReport(c.frames, an2, false, g, `${name} Close (settle, spec 9.4)`) });
  P('');
}
P('## Finish and settle, every category (spec 9.4), from the settle lines above. outline = the largest distance between the settled outline and the static shape\'s, from the settle frame to the end; side = the largest offset of one of its four sides');
{
  const ms = n => Math.round(n * 1000 / HZ), up = x => (Math.ceil(x * 1000 - 1e-9) / 1000).toFixed(3);   // whole ms; bounds rounded up to 0.001 pt
  P('      case      | Open: end frame      ms  settle frame      ms  outline pt   side pt | Close: end frame      ms  settle frame      ms  outline pt   side pt');
  const cell = r => `${String(r.end).padStart(10)}${f(r.end * 1000 / HZ, 8, 1)}${String(r.settle).padStart(14)}${f(r.settle * 1000 / HZ, 8, 1)}${f(r.outline, 12, 4)}${f(r.side, 10, 4)}`;
  mainCases.forEach((name, i) => P(`      ${name.padEnd(9)} |      ${cell(settled.Open[i])} |       ${cell(settled.Close[i])}`));
  const at = (rows, key) => [...new Set(rows.map(r => r[key]))].sort((a, b) => a - b).map(n => { const who = rows.filter(r => r[key] === n).map(r => r.name); return `frame ${n} (${ms(n)} ms) in ${who.length === rows.length ? `all ${who.length} cases` : who.join(', ')}`; }).join(' and ');
  const bound = rows => { const s = [...rows].sort((a, b) => a.outline - b.outline), lo = s[0], hi = s[s.length - 1]; return `${up(hi.outline)} pt of the static shape's (largest in ${hi.name}; the smallest case bound is ${up(lo.outline)} pt, ${lo.name})`; };
  const row94 = [
    `Open ends on ${at(settled.Open, 'end')}; Close ends on ${at(settled.Close, 'end')}`,
    `Open has settled from ${at(settled.Open, 'settle')}, and its outline then stays within ${bound(settled.Open)}; Close has settled from ${at(settled.Close, 'settle')}, and its outline then stays within ${bound(settled.Close)}`,
  ];
  row94.forEach(s => P(`      9.4: ${s}`));
  // the one file this twin reads: row 9.4 of the spec beside it must carry both sentences, and no time or length the twin did not print
  let row = ''; try { row = require('fs').readFileSync(require('path').join(__dirname, 'FLUID-SPEC.md'), 'utf8').split('\n').find(l => l.startsWith('| 9.4 |')) || ''; } catch (e) { row = ''; }
  const others = row94.reduce((t, s) => t.split(s).join(''), row).match(/\d[\d.]*\s*(ms|pt)\b/g) || [];
  check(row94.every(s => row.includes(s)) && others.length === 0, `row 9.4 of FLUID-SPEC.md, read from the file beside this twin, carries the ${row94.length} sentences above word for word and no other figure in ms or pt${row ? '' : ' (row not found)'}${others.length ? ' (found: ' + others.join(', ') + ')' : ''}`);
}
P('');

P('# 4. Regression against the audit derived tables (fixture)');
{
  const o = run('fixture', [{ t: 0, kind: 'open' }]).frames, g = geom(CASES.fixture), c = run('fixture', [{ t: 0, kind: 'close' }], 'open').frames;
  const b = (n, s) => o[n][s];
  check(near(o[1].pm, 0.0385, 5e-5) && near(o[1].b0.ka / g.K0, 0.1726, 5e-5) && near(o[1].melt, 8.8167, 5e-5) && near(o[1].zf, 0.0898, 5e-5) && near(o[1].b0.lane / 250, 0.5192, 5e-5), 'Open frame 1: g 0.0385, kick 0.1726 K, melt 8.8167, zoom fraction 0.0898, radius lane 0.5192 W');
  check(near(b(1, 'b0').W, 27.246, 5e-4) && near(b(1, 'b0').H, 27.456, 5e-4) && near(b(1, 'b0').cx, 346.345, 5e-4) && near(b(1, 'b0').cy - b(1, 'b0').dy, 86.925, 5e-4) && near(b(1, 'b0').r, 13.623, 5e-4) && near(b(1, 'b0').dy, 1.505, 5e-4), 'Open frame 1 slot 0: 27.246 x 27.456 at (346.345, 86.925), corner 13.623, kick 1.505');
  check(near(b(1, 'b1').W, 42.730, 5e-4) && near(b(1, 'b1').cx, 349.077, 5e-4) && near(b(1, 'b1').cy, 81.731, 5e-4), 'Open frame 1 slot 1: diameter 42.730 at (349.077, 81.731)');
  check(near(b(2, 'b0').W, 48.884, 5e-4) && near(b(2, 'b0').H, 50.173, 5e-4) && near(b(2, 'b0').cx, 337.472, 5e-4) && near(b(2, 'b0').cy - b(2, 'b0').dy, 103.737, 5e-4) && near(o[2].melt, 15.9931, 5e-5), 'Open frame 2 slot 0: 48.884 x 50.173 at (337.472, 103.737); melt 15.9931');
  check(near(b(6, 'b0').W, 164.071, 5e-4) && near(b(6, 'b0').H, 184.714, 5e-4) && near(b(6, 'b0').cx, 290.237, 5e-4) && near(b(6, 'b0').cy - b(6, 'b0').dy, 193.235, 5e-4), 'Open frame 6 slot 0: 164.071 x 184.714 at (290.237, 193.235)');
  check(near(o[5].lh, 48.1937, 5e-5) && near(o[5].la, -38.4464, 5e-5) && near(o[4].zf, 0.5925, 5e-5), 'Open frame 5 lens height 48.1937, amount -38.4464; frame 4 zoom fraction 0.5925');
  check(near(c[5].pt, 0.3199, 5e-5) && near(c[5].b0.ka / g.K0, 0.8869, 5e-5) && near(c[5].melt, 19.8827, 5e-5) && near(c[5].lh, 4.1949, 5e-5) && near(c[8].b1.ka / g.K1, 0.5453, 5e-5) && near(c[8].melt, 16.3260, 5e-5) && near(c[14].melt, 6.7558, 5e-5) && near(c[14].pt, 0.9016, 5e-5), 'Close: c 0.3199, slot 0 kick 0.8869, melt 19.8827, height 4.1949 at frame 5; slot 1 kick 0.5453, melt 16.3260 at frame 8; melt 6.7558, c 0.9016 at frame 14');
}
P('');

P('# 5. Reversal (case circle). The opposite queue starts at its own t = 0 on live values and velocities; actions of the old queue due by then have run at their own times, and those not yet admitted are dropped (spec 4.2, 10).');
const revTimes = [50, 100, 150, 250, 400];
for (const ms of revTimes) {
  const t = Math.round(ms * HZ / 1000) / HZ, g = geom(CASES.circle);
  const r = run('circle', [{ t: 0, kind: 'open' }, { t, kind: 'close' }]);
  P(`## circle: Open, then Close at frame ${Math.round(t * HZ)} (${f(t * 1000, 0, 1)} ms); ${r.frames.length} frames`);
  const an = table(r.frames, true, 2);
  staticClosed(r.frames[r.frames.length - 1], g, `Open reversed at ${f(t * 1000, 0, 1)} ms, last frame (invariant 1)`);
  snapReport(r.fl, `Open reversed at ${f(t * 1000, 0, 1)} ms`);
  clipLensReport(r.frames, `Open reversed at ${f(t * 1000, 0, 1)} ms (invariant 3)`);
  kickReport(CASES.circle, `Open reversed at ${f(t * 1000, 0, 1)} ms (kick)`);
  pinchReport(r.frames, an, `Open reversed at ${f(t * 1000, 0, 1)} ms`);
  pinchScan('circle', [{ t: 0, kind: 'open' }, { t, kind: 'close' }], 'closed', `Open reversed at ${f(t * 1000, 0, 1)} ms (gap Q3)`);
  reversalReport('circle', [{ t: 0, kind: 'open' }, { t, kind: 'close' }], 'closed', r.frames, `Open reversed at ${f(t * 1000, 0, 1)} ms (admission)`);
}
for (const name of ['circle', 'fixture']) for (const ms of revTimes) {
  const t = Math.round(ms * HZ / 1000) / HZ, g = geom(CASES[name]);
  const r = run(name, [{ t: 0, kind: 'close' }, { t, kind: 'open' }], 'open');
  P(`## ${name}: Close, then Open at frame ${Math.round(t * HZ)} (${f(t * 1000, 0, 1)} ms); ${r.frames.length} frames`);
  const an = name === 'circle' ? table(r.frames, true, 2) : null;
  const last = r.frames[r.frames.length - 1], stranded = last.b1.ka;
  let peak = 0, peakT = 0; r.frames.forEach(fr => { if (fr.t >= t && Math.abs(fr.b1.dy) > Math.abs(peak)) { peak = fr.b1.dy; peakT = fr.t; } });
  P(`      slot 1 kick: Unkick source ${t < T015 ? 'was dropped (reversal before ' + T015 * 1000 + ' ms)' : 'ran before the reversal'}; kick amount at rest ${f(stranded, 0, 3)} pt (K1 ${f(g.K1, 0, 3)}); drawn offset at rest ${f(last.b1.dy, 0, 3)} pt; largest drawn offset after the reversal ${f(peak, 0, 3)} pt at ${f(peakT * 1000, 0, 1)} ms`);
  staticOpen(last, g, `${name} Close reversed at ${f(t * 1000, 0, 1)} ms, last frame (invariants 1, 2)`, true, name !== 'fixture');
  snapReport(r.fl, `${name} Close reversed at ${f(t * 1000, 0, 1)} ms`);
  clipLensReport(r.frames, `${name} Close reversed at ${f(t * 1000, 0, 1)} ms (invariant 3)`);
  kickReport(CASES[name], `${name} Close reversed at ${f(t * 1000, 0, 1)} ms (kick)`);
  if (an) { pinchReport(r.frames, an, `Close reversed at ${f(t * 1000, 0, 1)} ms`); pinchScan(name, [{ t: 0, kind: 'close' }, { t, kind: 'open' }], 'open', `Close reversed at ${f(t * 1000, 0, 1)} ms (gap Q3)`); }
  reversalReport(name, [{ t: 0, kind: 'close' }, { t, kind: 'open' }], 'open', r.frames, `${name} Close reversed at ${f(t * 1000, 0, 1)} ms (admission)`);
  if (ms === 100) {   // the next Close starts with the stranded kick and clears it
    const n = run(name, [{ t: 0, kind: 'close' }], 'open', 400, fl => { fl.s1.ka.x = stranded; fl.s1.ka.tg = stranded; });
    staticClosed(n.frames[n.frames.length - 1], g, `${name} next Close after the stranded kick, last frame`);
  }
}
P('');

P('## Close reversed at 100 ms (before Unkick source), every category: the stranded slot 1 kick');
for (const name of mainCases) {
  const t = 6 / HZ, g = geom(CASES[name]), r = run(name, [{ t: 0, kind: 'close' }, { t, kind: 'open' }], 'open'), last = r.frames[r.frames.length - 1];
  let peak = 0; r.frames.forEach(fr => { if (fr.t >= t && Math.abs(fr.b1.dy) > Math.abs(peak)) peak = fr.b1.dy; });
  P(`      ${name}: K1 ${f(g.K1, 0, 3)}; kick amount at rest ${f(last.b1.ka, 0, 3)}; drawn offset at rest ${f(last.b1.dy, 0, 3)} pt; largest drawn offset after the reversal ${f(peak, 0, 3)} pt; droplet inside the menu body by ${f(discInside(last.b1, g.Q), 0, 3)} pt`);
  reversalReport(name, [{ t: 0, kind: 'close' }, { t, kind: 'open' }], 'open', r.frames, `every category, ${name} Close reversed at ${f(t * 1000, 0, 1)} ms (admission)`);
}
P('');

P('# 6. Two overlapping flights (toolbar and toolbar2). Flight A opens at 0 and is closed at 150 ms when trigger B is pressed; flight B opens at 150 ms. Each flight owns its slots, timeline and lens; neither waits for the other.');
{
  const t = 9 / HZ;
  const a = run('toolbar', [{ t: 0, kind: 'open' }, { t, kind: 'close' }]);
  const solo = run('toolbar2', [{ t: 0, kind: 'open' }]);
  const fb = new Flight(CASES.toolbar2), bFrames = [];
  for (let n = 0; n < 400; n++) { const tt = n / HZ; if (n === 9) fb.open(tt); bFrames.push(fb.frame(tt)); if (n > 9 && fb.idle()) break; }
  P('## flight A (toolbar)'); table(a.frames, false, 2);
  P('## flight B (toolbar2), same clock'); table(bFrames, false, 2);
  let dev = 0; for (let n = 9; n < bFrames.length; n++) { const x = bFrames[n], y = solo.frames[n - 9]; for (const k of ['pm', 'pt', 'melt', 'lh', 'la', 'zs', 'lb']) dev = Math.max(dev, Math.abs(x[k] - y[k])); for (const s of ['b0', 'b1']) for (const k of ['cx', 'cy', 'W', 'H', 'r']) dev = Math.max(dev, Math.abs(x[s][k] - y[s][k])); }
  check(dev <= 1e-9, `flight B equals a solo Open shifted by 150 ms on every frame (largest difference ${dev.toExponential(2)}): no settle gating`);
  check(bFrames.slice(0, 9).every(x => x.pm === 0 && x.melt === 0 && x.b1.W === 44), 'flight B is static closed until its own press');
  staticClosed(a.frames[a.frames.length - 1], geom(CASES.toolbar), 'flight A last frame (invariant 1)');
  staticOpen(bFrames[bFrames.length - 1], geom(CASES.toolbar2), 'flight B last frame (invariants 1, 2)');
  clipLensReport(a.frames, 'flight A (invariant 3)');
  clipLensReport(bFrames, 'flight B (invariant 3)');
  reversalReport('toolbar', [{ t: 0, kind: 'open' }, { t, kind: 'close' }], 'closed', a.frames, 'flight A, Open reversed at 150.0 ms (admission)');
  kickReport(CASES.toolbar, 'flight A (kick)');
  kickReport(CASES.toolbar2, 'flight B (kick)');
  let both = 0; for (let n = 9; n < Math.min(a.frames.length, bFrames.length); n++) if (a.frames[n].melt > 0 && bFrames[n].melt > 0) both++;
  P(`      frames in which both flights have melt above 0: ${both}`);
}
P('');
P('# 7. The melt (spec 6.2, 6.5): the passes of the blur at every switch, the neck between two pieces, the pull-in of round bodies, and the distance to a plain Gaussian');
{
  const SWITCHES = [[0, 'small blur'], [0.258, 'blur'], [1.167, '/2, small blur'], [1.185, '/2, blur'], [2.566, '/2 /2, small blur'], [2.599, '/2 /2, blur'], [2.860, '/4, blur'], [3.333, '/2, blur'], [3.911, '/4, blur'], [8.253, '/4, blur x2'], [10.098, '/4 /2, blur'], [15.705, '/4 /4, blur']];   // spec 6.5, written out here; the plan below is computed from v
  const steps = p => [p.shrinks.map(q => '/' + q).join(' '), p.small ? 'small blur' : p.rounds > 1 ? `blur x${p.rounds}` : 'blur'].filter(Boolean).join(', ');
  // the width the passes really have, in full-size pixels: the blur of the picture x^2 is x^2 + the square of the width, here averaged over one small pixel
  const width = melt => { const p = meltPlan(melt), n = 1024, s = blurPicture({ p: Float32Array.from({ length: n }, (_, i) => (i + 0.5 - n / 2) ** 2), nx: n, ny: 1 }, p, acrossOnly); let a = 0; for (let i = n / 2; i < n / 2 + p.size; i++) a += enlarged(s, p.size, i, 0) - (i + 0.5 - n / 2) ** 2; return Math.sqrt(a / p.size); };
  const plain = (s, plan) => { const n = Math.ceil(4 * plan.sigma), w = []; let sum = 0; for (let i = -n; i <= n; i++) { w.push(Math.exp(-i * i / (2 * plan.sigma ** 2))); sum += w[i + n]; } return twice(s, 1, { lo: -n, k: Float64Array.from(w, x => x / sum) }); };   // one Gaussian of the same sigma at full size
  const found = []; let was = ''; for (let i = 1; i <= 25000; i++) { const s = steps(meltPlan(i / 1000)); if (s !== was) { found.push([i / 1000, s]); was = s; } }
  check(found.length === SWITCHES.length && found.every(([m, s], i) => s === SWITCHES[i][1] && Math.abs(m - SWITCHES[i][0]) <= 0.0011), `the steps chosen from v, melt 0 to 25 pt by 0.001: ${found.map(([m, s]) => `${m <= 0.001 ? 0 : m} ${s}`).join('; ')}`);
  // widths against the reading's own figures (px)
  const READ = [[1, 2.97], [2, 5.85], [4, 12.05], [8, 22.41], [12, 35.56], [16, 48.20], [20, 59.86], [3.9105, 11.07], [3.9115, 11.80], [8.2525, 22.85], [8.2535, 24.59], [15.7045, 44.5], [15.7055, 47.4]];
  check(READ.every(([m, w]) => near(width(m), w, 0.05)), `width of the passes in px, measured on the picture x^2 (read / wanted 3 x melt): ${READ.map(([m, w]) => `melt ${m}: ${width(m).toFixed(2)} (${w} / ${(3 * m).toFixed(2)})`).join('; ')}`);
  const flat = [0.2, 1, 2.6, 5, 9, 12, 20].map(m => { const s = blurPicture({ p: new Float32Array(400 * 300).fill(1), nx: 400, ny: 300 }, meltPlan(m)); return Math.max(...s.p.map(x => Math.abs(x - 1))); });
  check(Math.max(...flat) <= 1e-5, `edge of the picture: a coverage of 1 everywhere stays 1 to the outermost pixel in every pass (largest error ${Math.max(...flat).toExponential(1)}); with nothing beyond the edge it would fall to 1/2 there`);
  // two squares of 100 pt, corner 22, one above the other. Neck = the width of the outline half way between them
  const pair = gap => [{ cx: 50, cy: 50, W: 100, H: 100, r: 22 }, { cx: 50, cy: 150 + gap, W: 100, H: 100, r: 22 }];
  const at = (m, x, y) => m.at(x * SCREEN_SCALE - 0.5 - m.X, y * SCREEN_SCALE - 0.5 - m.Y);   // between two pixels the picture is read linearly
  const edge = (g, a, b) => { for (let i = 0; i < 40; i++) { const c = (a + b) / 2; if (g(c) <= 0) a = c; else b = c; } return a; };   // from the inside a to the outside b
  const neck = (melt, gap, blur) => { const m = melted(pair(gap), melt, blur), g = x => at(m, x, 100 + gap / 2); return g(50) > 0 ? 0 : edge(g, 50, 110) - edge(g, 50, -10); };
  const parts = (melt, gap) => outlineBox(melted(pair(gap), melt), pair(gap), 1).comps;
  const side = melt => { const b = { cx: 200, cy: 200, W: 400, H: 400, r: 26 }, m = melted([b], melt); return edge(x => at(m, x, 200), 200, -20); };
  const join = melt => edge(gap => { const a = { cx: 0, cy: -80, W: 320, H: 160, r: 0 }; return at(melted([a, { ...a, cy: 80 + gap }], melt), 0, gap / 2); }, 0.8 * melt, 2.4 * melt);
  P('two squares of 100 pt with corner 22, one above the other, 1.2 melts apart: neck = the width of the outline half way between them, by the passes and by one Gaussian of the same sigma; join = the largest gap that two long straight edges bridge; side = how far a straight side of a square of 400 pt lies outside the hard one');
  P('  melt pt  steps               width px  wanted px |  neck pt  plain Gaussian |  join pt  join/melt |  side pt');
  const rows = [];
  for (const m of [...SWITCHES.slice(1).flatMap(([m]) => [m - 0.002, m + 0.002]), 6, 12, 18, 20].sort((a, b) => a - b)) {
    const r = { m, neck: neck(m, 1.2 * m), plain: neck(m, 1.2 * m, plain), join: join(m), side: -side(m), one: parts(m, 1.2 * m), two: parts(m, 1.8 * m) }; rows.push(r);
    P(`${f(m, 9, 3)}  ${steps(meltPlan(m)).padEnd(18)}${f(width(m), 10, 2)}${f(3 * m, 11, 2)} |${f(r.neck, 9, 2)}${f(r.plain, 16, 2)} |${f(r.join, 9, 2)}${f(r.join / m, 11, 3)} |${f(r.side, 9, 3)}`);
  }
  const most = g => Math.max(...rows.map(g)), big = rows.filter(r => r.m >= 1), jr = big.map(r => r.join / r.m);
  check(rows.every(r => r.one === 1 && r.neck > 0 && r.two === 2), `the neck: on both sides of every switch two pieces 1.2 melts apart are one part and 1.8 melts apart are two; from a melt of 1 pt on two long straight edges join at a gap of ${f(Math.min(...jr), 0, 2)} to ${f(Math.max(...jr), 0, 2)} melts (a plain Gaussian: 1.60)`);
  check(most(r => Math.abs(r.neck - r.plain)) <= 2, `the neck is not that of a plain Gaussian: up to ${f(most(r => Math.abs(r.neck - r.plain)), 0, 2)} pt off in width, and it jumps by up to ${f(Math.max(...SWITCHES.slice(1).map(([m]) => { const [a, b] = rows.filter(r => near(r.m, m, 0.0021)); return Math.abs(a.neck - b.neck); })), 0, 2)} pt at a switch`);
  check(most(r => Math.abs(r.side)) <= 0.02, `straight sides: on both sides of every switch a straight side stays within 0.02 pt of the hard one (largest ${f(most(r => Math.abs(r.side)), 0, 4)} pt)`);
  // round shapes: the pull-in along the diagonal, beside the reading's figures for a plain Gaussian
  const lone = (b, melt) => { const m = melted([b], melt), n = Math.SQRT1_2, x = b.cx - b.W / 2 + b.r, y = b.cy - b.H / 2 + b.r, g = d => at(m, x - d * n, y - d * n); return g(b.W === 2 * b.r ? 0 : -20) > 0 ? NaN : b.r - edge(g, b.W === 2 * b.r ? 0 : -20, b.r + 2); };
  const circle = { cx: 100, cy: 100, W: 44, H: 44, r: 22 }, menu = { cx: 200, cy: 200, W: 250, H: 300, r: 32 };
  const ROUND = [['circle of 44', circle, 8.8, 2.05], ['circle of 44', circle, 16, 11.9], ['circle of 44', circle, 18, NaN], ['corner 32', menu, 10, 1.7], ['corner 32', menu, 20, 6.8]], got = ROUND.map(([, b, m]) => lone(b, m)), say = x => Number.isNaN(x) ? 'gone' : x.toFixed(2);
  check(ROUND.every(([, , , w], i) => Number.isNaN(w) ? Number.isNaN(got[i]) : near(got[i], w, 0.3)), `pull-in of round shapes in pt (read, for a plain Gaussian): ${ROUND.map(([n, , m, w], i) => `${n} at melt ${m}: ${say(got[i])} (${say(w)})`).join('; ')}`);
  const gone = edge(m => at(melted([circle], m), 100, 100), 10, 20);
  P(`      a lone circle of 44 is gone from a melt of ${f(gone, 0, 2)} pt on: its radius is then ${f(22 / gone, 0, 3)} melts`);
}
P('');
P(`# 8. Summary: ${fails === 0 ? 'all checks PASS' : fails + ' check(s) FAIL'}`);
console.log(out.join('\n'));
process.exitCode = fails ? 1 : 0;
