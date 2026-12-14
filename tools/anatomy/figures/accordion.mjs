// Accordion: a card-file rack of four trays. Each tray's front is the item's header (the
// trigger), the tray is its panel, and it slides out as far as its cards need, the way a panel
// opens to the height of its content. In the default single mode, pulling a tray sends the
// open one back; pulling the open one closes it (collapsible).
import { k } from '../lib.mjs'

const W = 540, H = 340
const ITEMS = [ // bottom to top; cards = how much content the panel holds
  { value: 'd', cards: 3 }, { value: 'c', cards: 6 }, { value: 'b', cards: 2 }, { value: 'a', cards: 4 },
]
const TRAY = { x: -34, y: -40, w: 68, d: 80, r: 2 }, TRAY_H = 8, PITCH = 19, Z0 = 6
const CARD_GAP = 7, CARD_LIFT = 7
const reach = (cards) => cards * CARD_GAP + 14 // how far a tray comes out
const POSTS = { x: 37, y: 47 }, TOP = Z0 + PITCH * ITEMS.length + 1
const BASE = { x: -50, y: -58, w: 100 + 60, d: 116, r: 6 }, BASE_H = 7, FOOT_H = 4

export function build(theme) {
  const P = k.fitProjection(
    [...k.boxCorners(BASE, -BASE_H - FOOT_H, 0), ...k.boxCorners({ x: -42, y: -52, w: 84 + reach(6), d: 104, r: 0 }, 0, TOP + 4)],
    W, H, { pad: 16, azimuth: 24, elevation: 42 },
  )
  const at = (p) => k.iso(p, P)
  const S = (paths, style) => k.solidSvg(paths, style)
  const L = (d, style) => k.lineSvg(d, style)
  const D = (points, style) => k.dotsSvg(points, style)

  function base() {
    const out = [`<path class="iso-halo" d="${k.haloOf(BASE, -BASE_H - FOOT_H, BASE_H, P)}"/>`]
    for (const [x, y] of k.corners(BASE, 14).sort((a, b) => k.depthOf([...a, 0], P) - k.depthOf([...b, 0], P))) {
      out.push(S(k.cylinder(x, y, 6, -BASE_H - FOOT_H, 1.4, P, 24), { tone: 'lo' }))
      out.push(S(k.cylinder(x, y, 4.6, -BASE_H - FOOT_H + 1.4, FOOT_H - 1.4, P, 24), { tone: 'mid' }))
    }
    out.push(S(k.slabOf(BASE, -BASE_H, BASE_H, P, 6, 1.2), { tone: 'mid' }))
    out.push(L(k.planOutline(k.insetPlan(BASE, 4), 0, P), { tone: 'lo' }))
    return out.join('')
  }
  const post = (x, y) => S(k.cylinder(x, y, 2.6, 0, TOP, P, 20), { tone: 'mid', crease: 'none' }) +
    L([Z0 - 2, ...ITEMS.map((_, i) => Z0 + PITCH * i - 1.2)].slice(1).map((z) => k.sideArc(x, y, 2.6, z, P, 12)).join(''), { tone: 'faint' })
  // Runners: a strip each side under every tray, fixed to the posts.
  const runner = (side, i) => {
    const z = Z0 + PITCH * i - 1.6, inner = TRAY.y + TRAY.d
    return S(k.slabOf({ x: -POSTS.x, y: side < 0 ? -POSTS.y - 1.2 : inner - 0.2, w: POSTS.x * 2, d: POSTS.y + 1.2 - inner + 0.2, r: 0.4 }, z, 1.6, P, 2), { tone: 'lo', crease: 'none' })
  }
  function top() {
    const plan = { x: -POSTS.x - 4, y: -POSTS.y - 4, w: (POSTS.x + 4) * 2, d: (POSTS.y + 4) * 2, r: 3 }
    return S(k.slabOf(plan, TOP, 3.4, P, 4, 0.8), { tone: 'mid' }) +
      L(k.planOutline(k.insetPlan(plan, 4), TOP + 3.4, P, 4), { tone: 'faint' }) +
      D(k.corners(plan, 4).map(([x, y]) => at([x, y, TOP + 3.4])), { size: 0.45 })
  }

  // One tray at rest; the live code slides it along +y.
  function tray(item, i) {
    const z = Z0 + PITCH * i, out = []
    out.push(S(k.slabOf(TRAY, z, TRAY_H, P, 3, 0.5), { tone: 'mid' }))
    out.push(L(k.planOutline(k.insetPlan(TRAY, 2.2), z + TRAY_H, P, 3), { tone: 'lo' }))
    // Cards standing in it, from the back to the front: the panel's content.
    for (let c = item.cards - 1; c >= 0; c--) {
      const x = TRAY.x + TRAY.w - 8 - c * CARD_GAP - 1
      const card = { x, y: TRAY.y + 5, w: 1, d: TRAY.d - 10, r: 0.2 }
      out.push(S(k.slabOf(card, z + TRAY_H - 2, CARD_LIFT + 2, P, 1), { tone: 'hi', crease: 'none' }))
      // An index tab on each card, staggered.
      const ty = TRAY.y + 8 + ((c * 17) % (TRAY.d - 26))
      out.push(S(k.slabOf({ x, y: ty, w: 1, d: 10, r: 0.2 }, z + TRAY_H + CARD_LIFT, 2.6, P, 1), { tone: 'hi', crease: 'none' }))
    }
    // Front (the header): a plate, a label holder and a pull; the lit copy fades in when open.
    const fx = TRAY.x + TRAY.w
    const front = (lit) => S(k.slabOf({ x: fx, y: TRAY.y - 1.5, w: 2.4, d: TRAY.d + 3, r: 0.6 }, z - 1, TRAY_H + 2.6, P, 2, 0.3), { tone: 'hi', lit })
    out.push(front(false), `<g data-part="lit" opacity="0">${front(true)}</g>`)
    out.push(S(k.slabOf({ x: fx + 2.4, y: -26, w: 0.8, d: 22, r: 0.3 }, z + TRAY_H - 4.6, 4, P, 1), { tone: 'mid', crease: 'none' }))
    const pull = { x: fx + 2.4, y: 10, w: 3, d: 16, r: 1.2 }
    out.push(S(k.slabOf(pull, z + 1.6, 2.2, P, 2, 0.3), { tone: 'mid' }))
    out.push(`<path data-part="focus" class="iso-line" data-tone="lit" d="${k.planOutline(k.insetPlan(pull, -1.6), z + 3.8, P, 3)}" opacity="0"/>`)
    return `<g data-part="tray" data-value="${item.value}">${out.join('')}</g>`
  }

  const svg = k.figureSvg({
    width: W, height: H,
    label: 'A card-file rack with four trays. Each tray front is an accordion header and the tray is its panel; a tray slides out as far as the cards in it need. Only one tray is out at a time: pulling another sends the open one back.',
    body: [
      base(),
      post(-POSTS.x, -POSTS.y), post(POSTS.x, -POSTS.y),
      ...ITEMS.map((_, i) => runner(-1, i)),
      `<g data-part="trays">${ITEMS.map(tray).join('')}</g>`,
      ...ITEMS.map((_, i) => runner(1, i)),
      post(-POSTS.x, POSTS.y), post(POSTS.x, POSTS.y),
      top(),
    ],
  })

  const live = `
const P = ${JSON.stringify(P)};
const ITEMS = ${JSON.stringify(ITEMS.map((it) => ({ ...it, reach: reach(it.cards) })))};
const Z0 = ${Z0}, PITCH = ${PITCH}, FRONT = ${TRAY.x + TRAY.w};
const stage = document.querySelector('.iso-stage'), svg = stage.querySelector('svg');
const trays = [...svg.querySelectorAll('[data-part="tray"]')];
const readout = document.querySelector('[data-readout]');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let open = null, focus = -1, why = 'single mode';
const out = ITEMS.map(() => 0), rate = ITEMS.map(() => 0), lit = ITEMS.map(() => 0);
let frame = 0, last = 0, clock = 0, touring = !still.matches, visible = false, idle = 0, tourAt = -1;
// Top tray first, the way the headers read.
const TOUR = [[3, 'opened a'], [1, 'opened c, closed a'], [2, 'opened b, closed c'], [2, 'closed b (collapsible)'], [0, 'opened d']];
function draw() {
  trays.forEach((t, i) => {
    t.setAttribute('transform', translateAlong(P, [out[i], 0, 0]));
    t.querySelector('[data-part="lit"]').setAttribute('opacity', lit[i].toFixed(3));
    t.querySelector('[data-part="focus"]').setAttribute('opacity', i === focus ? '1' : '0');
  });
  const text = 'value [' + (open === null ? '' : '"' + ITEMS[open].value + '"') + '] · ' + why;
  if (readout.textContent !== text) readout.textContent = text;
}
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60; last = now;
  if (touring) { clock += dt; const s = Math.floor(clock / 2.1) % TOUR.length; if (s !== tourAt) { tourAt = s; const [i, w] = TOUR[s]; open = open === i ? null : i; why = w; } }
  let moving = false;
  ITEMS.forEach((it, i) => {
    const want = open === i ? it.reach : 0;
    if (still.matches) { out[i] = want; rate[i] = 0; }
    else for (let s = 0; s < 4; s++) { rate[i] += ((want - out[i]) * 170 - rate[i] * 24) * dt / 4; out[i] += rate[i] * dt / 4; }
    if (Math.abs(want - out[i]) < 0.02 && Math.abs(rate[i]) < 0.02) { out[i] = want; rate[i] = 0; } else moving = true;
    const l = open === i ? 1 : 0;
    lit[i] = still.matches ? l : lit[i] + (l - lit[i]) * (1 - Math.exp(-dt / 0.12));
    if (Math.abs(l - lit[i]) < 0.003) lit[i] = l; else moving = true;
  });
  draw();
  frame = visible && (touring || moving) ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
const press = (i) => {
  touring = false; focus = i;
  const was = open;
  if (open === i) { open = null; why = 'closed ' + ITEMS[i].value + ' (collapsible)'; }
  else { open = i; why = 'opened ' + ITEMS[i].value + (was === null ? '' : ', closed ' + ITEMS[was].value); }
  clearTimeout(idle); idle = setTimeout(() => { touring = !still.matches; focus = -1; clock = 0; tourAt = -1; open = null; run(); }, 6000); run();
};
new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: '120px 0px' }).observe(stage);
// Click: the header (tray front) nearest the pointer.
stage.addEventListener('click', (e) => {
  const box = svg.getBoundingClientRect(), s = ${W} / box.width, px = (e.clientX - box.left) * s, py = (e.clientY - box.top) * s;
  let best = 0, dist = Infinity;
  ITEMS.forEach((_, i) => { const [x, y] = iso([FRONT + out[i], 0, Z0 + PITCH * i + 4], P); const d = (x - px) ** 2 + (y - py) ** 2; if (d < dist) { dist = d; best = i; } });
  press(best);
});
// Keys: the headers in reading order (top tray first), Enter or Space to toggle.
stage.addEventListener('keydown', (e) => {
  const order = ITEMS.map((_, i) => ITEMS.length - 1 - i), at = order.indexOf(focus);
  let to = null;
  if (e.key === 'ArrowDown') to = order[Math.min(order.length - 1, at + 1)];
  if (e.key === 'ArrowUp') to = order[Math.max(0, at < 0 ? 0 : at - 1)];
  if (e.key === 'Home') to = order[0];
  if (e.key === 'End') to = order[order.length - 1];
  if (to !== null) { e.preventDefault(); touring = false; clearTimeout(idle); focus = to; why = 'focus on ' + ITEMS[to].value; draw(); run(); return; }
  if ((e.key === 'Enter' || e.key === ' ') ) { e.preventDefault(); press(focus < 0 ? ITEMS.length - 1 : focus); }
});
draw();
`

  const body = k.plateHtml({
    fig: 'Fig 3',
    title: 'Accordion',
    hint: 'Click a tray, or use ↑ ↓ and Enter',
    readout: 'value [] · single mode',
    keys: [
      { mark: 'lit', label: 'The open item’s header' },
      { mark: 'raised', label: 'Cards: the panel’s content, which sets how far it opens' },
    ],
    caption: 'An accordion holds one list of open values. By default it is single (multiple: false): opening an item closes the one that was open. It is also collapsible, so the open item can be closed and leave none. Each panel opens to the height of its content.',
    body: `<div class="iso-stage" tabindex="0" role="group" aria-label="Accordion: arrow keys move between the four headers, Enter or Space opens or closes one">${svg}</div>`,
  })
  return {
    title: 'Accordion: how it works', body, live, ratio: `${W} / ${H + 120}`,
    lede: 'The accordion drawn as a card-file rack: each tray is an item, its front the header and the cards inside the panel. Only one tray is out at a time. Click a tray, or focus the figure and use the arrow keys and Enter.',
  }
}
