// Switch: a slide switch in a small circuit. The thumb carries a roller that rides a cam with
// a crest in the middle, so it can only rest at either end (off or on, never between); past
// the crest it snaps the rest of the way. On closes the contact: current runs from the cell
// through the switch to the lamp, which lights in the accent.
import { k } from '../lib.mjs'

const W = 600, H = 290
const PLATE = { x: -110, y: -60, w: 220, d: 106, r: 8 }, PLATE_H = 10, FOOT_H = 5
const BODY = { x: -62, y: -22, w: 124, d: 44, r: 6 }, BODY_H = 13
const SLOT = { x: -40, y: -5.5, w: 80, d: 11, r: 5.5 }
const CAM = { x: -40, y: 12, w: 80, d: 7, r: 1.2 }, CAM_H = 1.8
const CAM_Y = CAM.y + CAM.d / 2
const CREST = 3.2 // how far the roller climbs at the crest
const OFF = -26, ON = 26
const CARRIER = { x: -13, y: -10, w: 26, d: 21, r: 2.6 }, CARRIER_H = 3.4
const KNOB = { x: -8.5, y: -7, w: 17, d: 14, r: 3.6 }, KNOB_TOP = 31
const LAMP = [86, -40], CELL = [-88, -38]
const TERM = [[-53, -14], [53, -14]] // screw terminals on the body's top, far side

// The cam's height under the roller at thumb position x: flat at both rests, a ramp up to the
// crest in the middle.
const camAt = (x) => CREST * Math.max(0, 1 - Math.abs(x) / (ON - 4)) ** 1.4

export function build(theme) {
  const P = k.fitProjection(
    [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [0, 0, KNOB_TOP + 2], [CELL[0], CELL[1], 22], [LAMP[0], LAMP[1], 14]],
    W, H, { pad: 18, azimuth: 46, elevation: 33 },
  )
  const at = (p) => k.iso(p, P)
  const S = (paths, style) => k.solidSvg(paths, style)
  const L = (d, style) => k.lineSvg(d, style)
  const D = (points, style) => k.dotsSvg(points, style)

  function plate() {
    const out = [`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`]
    for (const [x, y] of k.corners(PLATE, 20).sort((a, b) => k.depthOf([...a, 0], P) - k.depthOf([...b, 0], P))) {
      out.push(S(k.cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: 'lo' }))
      out.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: 'mid' }))
    }
    out.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: 'mid' }))
    out.push(L(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: 'lo' }))
    const screws = k.corners(PLATE, 10)
    out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(''), { tone: 'lo' }))
    out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }))
    return out.join('')
  }

  // A cell in a holder: clips at both ends, the cell standing in a cradle.
  function cell() {
    const [x, y] = CELL, out = []
    out.push(S(k.slabOf({ x: x - 11, y: y - 11, w: 22, d: 22, r: 3 }, 0, 3, P, 4, 0.5), { tone: 'mid' }))
    out.push(S(k.cylinder(x, y, 8, 3, 15, P, 40, 0.5), { tone: 'hi' }))
    out.push(L(k.sideArc(x, y, 8, 8, P, 32) + k.sideArc(x, y, 8, 15, P, 32), { tone: 'faint' }))
    out.push(S(k.cylinder(x, y, 3, 18, 2.2, P, 20), { tone: 'mid' }))
    out.push(D([at([x, y, 20.2])], { size: 0.6, tone: 'hi' }))
    out.push(D(k.corners({ x: x - 11, y: y - 11, w: 22, d: 22, r: 3 }, 2.5).map(([a, b]) => at([a, b, 3])), { size: 0.4, tone: 'lo' }))
    return out.join('')
  }

  // The lamp: a bezel and a lens; the lit lens is drawn over the dark one and fades in.
  function lamp() {
    const [x, y] = LAMP, out = []
    out.push(S(k.cylinder(x, y, 9, 0, 3, P, 40, 0.5), { tone: 'mid' }))
    out.push(S(k.cylinder(x, y, 7, 3, 2.4, P, 40), { tone: 'mid' }))
    out.push(L(k.knurl(x, y, 7, 3.4, 5, 40, P, 0.3), { tone: 'lo' }))
    out.push(S(k.cylinder(x, y, 5.4, 5.4, 6, P, 40, 0.6), { tone: 'hi' }))
    out.push(`<g data-part="glow" opacity="0">${S(k.cylinder(x, y, 5.4, 5.4, 6, P, 40, 0.6), { tone: 'hi', lit: true })}</g>`)
    out.push(L(k.ring(x, y, 3, 11.4, P, 24), { tone: 'lo' }))
    return out.join('')
  }

  function housing() {
    const out = [`<path class="iso-halo" d="${k.haloOf(BODY, 0, BODY_H, P)}" style="filter:blur(3px)"/>`]
    out.push(S(k.slabOf(BODY, 0, BODY_H, P, 6, 0.8), { tone: 'mid' }))
    out.push(L(k.sideSeam(BODY, 4, P, 6), { tone: 'faint' }))
    // Slot the thumb runs in.
    out.push(S(k.slabOf(SLOT, BODY_H, 0.2, P, 6), { tone: 'lo', crease: 'none', flat: true }))
    out.push(L(k.planOutline(SLOT, BODY_H, P, 6), { tone: 'lo' }))
    // Cam on the near side of the slot: a notch at each rest, the crest in the middle.
    out.push(S(k.slabOf(CAM, BODY_H, CAM_H, P, 2, 0.3), { tone: 'mid' }))
    out.push(S(k.slabOf({ x: -10, y: CAM.y, w: 20, d: CAM.d, r: 1.2 }, BODY_H + CAM_H, CREST - 0.6, P, 2, 0.3), { tone: 'mid' }))
    out.push(L([OFF, ON].map((x) => k.lineOnTop([x, CAM.y], [x, CAM.y + CAM.d], BODY_H + CAM_H, P)).join(''), { tone: 'hi' }))
    // Off and on marks on the far side.
    out.push(L(k.ring(OFF, -14, 2.2, BODY_H, P, 16), { tone: 'mid' }))
    out.push(L(k.lineOnTop([ON, -16.4], [ON, -11.6], BODY_H, P), { tone: 'hi' }))
    // Screw terminals.
    for (const [x, y] of TERM) {
      out.push(S(k.cylinder(x, y, 3.2, BODY_H, 1.6, P, 24), { tone: 'mid' }))
      out.push(L(k.lineOnTop([x - 2, y], [x + 2, y], BODY_H + 1.6, P), { tone: 'lo' }))
    }
    out.push(D(k.corners(BODY, 5).filter(([x]) => Math.abs(x) > 40).map(([x, y]) => at([x, y, BODY_H])), { size: 0.45, tone: 'lo' }))
    return out.join('')
  }

  function roller() {
    return S(k.cylinder(0, CAM_Y, 2.2, BODY_H + CAM_H, 2.4, P, 20), { tone: 'hi' }) +
      S(k.cylinder(0, CAM_Y, 0.9, BODY_H + CAM_H + 2.4, 2.6, P, 12), { tone: 'mid', crease: 'none' })
  }
  function thumb() {
    const out = [`<path class="iso-halo" d="${k.haloOf(k.insetPlan(CARRIER, 2), BODY_H, 0.1, P)}" style="filter:blur(2px)"/>`]
    out.push(S(k.slabOf(CARRIER, BODY_H, CARRIER_H, P, 4, 0.5), { tone: 'mid' }))
    out.push(D(k.corners(CARRIER, 2.4).map(([x, y]) => at([x, y, BODY_H + CARRIER_H])), { size: 0.38, tone: 'lo' }))
    out.push(S(k.slabOf(KNOB, BODY_H + CARRIER_H, KNOB_TOP - BODY_H - CARRIER_H, P, 6, 0.6), { tone: 'hi', lit: true }))
    out.push(L([-3, 0, 3].map((x) => k.lineOnTop([x, KNOB.y], [x, KNOB.y + KNOB.d], KNOB_TOP, P)).join(''), { tone: 'lo' }))
    return out.join('')
  }
  // Arm from the carrier out over the cam; the roller's pin rides up and down in its bore.
  const arm = () => S(k.slabOf({ x: -2.4, y: CARRIER.y + CARRIER.d - 1, w: 4.8, d: CAM_Y - (CARRIER.y + CARRIER.d) + 3.6, r: 1.2 }, BODY_H + CAM_H + CREST + 4.8, 1.8, P, 2, 0.3), { tone: 'mid' }) +
    k.dotsSvg([at([0, CAM_Y, BODY_H + CAM_H + CREST + 6.6])], { size: 0.5, tone: 'lo' })

  // Wires: the cell to the left terminal, the right terminal to the lamp, and the lamp back
  // to the cell along the far edge. A dashed accent line runs over them while current flows.
  const route = [
    [[CELL[0] + 3, CELL[1], 20.2], [CELL[0] + 3, CELL[1], 24], [TERM[0][0], TERM[0][1] - 2, 20], [TERM[0][0], TERM[0][1], BODY_H + 1.6]],
    [[TERM[1][0], TERM[1][1], BODY_H + 1.6], [TERM[1][0], TERM[1][1] - 2, 20], [LAMP[0] - 7, LAMP[1] + 2, 14], [LAMP[0] - 8.6, LAMP[1], 2.5]],
    [[LAMP[0], LAMP[1] - 9, 1.5], [LAMP[0], -55, 0.8], [CELL[0], -55, 0.8], [CELL[0], CELL[1] - 11, 1.5]],
  ]
  const wire = (r, on) => {
    const s = r.map((p) => at(p))
    return on
      ? k.lineSvg(`M${s.map((p) => p.join(' ')).join('L')}`, { tone: 'lit', flow: true })
      : k.wireSvg(s[0], s[s.length - 1], { via: s.slice(1, -1), tone: 'mid', size: 0.9 })
  }

  const svg = k.figureSvg({
    width: W, height: H,
    label: 'A slide switch in a circuit with a cell and a lamp. The thumb carries a roller that rides a cam with a crest in the middle, so the thumb can only rest off or on. When it is on, the contact closes, current flows along the wires and the lamp lights.',
    body: [
      plate(),
      wire(route[2], false),
      cell(),
      lamp(),
      housing(),
      `<g data-part="thumb" transform="${k.translateAlong(P, [OFF, 0, 0])}">${thumb()}<g data-part="roller">${roller()}</g>${arm()}</g>`,
      wire(route[0], false) + wire(route[1], false),
      `<g data-part="current" opacity="0">${route.map((r) => wire(r, true)).join('')}</g>`,
    ],
  })

  const live = `
const P = ${JSON.stringify(P)};
const OFF = ${OFF}, ON = ${ON}, CREST = ${CREST};
const stage = document.querySelector('.iso-stage'), svg = stage.querySelector('svg');
const thumb = svg.querySelector('[data-part="thumb"]'), roller = svg.querySelector('[data-part="roller"]');
const glow = svg.querySelector('[data-part="glow"]'), current = svg.querySelector('[data-part="current"]');
const readout = document.querySelector('[data-readout]');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const camAt = ${camAt.toString()};
let checked = false, x = OFF, rate = 0, light = 0;
let frame = 0, last = 0, clock = 0, touring = !still.matches, visible = false, idle = 0;
function draw() {
  thumb.setAttribute('transform', translateAlong(P, [x, 0, 0]));
  // The roller rides the cam: it lifts toward the crest, the arm stays level.
  roller.setAttribute('transform', translateAlong(P, [0, 0, camAt(x)]));
  glow.setAttribute('opacity', light.toFixed(3));
  current.setAttribute('opacity', (light > 0.5 ? 1 : 0).toString());
  const text = 'aria-checked ' + checked + ' · ' + (checked ? 'on, lamp lit' : 'off');
  if (readout.textContent !== text) readout.textContent = text;
  stage.setAttribute('aria-checked', String(checked));
}
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60; last = now;
  if (touring) { clock += dt; const want = Math.floor(clock / 2.2) % 2 === 1; if (want !== checked) checked = want; }
  const want = checked ? ON : OFF;
  if (still.matches) { x = want; rate = 0; }
  // A stiff spring: the cam's slope pushes the thumb away from the crest once it is past it.
  else for (let i = 0; i < 4; i++) { rate += ((want - x) * 900 - rate * 46) * dt / 4; x += rate * dt / 4; }
  if (Math.abs(want - x) < 0.01 && Math.abs(rate) < 0.01) { x = want; rate = 0; }
  // The contact closes once the thumb is past the crest; the lamp takes a moment to warm.
  const closed = x > 0 ? 1 : 0;
  light = still.matches ? closed : light + (closed - light) * (1 - Math.exp(-dt / (closed ? 0.09 : 0.18)));
  if (Math.abs(closed - light) < 0.002) light = closed;
  draw();
  const settled = !touring && rate === 0 && x === want && light === closed;
  frame = visible && !settled ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
const toggle = () => { touring = false; checked = !checked; clearTimeout(idle); idle = setTimeout(() => { touring = !still.matches; clock = checked ? 2.2 : 0; run(); }, 5000); run(); };
new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: '120px 0px' }).observe(stage);
stage.addEventListener('click', toggle);
stage.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } });
draw();
`

  const body = k.plateHtml({
    fig: 'Fig 2',
    title: 'Switch',
    hint: 'Click, or press Space',
    readout: 'aria-checked false · off',
    keys: [
      { mark: 'lit', label: 'Thumb and lamp: the checked state' },
      { mark: 'raised', label: 'Cam: a rest at each end, a crest between' },
    ],
    caption: 'A switch is a checkbox with only two states and a thumb that slides between them. The roller has to climb the crest to change sides, so the thumb is never left halfway: past the middle the spring finishes the move. Space toggles it, and the hidden checkbox inside submits its value with a form.',
    body: `<div class="iso-stage" tabindex="0" role="switch" aria-checked="false" aria-label="Switch: press Space to toggle">${svg}</div>`,
  })
  return {
    title: 'Switch: how it works', body, live, ratio: `${W} / ${H + 120}`,
    lede: 'The switch drawn as a slide switch in a circuit: the thumb rests off or on, never between, and on lights the lamp. Click it, or focus it and press Space.',
  }
}
