// Functions a component's module exports beside its controller, for the Functions part of its API
// reference: what each takes and gives back, and an example. Every example runs in
// tests/e2e/docs-functions.test.mjs: a line ending in `// → value` must give that value.
// `show` lists Persona looks drawn under the example.
const at = (slug) => `@uispace/core/${slug}`
const F = {
  persona: [
    { name: 'buildPersona', sig: '(look: PersonaLook) => { knobs, colors, palette, art }', text: 'What a name turns into, without drawing it. `knobs` lists every trait of the style: the values it can take (`list`, or `min` and `max`), the one this name got (`value`), and whether you set it yourself (`set`). Use it to build an avatar editor. `look` takes the component’s props.', code: `import { buildPersona } from '${at('persona')}'

const { knobs, colors, palette } = buildPersona({ name: 'Maya Chen' })
palette // → 'lagoon'
colors[1] // → '#14A3A0'
knobs.shape.value // → 'drop'
knobs.shape.list?.length // → 11

// Pass a choice back as a trait: the name still decides the rest.
buildPersona({ name: 'Maya Chen', traits: { shape: 'star' } }).knobs.shape.value // → 'star'`, show: [{ name: 'Maya Chen' }, { name: 'Maya Chen', traits: { shape: 'star' } }, { name: 'Maya Chen', traits: { shape: 'heart' } }, { name: 'Maya Chen', traits: { shape: 'puff', mood: 'laughing' } }] },
    { name: 'addPersonaStyles', sig: '(...styles: PersonaStyle[]) => void', text: 'Registers styles by name, so `variant` can be a word anywhere in the app: handy when the style comes from your database. Call it once, where your app starts, on the server too if you render there. Without it, import a style and pass it as the `variant`. A name that isn’t registered is drawn in clay, with a warning.', code: `import { addPersonaStyles, buildPersona } from '${at('persona')}'
import { halo, orb, pals, tiles } from '${at('persona-styles')}'

addPersonaStyles(pals, orb, halo, tiles)

// From here on: <Persona name="Maya Chen" variant="pals" />
buildPersona({ name: 'Maya Chen', variant: 'pals' }).knobs.glasses.value // → 'round'`, show: [{ name: 'Maya Chen', variant: 'pals' }, { name: 'Maya Chen', variant: 'orb' }, { name: 'Maya Chen', variant: 'halo' }, { name: 'Maya Chen', variant: 'tiles' }] },
    { name: 'personaSvg', sig: '(look: PersonaLook) => string', text: 'The still picture as SVG text. It needs no browser, so it works in an API route or a build script.', code: `import { personaSvg } from '${at('persona')}'

const svg = personaSvg({ name: 'Maya Chen', status: 'happy' })
svg.startsWith('<svg') // → true

// As an image address of your own, say /avatar?name=Maya
export const GET = (request) => new Response(
  personaSvg({ name: new URL(request.url).searchParams.get('name') ?? '' }),
  { headers: { 'content-type': 'image/svg+xml' } },
)` },
    { name: 'personaUri', sig: '(svg: string) => string', text: 'Turns that SVG into an address for an `<img>` or a CSS `background-image`. Use it when a page shows several, rather than putting the SVG text in the page.', code: `import { personaSvg, personaUri } from '${at('persona')}'

const src = personaUri(personaSvg({ name: 'Maya Chen' }))
src.startsWith('data:image/svg+xml,') // → true` },
    { name: 'PERSONA_FRAMES, PERSONA_PALETTES', sig: 'Record<string, …>', text: 'The nine frames as SVG paths in a 100 by 100 box, and the 16 palettes, each as five hex colours: ground, main, second, dark, accent. For a picker of your own.', code: `import { PERSONA_FRAMES, PERSONA_PALETTES } from '${at('persona')}'

Object.keys(PERSONA_FRAMES).length // → 9
PERSONA_PALETTES.lagoon[1] // → '#14A3A0'` },
    { name: 'CLAY_MOODS, CLAY_MOVES', sig: 'readonly string[]', text: 'The moods clay can wear, for `traits.mood`, and the moves it can make, for `move`. For a picker, or to choose one at random.', code: `import { personaSvg } from '${at('persona')}'
import { CLAY_MOODS, CLAY_MOVES } from '${at('persona-styles')}'

CLAY_MOODS.length // → 16
CLAY_MOVES.includes('twirl') // → true
personaSvg({ name: 'Maya Chen', traits: { mood: CLAY_MOODS[4] } }).startsWith('<svg') // → true` },
    { name: 'PERSONA_WORDS', sig: 'Record<PersonaStatus, string>', text: 'What a screen reader hears after the name for each `status`. Use it when you draw an avatar yourself and write its `alt`.', code: `import { PERSONA_WORDS } from '${at('persona')}'

PERSONA_WORDS.asleep // → 'away'
PERSONA_WORDS.idle // → ''` },
  ],
  toaster: [
    { name: 'toast', sig: '(input: ToastInput | string) => string', text: 'Shows a toast from anywhere, no hook or context needed, and gives back its id. `ToastInput` is `{ title, description?, type?, duration? }`; `duration` is in milliseconds (4000, or `Infinity` to stay).', code: `import { toast, toasts } from '${at('toaster')}'

const id = toast({ title: 'Saving…', duration: Infinity })
typeof id // → 'string'
toasts.dismiss(id)` },
    { name: 'createToastStore', sig: '() => ToastStore', text: 'A second, separate stack, such as one inside a panel. Pass it to a Toaster as its `store`.', code: `import { createToastStore } from '${at('toaster')}'

const uploads = createToastStore()
typeof uploads.toast('2 files added') // → 'string'` },
  ],
  'masked-input': [
    { name: 'applyMask', sig: '(text: string, mask: string) => { value, raw, complete }', text: 'The same shaping, without the field: for values from a file or your database, or a check on the server. `#` is a digit, `A` a letter, `*` either.', code: `import { applyMask } from '${at('masked-input')}'

applyMask('4242424242424242', '#### #### #### ####').value // → '4242 4242 4242 4242'
applyMask('12', '##/##').complete // → false` },
  ],
  'filter-builder': [
    { name: 'matchFilter', sig: '(row: object, group: FilterGroup, fields?: FilterField[]) => boolean', text: 'Whether a row passes the filter that `valueChange` gave you. A rule still waiting for its value lets every row through.', code: `import { matchFilter, type FilterField, type FilterGroup } from '${at('filter-builder')}'

const filter: FilterGroup = { id: 'g', join: 'and', rules: [
  { id: 'a', field: 'city', op: 'is', value: 'Lisbon' },
  { id: 'b', field: 'guests', op: 'more', value: '2' },
] }
const fields: FilterField[] = [
  { id: 'city', label: 'City', type: 'text' },
  { id: 'guests', label: 'Guests', type: 'number' },
]
const stays = [{ city: 'Lisbon', guests: 4 }, { city: 'Lisbon', guests: 1 }, { city: 'Porto', guests: 6 }]
stays.filter((row) => matchFilter(row, filter, fields)).length // → 1` },
  ],
  'schedule-editor': [
    { name: 'readSchedule', sig: '(rule: string) => Plan | null', text: 'A cron rule as plain choices, or `null` when the editor can’t show it. Check a saved rule with it before you open one.', code: `import { readSchedule } from '${at('schedule-editor')}'

readSchedule('30 9 * * 1-5')?.every // → 'week'
readSchedule('*/5 * * * *') // → null` },
    { name: 'writeSchedule', sig: '(plan: Plan) => string', text: 'The other way round: the cron rule of a plan.', code: `import { writeSchedule } from '${at('schedule-editor')}'

writeSchedule({ every: 'week', minute: 30, hour: 9, days: [1, 2, 3, 4, 5], date: 1 }) // → '30 9 * * 1-5'` },
  ],
  'wheel-picker': [
    { name: 'timeColumns', sig: '({ step?, hour12? }) => WheelColumn[]', text: 'Ready-made columns for a time of day: hours, minutes in steps of 5, and AM/PM on a 12-hour clock.', code: `import { timeColumns } from '${at('wheel-picker')}'

timeColumns({ step: 15 }).map((c) => c.id) // → ['hour', 'minute', 'period']
timeColumns({ hour12: false })[0].options.length // → 24` },
  ],
  barcode: [
    { name: 'encodeBarcode', sig: '(value: string, format?: BarcodeFormat) => { bits, text } | null', text: 'The bars as a string of 1 (bar) and 0 (space), for a label printer or a check before you save. `null` when the value doesn’t fit the format. The last digit of an EAN or UPC is worked out for you.', code: `import { encodeBarcode } from '${at('barcode')}'

encodeBarcode('400638133393', 'ean13')?.text // → '4 006381 333931'
encodeBarcode('hello', 'ean13') // → null` },
  ],
  'data-grid': [
    { name: 'toTsv, fromTsv', sig: '(cells: string[][]) => string, (text: string) => string[][]', text: 'What the grid uses to copy and paste with Excel and Google Sheets: tabs between cells, lines between rows, quotes round the awkward ones.', code: `import { fromTsv, toTsv } from '${at('data-grid')}'

toTsv([['Ines', '12'], ['Tom', '9']]) // → 'Ines\\t12\\nTom\\t9'
fromTsv('Ines\\t12\\nTom\\t9')[1][0] // → 'Tom'` },
  ],
  'gantt-chart': [
    { name: 'pushAfter', sig: '(tasks: GanttTask[], id: string) => { tasks, moved }', text: 'Moves everything that waits for a task just far enough to start after it ends. Run it when a date changes outside the chart, or on your server.', code: `import { pushAfter } from '${at('gantt-chart')}'

const plan = [
  { id: 'design', label: 'Design', start: '2027-03-01', end: '2027-03-10' },
  { id: 'build', label: 'Build', start: '2027-03-05', end: '2027-03-12', after: ['design'] },
]
const { tasks, moved } = pushAfter(plan, 'design')
moved // → ['build']
tasks[1].start // → '2027-03-11'` },
  ],
  'waveform-trimmer': [
    { name: 'trimSamples', sig: '(channel: Float32Array, rate: number, start: number, end: number, cut?: boolean) => Float32Array', text: 'Cuts one channel of audio, times in seconds. It keeps the piece, or with `cut` everything else, joined smoothly.', code: `import { trimSamples } from '${at('waveform-trimmer')}'

const channel = new Float32Array(48000 * 10) // ten seconds
trimSamples(channel, 48000, 2, 5).length / 48000 // → 3` },
    { name: 'toWav', sig: '(channels: Float32Array[], rate: number) => Blob', text: 'Samples as a 16-bit WAV file, ready to download or upload.', code: `import { toWav } from '${at('waveform-trimmer')}'

toWav([new Float32Array(48000)], 48000).type // → 'audio/wav'` },
  ],
  'blossom-picker': [
    { name: 'BLOSSOM_HUES, BLOSSOM_PASTELS', sig: 'number[]', text: 'The hues of the outer ring and of the inner one, in OKLCH degrees.', code: `import { BLOSSOM_HUES, BLOSSOM_PASTELS } from '${at('blossom-picker')}'

BLOSSOM_HUES.length // → 12
BLOSSOM_PASTELS.length // → 6` },
    { name: 'oklchToHex', sig: '(l: number, c: number, h: number) => string', text: 'An OKLCH colour as hex, clipped to what a screen can show.', code: `import { oklchToHex } from '${at('blossom-picker')}'

oklchToHex(0.62, 0.19, 150) // → '#00a440'` },
  ],
  'box-plot-chart': [
    { name: 'boxSummary', sig: '(group: BoxGroup) => { min, q1, median, q3, max, outliers, n }', text: 'The numbers behind a box, for a table beside the chart. `min` and `max` leave out the outliers.', code: `import { boxSummary } from '${at('box-plot-chart')}'

const stats = boxSummary({ label: 'Tuesday', values: [12, 14, 15, 16, 18, 19, 21, 48] })
stats.median // → 17
stats.outliers // → [48]` },
  ],
  'sankey-chart': [
    { name: 'layoutSankey', sig: '(stops: SankeyStop[], flows: SankeyFlow[]) => { at, links, last }', text: 'Where every stop goes: its column, how much passes through it, its place and height, in `at`. For a drawing of your own.', code: `import { layoutSankey } from '${at('sankey-chart')}'

const stops = [{ id: 'visit', label: 'Visits' }, { id: 'trial', label: 'Trials' }]
const { at } = layoutSankey(stops, [{ from: 'visit', to: 'trial', value: 40 }])
at.get('trial')?.col // → 1
at.get('trial')?.value // → 40` },
  ],
  'treemap-chart': [
    { name: 'squarify', sig: '(values: number[], box: { x, y, w, h }) => Box[]', text: 'Fills a box with one rectangle per value, sized by it and kept as square as it can.', code: `import { squarify } from '${at('treemap-chart')}'

const boxes = squarify([60, 40], { x: 0, y: 0, w: 100, h: 100 })
Math.round(boxes[0].w * boxes[0].h) // → 6000` },
  ],
  'number-scrubber': [
    { name: 'readNumber', sig: '(input: string, was?: number) => number', text: 'What a typed number or a small sum comes to: `+ - * /`, brackets, a comma for a point, a unit at the end, and `%` of what the number was. `NaN` when it isn’t one. It reads the text itself and never runs it as code.', code: `import { readNumber } from '${at('number-scrubber')}'

readNumber('(48 + 12) / 4') // → 15
readNumber('1,5') // → 1.5
readNumber('12px') // → 12
readNumber('50%', 80) // → 40
readNumber('soon') // → NaN` },
  ],
  'clip-timeline': [
    { name: 'placeClip', sig: '(clips: TimelineClip[], clip: TimelineClip, start: number) => number', text: 'Where a clip can start on its track, as near the time you ask for as there is room. The others don’t move.', code: `import { placeClip } from '${at('clip-timeline')}'

const intro = { id: 'a', track: 'film', label: 'Intro', start: 0, length: 4 }
const ending = { id: 'b', track: 'film', label: 'Ending', start: 6, length: 3 }
const title = { id: 'c', track: 'film', label: 'Title', start: 20, length: 2 }

placeClip([intro, ending, title], title, 5) // → 4
placeClip([intro, ending, title], title, 8) // → 9` },
  ],
  'curve-editor': [
    { name: 'springToCss', sig: '(bounce: number) => string', text: 'A spring as a CSS `linear()` easing, `bounce` from 0 to 0.85. Use it as a timing function, with how long you like.', code: `import { springToCss } from '${at('curve-editor')}'

const easing = springToCss(0.35)
easing.startsWith('linear(0,') // → true

// element.style.transition = \`translate 720ms \${easing}\`` },
    { name: 'bezierAt, springAt', sig: '(curve: Bezier | bounce: number, x: number) => number', text: 'Where a curve is at a time from 0 to 1, to draw it or to run an animation of your own.', code: `import { bezierAt, springAt } from '${at('curve-editor')}'

Math.round(bezierAt([0.65, 0, 0.35, 1], 0.5) * 100) // → 50
springAt(0.35, 1) // → 1
springAt(0.35, 0.35) > 1 // → true` },
  ],
  'gradient-editor': [
    { name: 'gradientToCss', sig: '(value: GradientValue) => string', text: 'The CSS of a saved gradient, for the page that shows it.', code: `import { gradientToCss } from '${at('gradient-editor')}'

gradientToCss({ kind: 'linear', angle: 90, stops: [{ id: 'a', color: '#2b3a75', at: 0 }, { id: 'b', color: '#ffc27a', at: 100 }] })
// → 'linear-gradient(90deg, #2b3a75 0%, #ffc27a 100%)'` },
    { name: 'colorAt', sig: '(stops: { color: string; at: number }[], at: number) => string', text: 'The colour a set of stops has at a place from 0 to 100.', code: `import { colorAt } from '${at('gradient-editor')}'

colorAt([{ color: '#000', at: 0 }, { color: '#fff', at: 100 }], 50) // → '#808080'` },
  ],
  flipbook: [
    { name: 'foldPage', sig: '(w: number, h: number, bottom: boolean, to: Point) => { corner, crease, normal, stays, folds }', text: 'The fold itself: a page with its spine at x = 0 and one corner pulled to `to`. It gives where the corner can really go, since paper doesn’t stretch, a point on the crease and which way it faces, and the two parts of the page as polygons.', code: `import { foldPage } from '${at('flipbook')}'

// The bottom corner of a 300 by 400 page, pulled 100 to the left.
const { corner, crease, stays } = foldPage(300, 400, true, { x: 200, y: 400 })
corner.x // → 200
crease.x // → 250
stays.length // → 4` },
  ],
  'scroll-film': [
    { name: 'loadOrder', sig: '(count: number) => number[]', text: 'The order to load frames in: both ends, then halves, quarters and so on, so what is missing is always spread evenly.', code: `import { loadOrder } from '${at('scroll-film')}'

loadOrder(9) // → [0, 8, 4, 2, 6, 1, 3, 5, 7]` },
  ],
  'photo-sphere': [
    { name: 'sphereSpots', sig: '(across?: number) => { lon: number; lat: number }[]', text: 'Places round a globe in five even rows, with `across` of them on the middle one, in degrees.', code: `import { sphereSpots } from '${at('photo-sphere')}'

sphereSpots(12).filter((p) => p.lat === 0).length // → 12` },
  ],
  masonry: [
    { name: 'masonry', dom: true, sig: '(root: HTMLElement, options?: MasonryOptions) => { ready, columns, layout, update, destroy }', text: 'The same layout for markup of your own: every child of `root` becomes a tile. Options are `columnWidth`, `maxColumns`, `gap`, `pack`, `tiles` (a selector, when not every child is one) and `span` (a function giving how many columns a tile takes). It follows children that come, go or change size. `ready` resolves when the first layout has settled.', code: `import { masonry } from '${at('masonry')}'

const wall = masonry(document.querySelector<HTMLElement>('#cards')!, {
  columnWidth: 280,
  gap: 20,
  span: (tile) => (tile.dataset.featured ? 2 : 1),
})
wall.update({ gap: 12 })
wall.destroy()` },
    { name: 'packMasonry', sig: '(tiles: { height: number; span?: number }[], columns: number, options?: { gap?, pack?, keep? }) => { column, top, height }', text: 'Only the sum: which column each tile goes in, how far down, and how tall the whole is. It needs no browser, so you can lay out a canvas, a PDF or an image with it.', code: `import { packMasonry } from '${at('masonry')}'

const tiles = [{ height: 100 }, { height: 100 }, { height: 100 }, { height: 300 }]
const { column, top, height } = packMasonry(tiles, 2, { gap: 10 })
column // → [0, 1, 0, 1]
top // → [0, 0, 110, 110]
height // → 410

// Levelled, the tall one gets a column to itself.
packMasonry(tiles, 2, { gap: 10, pack: 'level' }).height // → 320` },
  ],
  'grid-layout': [
    { name: 'compact', sig: '(cells: Cell[], moving?: string) => Cell[]', text: 'Floats every tile up as far as it goes, and pushes down what the moving tile lands on. Use it on a layout you saved or built yourself.', code: `import { compact } from '${at('grid-layout')}'

compact([{ id: 'a', x: 0, y: 3, w: 2, h: 1 }])[0].y // → 0` },
  ],
  'emoji-picker': [
    { name: 'EMOJI', sig: 'EmojiCategory[]', text: 'The emoji that come with the picker, by category: `{ id, label, icon, items: { e, n }[] }`. Filter it, or add your own category to it.', code: `import { EMOJI } from '${at('emoji-picker')}'

const food = EMOJI.filter((c) => c.id === 'food')
food[0].items[0] // → { e: '🍏', n: 'green apple' }` },
  ],
  loader: [
    { name: 'LOADERS', sig: 'Record<string, …>', text: 'Every style by name, for a picker of your own.', code: `import { LOADERS } from '${at('loader')}'

'bounce-dots' in LOADERS // → true` },
  ],
  'quote-calculator': [
    { name: 'quoteOf', sig: '(fields: QuoteField[], values?: object, base?: number, baseLabel?: string) => { total, values, lines }', text: 'The sums alone, for your server: never trust a total that came from a browser.', code: `import { quoteOf, type QuoteField } from '@uispace/core/blocks/quote-calculator'

const fields: QuoteField[] = [
  { id: 'pages', label: 'Pages', kind: 'range', min: 1, max: 20, price: 120 },
  { id: 'rush', label: 'Rush', kind: 'extra', price: 300 },
]
quoteOf(fields, { pages: 5, rush: true }, 400).total // → 1300` },
  ],
  'seat-picker': [
    { name: 'layoutSeats', sig: '(rows: SeatRow[], kinds: SeatKind[], taken?: string[], curve?: number) => { seats, cell, height }', text: 'Every seat with its id, its place and its kind, from the same few lines of text the picker takes.', code: `import { layoutSeats } from '@uispace/core/blocks/seat-picker'

const rows = [{ label: 'A', seats: 'ss_ss' }, { label: 'B', seats: 'ss_ss' }]
const kinds = [{ id: 's', label: 'Standard', price: 40 }]
layoutSeats(rows, kinds).seats.length // → 8` },
    { name: 'bestSeats', sig: '(seats, count: number) => string[]', text: 'The ids of `count` free seats side by side, as near the middle as there are. Empty when no row has room.', code: `import { bestSeats, layoutSeats } from '@uispace/core/blocks/seat-picker'

const rows = [{ label: 'A', seats: 'ss_ss' }, { label: 'B', seats: 'ss_ss' }]
const { seats } = layoutSeats(rows, [{ id: 's', label: 'Standard', price: 40 }])
bestSeats(seats, 2).length // → 2
bestSeats(seats, 5) // → []` },
  ],
  'flow-canvas': [
    { name: 'edgePath', sig: "(type: 'bezier' | 'straight' | 'step' | 'smoothstep' | undefined, from: { x, y }, side, to: { x, y }, side) => { path, mid }", text: 'The line between two points, as the canvas draws it, and its middle, for a label. A `side` is where the line leaves or arrives: `left`, `right`, `top` or `bottom`.', code: `import { edgePath } from '@uispace/core/flow-canvas'

const edge = edgePath('straight', { x: 0, y: 0 }, 'right', { x: 100, y: 40 }, 'left')
edge.path // → 'M0,0 L100,40'
edge.mid // → { x: 50, y: 20 }` },
  ],
  'sketch-canvas': [
    { name: 'strokePath', sig: '(points: [x, y][]) => string', text: 'A pen’s points as one smooth SVG path. Use it to show a saved drawing without the canvas.', code: `import { strokePath } from '@uispace/core/sketch-canvas'

strokePath([[0, 0], [10, 20], [30, 20]]) // → 'M0.0,0.0 Q10.0,20.0 20.0,20.0 L30.0,20.0'` },
  ],
  'hero-product': [
    { name: 'appView', sig: '(screen: AppScreen) => AppView', text: 'Your product screen as the markup draws it: an id for every item, the current link marked, and initials for each row. It also feeds the screens in Features showcase and Auth split.', code: `import { appView } from '@uispace/core/blocks/app-screen'

const screen = appView({ name: 'Ledger', nav: ['Invoices', 'Clients'], heading: 'Invoices', columns: ['Client'], rows: [{ id: '1', cells: ['Maya Chen'] }] })
screen.nav[0].active // → true
screen.rows[0].avatar // → 'MC'` },
  ],
  'logos-marquee': [
    { name: 'logoViews', sig: '(logos: (string | { name, src? })[]) => { name, src, mark }[]', text: 'A list of names or pictures, each with a drawn mark for when it has no picture. The same name gives the same mark unless a name before it in the list has taken it.', code: `import { logoViews } from '@uispace/core/blocks/logo-mark'

const [north, atlas] = logoViews(['Northwind', { name: 'Atlas', src: '/atlas.svg' }])
north.mark.startsWith('M') // → true
atlas.src // → '/atlas.svg'` },
  ],
  'photo-editor': [
    { name: 'renderPhoto', dom: true, sig: '(photo, edits: PhotoEdits, options?: { maxSize? }) => HTMLCanvasElement', text: 'Draws a photo with its edits at full size, or no larger than `maxSize`. Use it to apply saved edits to the original, or the same filter to a batch. Runs in the browser.', code: `import { noEdits, renderPhoto } from '@uispace/core/photo-editor'

const photo = document.querySelector('img')!
const canvas = renderPhoto(photo, { ...noEdits(), filter: 'mono' }, { maxSize: 1600 })
canvas.toBlob((blob) => console.log(blob?.size), 'image/webp', 0.85)` },
    { name: 'noEdits', sig: '() => PhotoEdits', text: 'A photo as it was taken: the edits to start from when you write your own.', code: `import { noEdits } from '@uispace/core/photo-editor'

noEdits().filter // → 'none'` },
  ],
  'media-upload': [
    { name: 'postFile', dom: true, sig: '(url, options?: { field?, method?, headers?, fields?, credentials? }) => SendFile', text: 'Posts each file as a form would, with real progress. The server’s own message is shown when it refuses; a lost connection or a busy server is tried again.', code: `import { postFile } from '@uispace/core/media-upload'

const send = postFile('/api/files', { headers: () => ({ Authorization: 'Bearer …' }), fields: { album: '12' } })` },
    { name: 'putFile', dom: true, sig: '(address: (file) => string | Promise<string>, options?: { headers? }) => SendFile', text: 'Puts each file straight at an address you hand out, such as a signed one for S3, R2 or Google Cloud Storage. Gives back the address without its signature.', code: `import { putFile } from '@uispace/core/media-upload'

const send = putFile(async (file) => (await fetch('/api/sign?name=' + encodeURIComponent(file.name))).text())` },
    { name: 'tusFile', dom: true, sig: '(endpoint, options?: { chunkMb?, headers?, metadata?, remember? }) => SendFile', text: 'Sends a file in pieces to a server that speaks tus 1.0. A pause, a dropped connection or a closed tab carries on from the last piece that arrived. Gives back the upload’s address.', code: `import { tusFile } from '@uispace/core/media-upload'

const send = tusFile('https://files.example.com/uploads/', { chunkMb: 8, metadata: { album: '12' } })` },
    { name: 'UploadError', sig: 'new UploadError(message, again?, status?)', text: 'Throw it from your own `send`. `again` of false means trying once more won’t help, so it fails at once.', code: `import { UploadError } from '@uispace/core/media-upload'

new UploadError('Your storage is full', false).again // → false` },
    { name: 'cutFilm', dom: true, sig: '(film: Blob, start, end, options?: { progress?, signal? }) => Promise<Blob>', text: 'Cuts a film to the part between two moments, in seconds, in the browser. It plays that part once and records it.', code: `import { cutFilm } from '@uispace/core/media-upload'

const film = await (await fetch('/demo/surf.mp4')).blob()
const short = await cutFilm(film, 1, 3.5)` },
    { name: 'measureMedia', dom: true, sig: '(file: Blob) => Promise<{ width?, height?, seconds? }>', text: 'The size of a photo or a film in pixels, and how long a film or a sound is.', code: `import { measureMedia } from '@uispace/core/media-upload'

const photo = await (await fetch('/demo/fuji.jpg')).blob()
const { width, height } = await measureMedia(photo)` },
    { name: 'soundShape', dom: true, sig: '(sound: Blob, bars = 64) => Promise<number[]>', text: 'How loud a sound is over time, from 0 to 1, for drawing it.', code: `import { soundShape } from '@uispace/core/media-upload'

const bells = await (await fetch('/demo/bells.mp3')).blob()
const bars = await soundShape(bells, 48)` },
    { name: 'accepts', sig: '(accept: string | undefined, file: { name, type }) => boolean', text: 'Whether a file fits an `accept` list. The browser’s own check only covers the file dialog, not files that are dropped or pasted.', code: `import { accepts } from '@uispace/core/media-upload'

accepts('image/*,.pdf', { name: 'plan.PDF', type: '' }) // → true
accepts('image/*', { name: 'clip.mp4', type: 'video/mp4' }) // → false` },
    { name: 'fileSize', sig: '(bytes: number) => string', text: 'Bytes as people write them.', code: `import { fileSize } from '@uispace/core/media-upload'

fileSize(2_410_000) // → '2.4 MB'` },
  ],
  'flip-counter': [
    { name: 'splitTime', sig: '(ms: number) => { days, hours, minutes, seconds }', text: 'What is left of a stretch of time, as the countdown shows it. For your own words beside it.', code: `import { splitTime } from '@uispace/core/flip-counter'

splitTime(90_061_000).days // → 1
splitTime(90_061_000).hours // → 1` },
    { name: 'flipsFor', sig: '(from: number, to: number, place: number) => number', text: 'How many cards a digit turns between two numbers. Place 0 is the last digit; long ways are cut to a couple of rounds.', code: `import { flipsFor } from '@uispace/core/flip-counter'

flipsFor(98, 103, 0) // → 5
flipsFor(98, 103, 1) // → 1` },
  ],
  sidebar: [
    { name: 'sidebarIcon', sig: '(icon?: string) => { path, src, text }', text: 'How the sidebar reads an icon: the path of a 24 × 24 line icon, a picture’s address, or text such as an emoji. For drawing the same icons elsewhere, a page’s heading say.', code: `import { sidebarIcon } from '@uispace/core/sidebar'

sidebarIcon('M4 7h16').path // → 'M4 7h16'
sidebarIcon('/faces/ada.jpg').src // → '/faces/ada.jpg'
sidebarIcon('📬').text // → '📬'` },
  ],
}
export default F
