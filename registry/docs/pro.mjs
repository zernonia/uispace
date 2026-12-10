// Docs for the WebGL and Three.js scenes, open (@uiverse/scenes) and Pro. Shared parts are filled in by `scene()`:
// prop notes, a colour demo and a slow-motion demo, pairings, and related scenes by family.
const FAMILIES = {
  space: ['black-hole', 'galaxy', 'nebula', 'starfield', 'warp-tunnel', 'low-poly-planet', 'globe', 'ringed-planet', 'constellation'],
  fluid: ['glass-blob', 'ferrofluid', 'liquid-chrome', 'ink-smoke', 'metaballs', 'silk', 'ocean', 'caustics', 'rain-glass', 'bubbles', 'jelly-cube', 'cloth-flag', 'jellyfish'],
  light: ['plasma', 'plasma-ball', 'flames', 'god-rays', 'light-ribbons', 'fireflies', 'aurora', 'cursor-trail', 'neon-rings', 'lanterns'],
  pattern: ['voronoi', 'truchet', 'hex-grid', 'kaleidoscope', 'julia-fractal', 'topography', 'flow-lines', 'wave-lines', 'dither-gradient', 'halftone', 'dot-field', 'gradient-mesh'],
  object: ['crystal', 'iridescent-knot', 'dna-helix', 'breathing-sphere', 'orb', 'hologram-card', 'particle-morph', 'particle-text', 'glass-cubes', 'shatter-sphere', 'sound-sphere', 'snow-globe'],
  retro: ['synth-terrain', 'neon-grid', 'code-rain', 'bar-field', 'ripple-rings', 'voxel-wave', 'point-wave'],
  world: ['horizon-sun', 'sand-dunes', 'isometric-city', 'tornado', 'bird-flock', 'sakura', 'torii-dusk', 'lighthouse', 'paper-boat', 'origami-crane'],
  craft: ['desk-lamp', 'retro-tv', 'vinyl-player', 'puzzle-cube', 'hourglass', 'coin-flip', 'dice-roll', 'orrery', 'lava-lamp', 'gear-train', 'pendulum-wave', 'card-fan'],
  interface: ['arcade-button', 'keycaps', 'gel-button', 'voxel-text', 'neon-sign'],
}
const familyOf = (slug) => Object.values(FAMILIES).find((f) => f.includes(slug)) ?? []
const PAIRS = {
  space: ['announcement', 'typewriter', 'button', 'text-reveal'],
  fluid: ['card', 'button', 'text-reveal', 'badge'],
  light: ['announcement', 'button', 'shine-border', 'scramble-text'],
  pattern: ['card', 'button', 'badge', 'spotlight'],
  object: ['tilt-card', 'card', 'button', 'badge'],
  retro: ['terminal', 'typewriter', 'button', 'scramble-text'],
  world: ['hero-waitlist', 'text-reveal', 'button', 'announcement'],
  craft: ['tilt-card', 'card', 'button', 'text-reveal'],
  interface: ['button', 'cta-banner', 'hero-centered', 'kbd'],
}
const PALETTE = "['#22d3ee', '#a78bfa', '#f472b6']"

/**
 * @param {string} slug
 * @param {string[]} intro
 * @param {{ props?: Record<string, [string, string]>, prop?: 'colors' | 'color' | 'none', speed?: boolean, demo?: boolean, faq?: [string, string][], keys?: [string, string][] }} o
 */
function scene(slug, intro, o = {}) {
  const prop = o.prop ?? 'colors'
  const speed = o.speed ?? prop === 'colors'
  const fam = Object.entries(FAMILIES).find(([, l]) => l.includes(slug))?.[0] ?? 'pattern'
  const props = {}
  if (prop === 'colors') props.colors = ['theme', 'Up to three CSS colours. Without them the scene uses the theme’s primary colour and two partners.']
  if (prop === 'color') props.color = ['theme', 'One CSS colour; defaults to the theme’s primary colour.']
  if (speed) props.speed = ['1', '1 is the designed pace; 0 holds still while the pointer still answers.']
  Object.assign(props, o.props ?? {})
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
  'horizon-sun': scene('horizon-sun', ['A low sun over still water at dusk, the sky banded in your colours and the reflection broken into ripples, with a glitter path under the sun.', 'The sun follows the pointer along the horizon; holding down lets it flare. A calm hero for travel, wellness and launch pages.']),
  'sand-dunes': scene('sand-dunes', ['Rolling dunes at golden hour, lit low from the side, with fine ripples in the sand and grains streaming off the crests as the camera glides over them.', 'The pointer steers the glide; holding down lifts the wind.']),
  'point-wave': scene('point-wave', ['A sea of glowing points rolling in waves, seen from just above the surface.', 'A swell rises under the pointer, and each click drops a ring that spreads across the whole field.']),
  'glass-cubes': scene('glass-cubes', ['A cloud of rounded glass cubes tumbling slowly, catching studio light along their edges and bending the colours behind them.', 'They drift out of the pointer’s way; a click scatters them and they spring back home.']),
  'cloth-flag': scene('cloth-flag', ['A silk banner in three bands of your colours, pinned to its pole and rippling with soft light across the folds.', 'The pointer sets the wind; holding down gusts.']),
  'gel-button': scene('gel-button', ['A glossy pill of coloured gel with light swirling inside it, sized to its box, so it works as a big call-to-action behind your label.', 'It swells toward the pointer, squashes when pressed and springs back on release.'], {
    faq: [['Is it a real button?', 'The scene is decorative. Put a `<button>` (or link) in the default slot so it is focusable and labelled; the gel reacts to the pointer around it.']],
  }),
  'ringed-planet': scene('ringed-planet', ['A banded gas giant with a wide ring of dust and ice, the planet’s shadow falling across the far side of the ring, among faint stars.', 'The pointer tilts the view; holding down spins the rings faster.']),
  'jelly-cube': scene('jelly-cube', ['A translucent gummy cube, lit through like jelly, wobbling gently as it turns.', 'Pressing dents it where the pointer is; letting go makes it jiggle back into shape.']),
  tornado: scene('tornado', ['Nine thousand specks spiralling up a twisting funnel, narrow at the foot and wide at the top, over a dusty ground.', 'The funnel’s foot follows the pointer; holding down spins it up into a storm.']),
  'snow-globe': scene('snow-globe', ['A glass globe around a tiny pine forest on a snowy mound, with snow drifting slowly down.', 'Click to shake it: the snow whirls up and settles again. The pointer turns the globe.']),
  constellation: scene('constellation', ['Stars drifting in depth, joined by faint lines whenever two come close, like a living network.', 'Stars near the pointer light up and link to it; a click sends a pulse rippling out through the web.']),
  'shatter-sphere': scene('shatter-sphere', ['A faceted sphere of flat-shaded triangles.', 'A click cracks it apart into shards that hang there turning, then pull back together. Shards lift toward the pointer as it passes.']),
  'sound-sphere': scene('sound-sphere', ['A sphere pulsing to an unheard four-on-the-floor beat, its surface rippling in rings like a speaker cone.', 'It leans toward the pointer and kicks on every click. Good behind music, podcasts and voice AI.']),
  'bird-flock': scene('bird-flock', ['A murmuration of paper birds wheeling across a dusk sky, each flapping to its own beat.', 'Without the pointer the flock loops a slow figure of eight; with it, the flock gives chase. A click startles it outward.']),
  lanterns: scene('lanterns', ['Paper sky lanterns rising slowly through the night over a dark hill, each glowing warm and flickering.', 'They drift with the pointer’s breeze; a click releases more from the hill.']),
  'isometric-city': scene('isometric-city', ['A block of towers seen from above at an angle, their windows lighting up at random as dusk falls, turning slowly.', 'The pointer turns the city; a click sends a wave of lights out from the centre.']),
  'neon-rings': scene('neon-rings', ['Glowing dashed rings receding into the dark like a tunnel of light, each turning its own way.', 'The tunnel bends toward the pointer; a click sends a pulse of light down it.']),
  sakura: scene('sakura', ['Cherry blossom petals tumbling down through soft spring light, each curling and turning as it falls.', 'The pointer’s breeze blows them aside; a click sends a gust through the whole air.']),
  'voxel-wave': scene('voxel-wave', ['A grid of little cubes rising and falling in a slow wave, shaded like a field of breathing pixels.', 'Cubes jump under the pointer, and a click drops a ripple that rolls outward across the grid.']),
  jellyfish: scene('jellyfish', ['Translucent jellyfish pulsing through deep water under shafts of light, their bells contracting to push them along while long tentacles trail behind.', 'They drift toward the pointer; a click makes them all pulse at once.']),
  'torii-dusk': scene('torii-dusk', ['A vermilion shrine gate standing in still water at dusk: mist low on the surface, the gate reflected in the ripples, paper lanterns drifting past and the moon rising over distant hills.', 'The pointer swings the view around the gate; a click lights the lanterns brighter.']),
  lighthouse: scene('lighthouse', ['A striped lighthouse on a rock at night, its beam sweeping through sea spray over a rolling dark sea and catching the waves where it lands.', 'The pointer turns the view; a click flashes the lamp.']),
  'desk-lamp': scene('desk-lamp', ['An articulated desk lamp that turns its head to watch the pointer, its warm cone of light following across a wooden desk. Left alone, it looks around on its own.', 'A click switches it off and back on, with a little nod.']),
  'paper-boat': scene('paper-boat', ['A folded paper boat bobbing on a rainy puddle, rings spreading wherever drops land and the sky reflected in the water.', 'Rain falls harder under the pointer; a click drops a big splash that rocks the boat.']),
  'retro-tv': scene('retro-tv', ['A chunky wood-panelled television on a side table, rabbit ears and all. Its curved screen shows colour bars, a slow plasma or a bouncing logo, with scanlines and a rolling bar, and lights the wall behind.', 'The pointer turns the set; a click changes the channel through a burst of static.']),
  'vinyl-player': scene('vinyl-player', ['A turntable seen from above at an angle: the record’s grooves catch a sheen that stays put as it spins, and the label turns underneath.', 'A click lifts the tonearm and the platter winds down, or drops it and spins back up. The pointer tilts the deck.']),
  'puzzle-cube': scene('puzzle-cube', ['A 3×3 twisty puzzle cube in your colours, turning one layer at a time on its own with eased quarter turns.', 'The pointer turns the whole cube; a click twists the next layer straight away, and holding twists faster.']),
  hourglass: scene('hourglass', ['An hourglass in a wooden frame, sand pouring in a thin stream from the top bulb as a pile grows in the bottom.', 'A click flips it over with a spin and the sand runs again.']),
  'origami-crane': scene('origami-crane', ['A folded paper crane gliding in slow circles against a soft paper sky, wings beating, with a few small cranes passing far behind.', 'The pointer tilts its flight; holding down makes it flap harder and climb.']),
  'voxel-text': scene('voxel-text', ['Your word built from little glossy blocks that tumble in from all directions and lock into place, coloured along the word.', 'The pointer pushes blocks out of the word like a magnet; a click blows it apart and it rebuilds itself.'], { props: { text: ["'uiverse'", 'The word to build; short words read best.'] }, faq: [['What can I write?', 'Any short text in the `text` prop. It is drawn with the system font and turned into blocks, so it changes instantly when the prop does.']] }),
  'neon-sign': scene('neon-sign', ['Your words in glowing glass tubes on a brick wall, humming with a faint flicker and washing the bricks with coloured light.', 'A click switches it off and it stutters back on; the glow brightens near the pointer.'], { props: { text: ["'open late'", 'The words on the sign.'] }, faq: [['What can I write?', 'Any short text in the `text` prop; it is drawn in a script face as thin tubes.']] }),
  'arcade-button': scene('arcade-button', ['A big glossy arcade button in a brushed metal bezel. It lifts a touch toward the pointer, sinks with a springy click, and a ring of light runs out across the floor.', 'Put a real button or link on top as content so it is focusable and labelled.']),
  keycaps: scene('keycaps', ['A slice of a mechanical keyboard with tapered caps and glowing legends. Keys sink as the pointer passes over them and spring back up.', 'A click sends a ripple of keypresses across the whole board.']),
  'card-fan': scene('card-fan', ['A hand of glossy cards fanned out in 3D, each face marked in a colour from along your palette and a patterned back.', 'The card under the pointer rises out of the fan and turns toward you; a click riffles the hand into a new order.']),
  'coin-flip': scene('coin-flip', ['A heavy gold coin with a reeded edge and a star on its face, spinning on its edge on a dark table and wobbling as it slows.', 'A click tosses it high; it tumbles, lands with a bounce and settles.']),
  'dice-roll': scene('dice-roll', ['Two dice with rounded corners on a felt tray framed in wood.', 'A click throws them: they tumble across the felt, bounce off the rim and settle flat on a random face. The pointer tilts the tray a little.']),
  orrery: scene('orrery', ['A brass clockwork model of a solar system: planets on arms around a glowing sun, each at its own pace, with fine orbit rings and a ringed giant on the outside.', 'The pointer tilts the model; a click winds it up and the planets race round before slowing back.']),
  'lava-lamp': scene('lava-lamp', ['A retro lava lamp: glowing wax rises in blobs, stretches, splits and sinks again inside the glass, ray-marched each frame so the blobs really merge.', 'The pointer warms the wax so it rises faster; a click sends up one big blob.']),
  'gear-train': scene('gear-train', ['Brass and steel gears meshing on a dark brushed plate, each turning at the speed its tooth count demands and in the opposite direction to its neighbour.', 'The pointer drives the train, faster near the middle; a click reverses it.']),
  'pendulum-wave': scene('pendulum-wave', ['A row of pendulums of slightly different lengths swinging together. They drift in and out of step, making snakes, waves and apparent chaos, then line up again every forty seconds.', 'The pointer tilts the frame; a click lets them all go again from one side.']),
}
