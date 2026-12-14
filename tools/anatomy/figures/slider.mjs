// Slider: a fader on two rails. A detent bar behind the track has a notch at every
// `step`, and a ball plunger on the carriage drops into it, so the thumb can only rest on a
// step; the ruler's minor ticks are `step` and its major ticks `largeStep`. The accent band
// on the track floor is the filled range, from `min` to the value.
import { k } from '../lib.mjs'

// The model: UI SDK's slider with min 0, max 100, step 5 and largeStep 25.
const MIN = 0, MAX = 100, STEP = 5, LARGE = 25
const X0 = -100, X1 = 100, PER = (X1 - X0) / (MAX - MIN) // world units per value

const W = 600, H = 280
const PLATE = { x: -148, y: -48, w: 296, d: 96, r: 8 }
const PLATE_H = 10, FOOT_H = 5
const TRACK = { x: -133, y: -15, w: 266, d: 30, r: 3 }, TRACK_H = 4
const RAILS = [-12, 7], RAIL_D = 5, RAIL_H = 4 // rails from y to y + 5, z 4 → 8
const BAR = { x: -106, y: -30, w: 212, d: 7, r: 1.2 }, BAR_H = 7
const NOTCH = BAR.y + BAR.d / 2
const CAR = { x: -12, y: -18, w: 24, d: 36, r: 2.6 }, CAR_Z = 8, CAR_TOP = 15
const CAP_R = 10, CAP_TOP = 31
const RULER = { x: -104, y: 27, w: 208, d: 9, r: 1.2 }

export function build(theme) {
  const P = k.fitProjection(
    [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [0, 0, CAP_TOP + 2], [X1, 0, CAP_TOP + 2], [X0, 0, CAP_TOP + 2]],
    W, H, { pad: 22, azimuth: 60, elevation: 32 },
  )
  const at = (p) => k.iso(p, P)
  const S = (paths, style) => k.solidSvg(paths, style)
  const L = (d, style) => k.lineSvg(d, style)
  const D = (points, style) => k.dotsSvg(points, style)

  function plate() {
    const out = [`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`]
    const feet = k.corners(PLATE, 20).sort((a, b) => k.depthOf([...a, 0], P) - k.depthOf([...b, 0], P))
    for (const [x, y] of feet) {
      out.push(S(k.cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: 'lo' }))
      out.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: 'mid' }))
    }
    out.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: 'mid' }))
    out.push(L(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: 'lo' }))
    const screws = k.corners(PLATE, 10)
    out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(''), { tone: 'lo' }))
    out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }))
    // Ruler: a tick every step, a long one every large step.
    out.push(S(k.slabOf(RULER, 0, 0.6, P, 3), { tone: 'lo', crease: 'none' }))
    const ticks = k.topTicks(X0, X1, STEP * PER, LARGE / STEP, RULER.y + 0.8, 0.6, [2.4, 4.6], P)
    out.push(L(ticks.minor, { tone: 'mid' }), L(ticks.major, { tone: 'hi' }))
    out.push(D([at([RULER.x + 2, RULER.y + RULER.d / 2, 0.6]), at([RULER.x + RULER.w - 2, RULER.y + RULER.d / 2, 0.6])], { size: 0.45 }))
    return out.join('')
  }

  function detentBar() {
    const out = [S(k.slabOf(BAR, 0, BAR_H, P, 3, 0.5), { tone: 'mid' })]
    const minor = [], major = []
    for (let v = MIN; v <= MAX; v += STEP) {
      const x = X0 + (v - MIN) * PER
      ;(v % LARGE === 0 ? major : minor).push(k.lineOnTop([x, BAR.y], [x, BAR.y + BAR.d], BAR_H, P))
    }
    out.push(L(minor.join(''), { tone: 'mid' }), L(major.join(''), { tone: 'hi' }))
    out.push(D([at([BAR.x + 2.5, NOTCH, BAR_H]), at([BAR.x + BAR.w - 2.5, NOTCH, BAR_H])], { size: 0.45 }))
    return out.join('')
  }

  function stop(x) {
    const plan = { x, y: -17, w: 12, d: 34, r: 1.6 }
    return S(k.slabOf(plan, 0, 13, P, 3, 0.6), { tone: 'mid' }) +
      L(k.planOutline(k.insetPlan(plan, 2.4), 13, P, 3), { tone: 'faint' }) +
      D([at([x + 6, -11, 13]), at([x + 6, 11, 13])], { size: 0.5 })
  }

  function track() {
    const out = [S(k.slabOf(TRACK, 0, TRACK_H, P, 4, 0.5), { tone: 'mid' })]
    return out.join('')
  }

  function rail(y) {
    const plan = { x: -119, y, w: 238, d: RAIL_D, r: 1 }
    return S(k.slabOf(plan, TRACK_H, RAIL_H, P, 3, 0.4), { tone: 'mid' }) +
      D([-104, -40, 40, 104].map((x) => at([x, y + RAIL_D / 2, TRACK_H + RAIL_H])), { size: 0.38, tone: 'lo' })
  }

  // The plunger rides on the carriage: an arm out to a housing over the detent bar, a pin
  // and a ball that sits in the notch under it.
  function plunger() {
    const out = []
    out.push(S(k.cylinder(0, NOTCH, 1.1, BAR_H, 3.4, P, 16), { tone: 'hi', crease: 'none' }))
    out.push(S(k.cylinder(0, NOTCH, 1.7, BAR_H, 0.9, P, 16), { tone: 'hi' }))
    return out.join('')
  }
  function carriage() {
    const out = [`<path class="iso-halo" d="${k.haloOf(k.insetPlan(CAR, 2), CAR_Z, 0.1, P)}" style="filter:blur(3px)"/>`]
    // Arm and housing over the detent bar (far side).
    out.push(S(k.slabOf({ x: -3, y: NOTCH - 2, w: 6, d: CAR.y - NOTCH + 3, r: 1 }, CAR_Z + 3.4, 2.6, P, 2, 0.3), { tone: 'mid' }))
    out.push(S(k.cylinder(0, NOTCH, 3, BAR_H + 3.6, CAR_Z + 6 - BAR_H - 3.6 + 1.5, P, 24), { tone: 'mid' }))
    out.push(L(k.sideArc(0, NOTCH, 3, CAR_Z + 4.2, P, 16), { tone: 'faint' }))
    out.push(D([at([0, NOTCH, CAR_Z + 7.5])], { size: 0.5, tone: 'lo' }))
    // Body, bushings on both rails, screws.
    out.push(S(k.slabOf(CAR, CAR_Z, CAR_TOP - CAR_Z, P, 4, 0.6), { tone: 'mid' }))
    out.push(L(k.sideSeam(CAR, CAR_Z + 2, P, 4), { tone: 'faint' }))
    out.push(D(k.corners(CAR, 3).map(([x, y]) => at([x, y, CAR_TOP])), { size: 0.42, tone: 'lo' }))
    // Pointer out over the ruler.
    const ptr = { x: -1.6, y: CAR.y + CAR.d - 1, w: 3.2, d: RULER.y + 3 - (CAR.y + CAR.d - 1), r: 0.8 }
    out.push(S(k.slabOf(ptr, CAR_Z + 1, 1.4, P, 2, 0.3), { tone: 'mid' }))
    out.push(L(k.lineOnTop([0, CAR.y + CAR.d + 0.5], [0, ptr.y + ptr.d - 0.6], CAR_Z + 2.4, P), { tone: 'lit', free: 'end' }))
    // Thumb cap: the part you move, and the one lit part.
    out.push(S(k.cylinder(0, 0, CAP_R + 1.2, CAR_TOP, 1.6, P, 40), { tone: 'mid' }))
    out.push(S(k.cylinder(0, 0, CAP_R, CAR_TOP + 1.6, CAP_TOP - CAR_TOP - 1.6, P, 48, 0.6), { tone: 'hi', lit: true }))
    out.push(L(k.knurl(0, 0, CAP_R, CAR_TOP + 1.6, CAP_TOP - 1.4, 44, P, 0.3), { tone: 'lo' }))
    out.push(L(k.sideArc(0, 0, CAP_R, CAP_TOP - 1.4, P, 32), { tone: 'faint' }))
    out.push(L(k.ring(0, 0, CAP_R - 2, CAP_TOP, P, 40), { tone: 'lo' }))
    out.push(L(k.lineOnTop([0, -CAP_R + 2.6], [0, CAP_R - 2.6], CAP_TOP, P), { tone: 'lit' }))
    return out.join('')
  }

  const start = 40
  const svg = k.figureSvg({
    width: W, height: H,
    label: 'A fader on two rails. A ball plunger on the carriage drops into a notch on a detent bar at every step, so the thumb only rests on a step. A pointer reads a ruler with a tick every step and a long tick every large step, and the track is filled in the accent colour from zero up to the thumb.',
    body: [
      plate(),
      detentBar(),
      stop(-131),
      track(),
      `<path data-part="fill" d="" style="fill:var(--anatomy-lit);opacity:.85"/>`,
      rail(RAILS[0]),
      rail(RAILS[1]),
      `<g data-part="carriage" transform="${k.translateAlong(P, [X0 + start * PER, 0, 0])}"><g data-part="plunger">${plunger()}</g>${carriage()}</g>`,
      stop(119),
    ],
  })

  const live = `
const P = ${JSON.stringify(P)};
const MIN = ${MIN}, MAX = ${MAX}, STEP = ${STEP}, LARGE = ${LARGE}, X0 = ${X0}, PER = ${PER}, FLOOR = ${TRACK_H};
const stage = document.querySelector('.iso-stage'), svg = stage.querySelector('svg');
const car = svg.querySelector('[data-part="carriage"]'), pin = svg.querySelector('[data-part="plunger"]'), fill = svg.querySelector('[data-part="fill"]');
const readout = document.querySelector('[data-readout]');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const clampV = (v) => Math.min(MAX, Math.max(MIN, v));
const snap = (v) => clampV(Math.round((v - MIN) / STEP) * STEP + MIN);
let value = ${start}, how = 'step ' + STEP, x = X0 + value * PER, rate = 0;
let frame = 0, last = 0, clock = 0, touring = !still.matches, visible = false, idle = 0;
const TOUR = [[65, 'large step +' + LARGE], [70, 'step +' + STEP], [75, 'step +' + STEP], [50, 'large step −' + LARGE], [25, 'large step −' + LARGE], [100, 'End'], [0, 'Home'], [40, 'pointer']];
let tourAt = -1;
const band = (to) => { const y0 = -3.2, y1 = 3.2, z = FLOOR + 0.05; return 'M' + [[X0 - 2, y0], [to, y0], [to, y1], [X0 - 2, y1]].map(([a, b]) => iso([a, b, z], P).join(' ')).join('L') + 'Z'; };
function draw() {
  car.setAttribute('transform', translateAlong(P, [x, 0, 0]));
  // Between notches the ball rides up the flank: 0 in a notch, 0.9 at the crest.
  const phase = ((x - X0) / (STEP * PER)) * Math.PI * 2;
  pin.setAttribute('transform', translateAlong(P, [0, 0, 0.45 * (1 - Math.cos(phase))]));
  fill.setAttribute('d', x > X0 - 1 ? band(x) : '');
  const text = 'value ' + value + ' · ' + how;
  if (readout.textContent !== text) readout.textContent = text;
  stage.setAttribute('aria-valuenow', String(value));
}
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60; last = now;
  if (touring) { clock += dt; const i = Math.floor(clock / 1.6) % TOUR.length; if (i !== tourAt) { tourAt = i; value = TOUR[i][0]; how = TOUR[i][1]; } }
  const want = X0 + (value - MIN) * PER;
  if (still.matches) { x = want; rate = 0; }
  else for (let i = 0; i < 4; i++) { rate += ((want - x) * 520 - rate * 34) * dt / 4; x += rate * dt / 4; }
  if (Math.abs(want - x) < 0.01 && Math.abs(rate) < 0.01) { x = want; rate = 0; }
  draw();
  const settled = !touring && rate === 0 && x === want;
  frame = visible && !settled ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
const steer = (v, label) => { touring = false; tourAt = -1; value = clampV(v); how = label; clearTimeout(idle); idle = setTimeout(() => { touring = !still.matches; clock = 0; run(); }, 4000); run(); };
new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: '120px 0px' }).observe(stage);
// The pointer: across the track, snapped to the nearest step, as the slider does.
const ax = axisVector(P, [1, 0, 0]);
stage.addEventListener('pointermove', (e) => {
  const box = svg.getBoundingClientRect(), s = ${W} / box.width;
  const o = iso([X0, 0, ${CAR_TOP}], P), sx = (e.clientX - box.left) * s - o[0], sy = (e.clientY - box.top) * s - o[1];
  const world = (sx * ax[0] + sy * ax[1]) / (ax[0] * ax[0] + ax[1] * ax[1]);
  steer(snap(MIN + world / PER), 'pointer, snapped to step ' + STEP);
});
stage.addEventListener('keydown', (e) => {
  const big = e.shiftKey ? LARGE : STEP, name = e.shiftKey ? 'Shift + arrow, ' + LARGE : 'arrow, ' + STEP;
  const map = { ArrowRight: [value + big, name], ArrowUp: [value + big, name], ArrowLeft: [value - big, name], ArrowDown: [value - big, name],
    PageUp: [value + LARGE, 'Page Up, ' + LARGE], PageDown: [value - LARGE, 'Page Down, ' + LARGE], Home: [MIN, 'Home'], End: [MAX, 'End'] };
  const m = map[e.key]; if (!m) return; e.preventDefault(); steer(m[0], m[1]);
});
draw();
`

  const body = k.plateHtml({
    fig: 'Fig 1',
    title: 'Slider',
    hint: 'Hover the track, or use the arrow keys',
    readout: `value ${start} · step ${STEP}`,
    keys: [
      { mark: 'lit', label: 'Thumb and filled range: what the value moves' },
      { mark: 'raised', label: `Detent bar: a notch every step (${STEP}), a deep one every large step (${LARGE})` },
    ],
    caption: `A slider with min ${MIN}, max ${MAX}, step ${STEP} and largeStep ${LARGE}. The ball plunger only rests in a notch, the way the value only lands on a step: the arrow keys move one step, Shift with an arrow or Page Up and Down one large step, Home and End jump to the ends.`,
    body: `<div class="iso-stage" tabindex="0" role="slider" aria-label="Slider: arrow keys move the thumb one step, Page Up and Page Down one large step" aria-valuemin="${MIN}" aria-valuemax="${MAX}" aria-valuenow="${start}">${svg}</div>`,
  })
  return {
    title: 'Slider: how it works', body, live, ratio: `${W} / ${H + 120}`,
    lede: 'The slider drawn as a fader on a detent bar: the thumb can only rest in a notch, the way the value can only land on a `step`. Hover the track, or focus the figure and use the same keys as the slider.',
  }
}
