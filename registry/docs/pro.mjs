// Docs for the Pro scenes (WebGL and Three.js). Shared parts are filled in by `scene()`:
// prop notes, a colour demo and a slow-motion demo, pairings, and related scenes by family.
const FAMILIES = {
  space: ['black-hole', 'galaxy', 'nebula', 'starfield', 'warp-tunnel', 'low-poly-planet', 'globe'],
  fluid: ['glass-blob', 'ferrofluid', 'liquid-chrome', 'ink-smoke', 'metaballs', 'silk', 'ocean', 'caustics', 'rain-glass', 'bubbles'],
  light: ['plasma', 'plasma-ball', 'flames', 'god-rays', 'light-ribbons', 'fireflies', 'aurora', 'cursor-trail'],
  pattern: ['voronoi', 'truchet', 'hex-grid', 'kaleidoscope', 'julia-fractal', 'topography', 'flow-lines', 'wave-lines', 'dither-gradient', 'halftone', 'dot-field', 'gradient-mesh'],
  object: ['crystal', 'iridescent-knot', 'dna-helix', 'breathing-sphere', 'orb', 'hologram-card', 'particle-morph', 'particle-text'],
  retro: ['synth-terrain', 'neon-grid', 'code-rain', 'bar-field', 'ripple-rings'],
}
const familyOf = (slug) => Object.values(FAMILIES).find((f) => f.includes(slug)) ?? []
const PAIRS = {
  space: ['announcement', 'typewriter', 'button', 'text-reveal'],
  fluid: ['card', 'button', 'text-reveal', 'badge'],
  light: ['announcement', 'button', 'shine-border', 'scramble-text'],
  pattern: ['card', 'button', 'badge', 'spotlight'],
  object: ['tilt-card', 'card', 'button', 'badge'],
  retro: ['terminal', 'typewriter', 'button', 'scramble-text'],
}
const PALETTE = "['#22d3ee', '#a78bfa', '#f472b6']"

/**
 * @param {string} slug
 * @param {string[]} intro
 * @param {{ prop?: 'colors' | 'color' | 'none', speed?: boolean, demo?: boolean, faq?: [string, string][], keys?: [string, string][] }} o
 */
function scene(slug, intro, o = {}) {
  const prop = o.prop ?? 'colors'
  const speed = o.speed ?? prop === 'colors'
  const fam = Object.entries(FAMILIES).find(([, l]) => l.includes(slug))?.[0] ?? 'pattern'
  const props = {}
  if (prop === 'colors') props.colors = ['theme', 'Up to three CSS colours. Without them the scene uses the theme’s primary colour and two partners.']
  if (prop === 'color') props.color = ['theme', 'One CSS colour; defaults to the theme’s primary colour.']
  if (speed) props.speed = ['1', '1 is the designed pace; 0 holds still while the pointer still answers.']
  const demos = []
  if (o.demo !== false) {
    if (prop === 'colors') demos.push({ id: 'colors', name: 'Custom colours', text: 'Three colours of your own instead of the theme.', props: { colors: PALETTE } })
    if (prop === 'color') demos.push({ id: 'color', name: 'Custom colour', text: 'Any CSS colour.', props: { color: "'#f472b6'" } })
    if (speed) demos.push({ id: 'slow', name: 'Slow motion', text: 'A `speed` of 0.3 for a calmer background.', props: { speed: '0.3' } })
  }
  return {
    intro,
    props,
    slots: { default: 'Content drawn above the scene, such as a heading or buttons.' },
    keys: o.keys ?? [],
    demos,
    faq: o.faq ?? [],
    pairs: PAIRS[fam],
    related: familyOf(slug).filter((s) => s !== slug).slice(0, 6),
  }
}

export default {
  aurora: scene('aurora', ['Slow, folded curtains of colour like the northern lights, leaning toward the pointer. A calm hero background with your content on top.'], { demo: false }),
  'bar-field': scene('bar-field', ['A city of glowing bars rising and falling in waves. Bars swell under the pointer, and holding down makes them jump.', 'Good behind music, analytics and data-heavy landing pages.']),
  'black-hole': scene('black-hole', ['A black hole with its accretion disk bent over and under the shadow by gravity, a thin photon ring at the edge, and the side spinning toward you beamed brighter.', 'Rays are marched through curved space each frame, so the lensing is real geometry, not a painted arc. The pointer tilts your view; holding down feeds the disk and it flares.'], {
    faq: [['Is it physically accurate?', 'The light paths are: each ray bends by the Schwarzschild orbit equation, which is why the far side of the disk shows above and below the shadow. Colours and brightness are tuned for looks rather than measured temperatures.']],
  }),
  'breathing-sphere': scene('breathing-sphere', ['A sphere of dots that slowly breathes in and out. Dots rise toward the pointer, and holding down makes it hold its breath.', 'A soft focal point for meditation, health and AI products.']),
  bubbles: scene('bubbles', ['Soap bubbles rise and sway, their thin films swirling with colour. Click one to pop it.']),
  caustics: scene('caustics', ['The shifting web of light on the floor of a pool. The pointer drags a ripple through the water.', 'Summery and calm behind travel and lifestyle pages.']),
  'code-rain': scene('code-rain', ['Columns of flickering glyphs fall, each led by a bright head. Columns near the pointer glow, and holding down floods the screen.']),
  crystal: scene('crystal', ['A faceted gem that splits light into the theme colours, turning inside a cage of glowing edges, with sparkles where facets catch the light.']),
  'cursor-trail': scene('cursor-trail', ['A glowing ribbon of light that follows the pointer and fades behind it. Draw with the pointer over any section.'], { prop: 'color' }),
  'dither-gradient': scene('dither-gradient', ['A glowing gradient shown through an 8×8 ordered dither, like retro pixel art. The pointer is a spotlight that brightens the pattern around it.']),
  'dna-helix': scene('dna-helix', ['A double helix of glossy beads and rungs. The pointer tilts it, and holding down unwinds it.', 'Made for biotech, science and health landing pages.']),
  'dot-field': scene('dot-field', ['A grid of dots that swells around the pointer; a click sends a ripple rolling across the whole field.'], { prop: 'color' }),
  ferrofluid: scene('ferrofluid', ['A glossy drop of magnetic fluid that grows spikes toward the pointer; holding down pulls harder.']),
  fireflies: scene('fireflies', ['Soft lights drifting and blinking in the dark. They swarm around the pointer and flare while you hold.']),
  flames: scene('flames', ['A fire licking up from the bottom edge to a white-hot core. It leans toward the pointer, and holding down stokes it.']),
  'flow-lines': scene('flow-lines', ['Fine streaks combed along a slowly turning current. The pointer stirs a vortex into the flow.']),
  galaxy: scene('galaxy', ['A spiral galaxy of glowing stars, inner ones orbiting faster than outer ones. The pointer tilts the disc.']),
  'glass-blob': scene('glass-blob', ['A liquid glass blob in iridescent colours. It swells toward the pointer and churns while held.']),
  globe: scene('globe', ['A globe of dots that turns on its own. Drag to spin it; it keeps your spin before easing back to its own pace.'], { prop: 'none', speed: false, demo: false, keys: [] }),
  'god-rays': scene('god-rays', ['Shafts of light breaking through a drifting canopy, with dust floating in the beams. The pointer moves the light source.']),
  'gradient-mesh': scene('gradient-mesh', ['Soft blobs of the theme colours drifting and folding together, with fine grain on top; one blob follows the pointer.', 'The quietest Pro background: works behind almost any hero.']),
  halftone: scene('halftone', ['Print-style dots whose size follows a slow gradient and swells into a lens around the pointer.'], { prop: 'color' }),
  'hex-grid': scene('hex-grid', ['A honeycomb lighting up in slow waves. Cells glow near the pointer, and a click sends a shockwave out.']),
  'hologram-card': scene('hologram-card', ['A floating holographic card with foil, scanlines and the odd glitch. It tilts toward the pointer.']),
  'ink-smoke': scene('ink-smoke', ['Coloured ink curling through water, built from folded noise. The pointer stirs it, and holding pours more.']),
  'iridescent-knot': scene('iridescent-knot', ['A torus knot in thin-film colours, like oil on chrome. The pointer tilts it, and holding winds it up.']),
  'julia-fractal': scene('julia-fractal', ['An endlessly shifting Julia set. The pointer sets the fractal’s constant, and holding zooms in.']),
  kaleidoscope: scene('kaleidoscope', ['A pattern folded into mirrored wedges, always turning. The pointer zooms and turns it, and holding adds wedges.']),
  'light-ribbons': scene('light-ribbons', ['Silky ribbons of light weaving and twisting. They bend toward the pointer and dance while you hold.']),
  'liquid-chrome': scene('liquid-chrome', ['A molten chrome surface reflecting studio lights in the theme colours. The pointer dents it, and holding sends ripples.']),
  'low-poly-planet': scene('low-poly-planet', ['A faceted little world with seas, peaks, drifting clouds and a thin atmosphere. The pointer turns it, and holding spins it.']),
  metaballs: scene('metaballs', ['Liquid blobs that drift and merge. One follows the pointer and pulls the rest toward it.'], { speed: false }),
  nebula: scene('nebula', ['Layered clouds of glowing gas over a star field, with parallax as the pointer moves. Holding down lights a new star.']),
  'neon-grid': scene('neon-grid', ['A glowing floor grid running to the horizon. It lights up near the pointer, and a click sends a ring across it.']),
  ocean: scene('ocean', ['Open water at dusk with long swells and foam under a low sun. The pointer moves the sun, and holding whips up the sea.']),
  orb: scene('orb', ['A glossy, slowly churning sphere that turns to face the pointer. A friendly focal point for AI assistants and voice products.'], { prop: 'color', demo: true }),
  'particle-morph': scene('particle-morph', ['Thousands of particles flowing between a sphere, a torus, a helix and a cube. Click for the next shape.']),
  'particle-text': scene('particle-text', ['A word drawn in particles that spring into place, scatter away from the pointer, and fly into the next word when the text changes.'], {
    prop: 'color', demo: false,
    faq: [['How do I change the word?', 'Set `text`. The particles fly from the old word straight into the new one, so cycling words makes a good hero.']],
  }),
  plasma: scene('plasma', ['Interfering sine fields in the theme colours, the classic demo-scene effect. The pointer adds a wave source of its own.']),
  'plasma-ball': scene('plasma-ball', ['A glass globe of lightning tendrils. One reaches for the pointer, and holding makes them crackle.']),
  'rain-glass': scene('rain-glass', ['Raindrops sliding down a misted window over blurred city lights. The pointer wipes the mist away.']),
  'ripple-rings': scene('ripple-rings', ['A dark pool where every click drops a stone. Rings spread, cross and catch the light.']),
  silk: scene('silk', ['A sheet of silk rippling in slow folds with a sheen sliding across it. The pointer dents it, and holding sends a wave through.']),
  starfield: scene('starfield', ['Stars rushing past. The pointer steers, and holding down engages warp.'], { prop: 'color' }),
  'synth-terrain': scene('synth-terrain', ['An endless wireframe landscape rolling toward a striped sun, synthwave style. The pointer steers, and holding speeds up.']),
  topography: scene('topography', ['An animated contour map with heavier index lines. The pointer raises a hill, and holding raises it higher.']),
  truchet: scene('truchet', ['A woven maze of arcs whose tiles keep turning to rewire the paths; tiles also turn as the pointer passes.']),
  voronoi: scene('voronoi', ['Living cells with glowing seams. The cell under the pointer lights up, and holding makes them shiver.']),
  'warp-tunnel': scene('warp-tunnel', ['A ribbed tunnel of light rushing toward the viewer. The pointer bends it, and holding goes to warp.']),
  'wave-lines': scene('wave-lines', ['Rows of fine lines that undulate and bunch up around the pointer, like a field of thread.'], { prop: 'color' }),
}
