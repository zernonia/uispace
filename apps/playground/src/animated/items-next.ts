// Demo data for the 0.4 components.
import { aura, bloom, bubble, clay, halo, maze, orb, orbit, pals, pixels, silk, tiles, waves } from '@uispace/core/persona-styles'
import type { PersonaPerson } from '@uispace/core/persona-group'
import { timeColumns } from '@uispace/core/wheel-picker'
import type { FilterField, FilterGroup } from '@uispace/core/filter-builder'
import type { MentionTrigger } from '@uispace/core/mention-input'
import type { AgentQueued, AgentStep } from '@uispace/core/agent-run'
import type { Citation } from '@uispace/core/inline-citation'
import type { IslandActivity } from '@uispace/core/dynamic-island'
import type { OrbitItem } from '@uispace/core/orbit'
import type { MasonryItem } from '@uispace/core/masonry'
import type { PilePhoto } from '@uispace/core/photo-pile'
import type { BeamStop } from '@uispace/core/scroll-beam'
import type { ScrollStackItem } from '@uispace/core/scroll-stack'
import type { Story } from '@uispace/core/stories'
import { FACES, P, face, photo, who } from './photos'

export const wakeColumns = timeColumns({ step: 5 })
export const wakeColumns24 = timeColumns({ step: 1, hour12: false })
export const tripColumns = [
  { id: 'day', label: 'Day', options: ['Today', 'Tomorrow', 'Friday', 'Saturday', 'Sunday', 'Monday'].map((label) => ({ value: label.toLowerCase(), label })) },
  { id: 'slot', label: 'Part of the day', options: ['Breakfast', 'Late morning', 'Lunch', 'Afternoon', 'Dinner', 'Late'].map((label) => ({ value: label.toLowerCase(), label })) },
]
export const mentionTriggers: MentionTrigger[] = [
  { char: '@', label: 'People', items: [
    { id: 'maya', label: 'Maya Lindqvist', hint: 'Design', image: who('Maya Lindqvist', 56) },
    { id: 'tom', label: 'Tom Okafor', hint: 'Engineering', image: who('Tom Okafor', 56) },
    { id: 'ines', label: 'Ines Carvalho', hint: 'Support', image: who('Ines Carvalho', 56) },
    { id: 'kenji', label: 'Kenji Mori', hint: 'Engineering', image: who('Kenji Mori', 56) },
    { id: 'sofia', label: 'Sofia Reyes', hint: 'Marketing', image: who('Sofia Reyes', 56) },
    { id: 'lars', label: 'Lars Holm', hint: 'Finance', image: who('Lars Holm', 56) },
  ] },
  { char: '/', label: 'Actions', items: [
    { id: 'due', label: 'due Friday', hint: 'Set a due date', icon: '📅' },
    { id: 'assign', label: 'assign me', hint: 'Take this task', icon: '🙋' },
    { id: 'close', label: 'close', hint: 'Mark it as done', icon: '✅' },
    { id: 'remind', label: 'remind tomorrow', hint: 'Get a nudge at 9:00', icon: '⏰' },
  ] },
]
export const mentionDraft = 'The new checkout is ready for a look @[Maya Lindqvist](maya). Can you test it on a phone before we ship? '
export const filterFields: FilterField[] = [
  { id: 'status', label: 'Status', type: 'choice', options: [{ value: 'active', label: 'Active' }, { value: 'trial', label: 'Trial' }, { value: 'cancelled', label: 'Cancelled' }] },
  { id: 'plan', label: 'Plan', type: 'choice', options: [{ value: 'free', label: 'Free' }, { value: 'team', label: 'Team' }, { value: 'scale', label: 'Scale' }] },
  { id: 'spend', label: 'Spend', type: 'number' },
  { id: 'country', label: 'Country', type: 'text' },
  { id: 'joined', label: 'Joined', type: 'date' },
  { id: 'news', label: 'Newsletter', type: 'yesno' },
]
export const filterFlat: FilterGroup = { id: 'root', join: 'or', rules: [
  { id: 'r1', field: 'plan', op: 'is', value: 'team' },
  { id: 'r2', field: 'joined', op: 'after', value: '2027-01-01' },
] }
export const filterStart: FilterGroup = { id: 'root', join: 'and', rules: [
  { id: 'r1', field: 'status', op: 'is', value: 'active' },
  { id: 'r2', field: 'spend', op: 'more', value: '250' },
  { id: 'g1', join: 'or', rules: [
    { id: 'r3', field: 'country', op: 'is', value: 'Malaysia' },
    { id: 'r4', field: 'news', op: 'yes', value: '' },
  ] },
] }

// ---------------------------------------------------------------- AI
export const toolInput = { to: 'accounts@northwind.co', invoice: 'INV-2041', amount: '€1,240.00', due: '14 April' }
export const toolOutput = 'Sent to accounts@northwind.co\nINV-2041 is now “sent”\nReminder set for 14 April'
export const searchInput = { query: 'flights KUL to LIS, one stop', depart: '2 May', passengers: 2 }
const plan = (at: number): AgentStep[] => {
  const st = (n: number): AgentStep['status'] => (n < at ? 'done' : n === at ? 'running' : 'waiting')
  const done = (n: number, time: string) => (n < at ? time : undefined)
  return [
    { id: 'read', title: 'Read the current page', status: st(0), detail: 'pricing.vue and 3 components', time: done(0, '4s') },
    { id: 'team', title: 'Compare five competitors', status: at < 1 ? 'waiting' : at < 3 ? 'running' : 'done', time: done(2, '1m 12s'), steps: [
      { id: 'team-a', title: 'Researcher', status: st(1), detail: at > 1 ? 'Found prices for all five' : 'Reading price pages', time: done(1, '48s') },
      { id: 'team-b', title: 'Analyst', status: st(2), detail: 'Lining the plans up', time: done(2, '24s') },
    ] },
    { id: 'write', title: 'Write the new page', status: st(3), detail: 'Three plans and a comparison table', time: done(3, '38s') },
    { id: 'test', title: 'Check it on a phone', status: st(4), detail: at === 4 ? 'iPhone 17, 390px wide' : undefined, time: done(4, '9s') },
  ]
}
export const agentFrames: AgentStep[][] = [0, 1, 2, 3, 4, 5].map(plan)
export const agentFailed: AgentStep[] = [
  { id: 'pull', title: 'Pull the latest data', status: 'done', time: '6s' },
  { id: 'clean', title: 'Clean up 4,200 rows', status: 'done', detail: '31 duplicates removed', time: '14s' },
  { id: 'load', title: 'Load them into the warehouse', status: 'failed', detail: 'No permission to write to “sales”', time: '2s' },
  { id: 'mail', title: 'Email the summary', status: 'skipped' },
]
export const agentQueue: AgentQueued[] = [{ id: 'q1', text: 'Then add a yearly toggle' }]
export const streamAnswers = [
  'For a drawer, start with a spring that is **quick and barely bounces**:\n\n- `response: 0.35` so it keeps up with a finger\n- `damping: 0.9` so it settles without a wobble\n\nPass it the *speed of the release*, and a flick feels like a throw:\n\n```ts\nspring(y, open, velocity, move)\n```\n\nKeep the bouncy ones for small things: a badge, a like, a toast.',
  'Think about **weight**. A drawer is a big sheet, so it should land, not bounce.\n\n1. Follow the finger one to one while it is held\n2. On release, project where the throw would end\n3. Spring to the nearest stop with `damping: 0.9`\n\nIf it still feels slow, lower the response before you touch the damping.',
]
export const citedText = 'Cats purr by twitching the muscles of the larynx, up to 30 times a second, on the way in and the way out. [1] It isn’t only a sign of comfort: they also purr when they are hurt or giving birth. [2] One idea is that the low hum helps bones and tendons heal, [3] though nobody has shown it in cats yet.'
export const citedSources: Citation[] = [
  { title: 'How a purr is made', url: 'https://example.com/purr', site: 'Journal of Small Mammals', date: '2023', quote: 'the vocal folds open and close 20 to 30 times each second, breathing in and out' },
  { title: 'Purring in clinics: a survey of 1,100 cats', url: 'https://example.com/clinic', site: 'Feline Care Review', date: '2024', quote: 'about one in five purred during painful procedures' },
  { title: 'Vibration and bone density', url: 'https://example.com/bone', site: 'Bone and Motion', date: '2019', quote: 'frequencies between 25 and 50 Hz were linked to faster repair in lab animals' },
]

// ---------------------------------------------------------------- Motion
const tall = (id: string) => photo(id, 640, 1138)
export const tripStories: Story[] = [
  { id: 'coast', image: tall(P.vik), alt: 'A black beach under cliffs', title: 'Day 1, the south coast', text: 'Black sand, and wind that leans on you.' },
  { id: 'ice', image: tall(P.glacier), alt: 'A glacier running down to the water', title: 'Under the glacier', text: 'It creaks. Nobody warned us that it creaks.' },
  { id: 'peaks', image: tall(P.stokksnes), alt: 'Sharp peaks over a flat shore', title: 'Stokksnes at six', text: 'Four of us, one thermos.' },
  { id: 'sky', image: tall(P.aurora), alt: 'Green northern lights', title: 'And then this', text: 'We had already gone to bed.' },
]
export const storyAuthor = 'Maya Lindqvist'
export const storyFace = who('Maya Lindqvist', 64)
export const islandCall: IslandActivity = { id: 'call', kind: 'call', title: 'Ines Carvalho', text: 'Incoming call', image: who('Ines Carvalho', 112), value: 'Ringing', actions: [{ id: 'decline', label: 'Decline', tone: 'danger' }, { id: 'answer', label: 'Answer', tone: 'ok' }] }
export const islandTimer: IslandActivity = { id: 'timer', kind: 'timer', title: 'Sourdough', text: 'Out of the oven at 18:40', value: '12:04', progress: 0.62, actions: [{ id: 'pause', label: 'Pause' }, { id: 'more', label: 'Add 5 min' }] }
export const islandSong: IslandActivity = { id: 'song', kind: 'music', title: 'Low Tide', text: 'Harbour Lights', image: photo(P.shore, 112, 112), progress: 0.38, actions: [{ id: 'back', label: 'Back' }, { id: 'pause', label: 'Pause' }, { id: 'next', label: 'Next' }] }
export const orbitTeam: OrbitItem[] = [['Maya Lindqvist', 'Design'], ['Tom Okafor', 'Engineering'], ['Ines Carvalho', 'Support'], ['Kenji Mori', 'Engineering'], ['Sofia Reyes', 'Marketing'], ['Lars Holm', 'Finance'], ['Ava Lim', 'Research'], ['Kofi Mensah', 'Sales'], ['Priya Nair', 'Data']].map(([label, text], i) => ({ id: `m${i}`, label, text, image: face(FACES[i % FACES.length], 112), ring: i < 3 ? 1 : 2 }))
export const orbitTools: OrbitItem[] = [['Calendar', '📅'], ['Mail', '✉️'], ['Notes', '📝'], ['Maps', '🗺️'], ['Music', '🎧'], ['Photos', '📷']].map(([label, icon], i) => ({ id: `t${i}`, label, icon, ring: 1 }))
export const stackCards: ScrollStackItem[] = [
  { id: 'dawn', eyebrow: '05:40', title: 'Beat the crowd to the gates', text: 'Fushimi Inari never closes. Before six you have the path to yourself.', image: photo(P.kyoto, 720, 480), color: 'oklch(0.93 0.05 45)' },
  { id: 'moss', eyebrow: '09:00', title: 'Sit still in the moss garden', text: 'You copy a sutra first, then walk. Book it a month ahead.', image: photo(P.moss, 720, 480), color: 'oklch(0.93 0.05 135)' },
  { id: 'lunch', eyebrow: '12:30', title: 'Eat where the taxis are parked', text: 'Cold soba, a paper cup of tea, back outside in twenty minutes.', image: photo(P.fern, 720, 480), color: 'oklch(0.93 0.04 200)' },
  { id: 'night', eyebrow: '19:15', title: 'Walk the river when the lamps come on', text: 'Follow it south until the music starts.', image: photo(P.dusk, 720, 480), color: 'oklch(0.92 0.045 300)' },
]
export const beamStops: BeamStop[] = [
  { id: 'pick', label: 'September', title: 'Picked by hand at night', text: 'Cool grapes keep their scent, so the crew starts at two and stops at sunrise.', image: photo(P.lavender, 560, 260) },
  { id: 'press', label: 'The same morning', title: 'Pressed within the hour', text: 'Whole bunches, stems and all, very slowly.' },
  { id: 'rest', label: 'October to March', title: 'Left alone in the cellar', text: 'Eleven degrees, no light, and nobody opens a barrel to check.', image: photo(P.barrel, 560, 260) },
  { id: 'glass', label: 'May', title: 'Poured for the first time', text: 'At the long table, for whoever helped with the picking.' },
]
export const pilePhotos: PilePhoto[] = [['vik', 'Vík, 9 am'], ['glacier', 'The glacier'], ['aurora', 'Day three'], ['ice', 'Blue ice'], ['stokksnes', 'Stokksnes'], ['lava', 'Do not touch'], ['frost', 'Our window']].map(([id, caption]) => ({ id, caption, image: photo(P[id as keyof typeof P], 320, 320) }))
const boardMorning = ['08:14  LISBON    04', '08:32  PORTO     11', '08:55  MADRID    02', '09:10  FARO      07']
const boardEvening = ['19:05  SEVILLE   03', '19:20  LISBON    09', '19:48  COIMBRA   01', '20:02  DELAYED   --']
export const boards = [boardMorning, boardEvening]
export const boardHello = ['HELLO WORLD!']
export const lensPhoto = photo(P.sneakerRed, 720, 480)
export const lensLarge = photo(P.sneakerRed, 2160, 1440)
export const lensMap = photo(P.night, 720, 480)
export const lensMapLarge = photo(P.night, 2160, 1440)

const personaNames = ['Kenji Mori', 'Maya Lindqvist', 'Tom Okafor', 'Rosa Vidal', 'Hugo Petit', 'Ava Lim', 'Omar Haddad', 'Mei Tanaka', 'Lars Holm', 'Nadia Rahman']
export const nextPersona = (name: string) => personaNames[(personaNames.indexOf(name) + 1) % personaNames.length]
export const personaOrb = orb
export const personaHalo = halo
export const personaPals = pals
export const personaSilk = silk
export const personaGlasses = { glasses: 'round', top: 'bear', eyes: 'big' }
export const roomPeople: PersonaPerson[] = [['kenji', 'Kenji'], ['ines', 'Ines'], ['tom', 'Tom'], ['ava', 'Ava'], ['hugo', 'Hugo'], ['mei', 'Mei'], ['noah', 'Noah'], ['lucia', 'Lucia']].map(([id, label]) => ({ id, label, name: `${label} on the call`, ...(id === 'noah' ? { status: 'asleep' as const } : {}) }))
export const nextSpeaker = (id: string) => roomPeople[(roomPeople.findIndex((p) => p.id === id) + 3) % roomPeople.length].id
export const personaAgents: PersonaPerson[] = [
  { id: 'lead', label: 'Planner', name: 'Planner', variant: orb, status: 'thinking' },
  { id: 'read', label: 'Research', name: 'Researcher', variant: halo, status: 'thinking' },
  { id: 'write', label: 'Writer', name: 'Writer', variant: bubble },
  { id: 'check', label: 'Reviewer', name: 'Reviewer', variant: silk, status: 'asleep' },
]
export const personaStyles: PersonaPerson[] = [clay, pals, pixels, aura, orb, silk, bubble, halo, tiles, maze, bloom, orbit, waves].map((variant) => ({ id: variant.name, label: variant.name[0].toUpperCase() + variant.name.slice(1), name: `Kenji ${variant.name}`, variant }))

const wallPhoto = (id: string, at: string, h: number, words: Partial<MasonryItem> = {}): MasonryItem => ({ id, image: photo(at, 480, h), width: 480, height: h, ...words })
/** A trip saved as it went: photographs, and notes on colour. */
export const tripWall: MasonryItem[] = [
  wallPhoto('stokksnes', P.stokksnes, 600, { alt: 'A black beach under a jagged mountain' }),
  { id: 'say', text: '“Leave before the bus tours. You get the whole beach for an hour.”', meta: 'Hildur, at the guesthouse', color: 'oklch(0.72 0.14 75)' },
  wallPhoto('glacier', P.glacier, 330, { title: 'The glacier walk', text: 'Three hours, crampons included.', meta: 'Day 4' }),
  wallPhoto('aurora', P.aurora, 640, { alt: 'Green northern lights over a dark ridge' }),
  wallPhoto('moss', P.moss, 380, { title: 'Moss, everywhere', meta: 'Day 2' }),
  { id: 'pack', title: 'Glad we packed', text: 'Swimsuits, a second pair of gloves, and far too much chocolate.', color: 'oklch(0.62 0.13 200)' },
  wallPhoto('fjord', P.fjord, 300, { alt: 'A fjord between steep green slopes' }),
  wallPhoto('lava', P.lava, 520, { title: 'Still warm underfoot', meta: 'Day 7' }),
  { id: 'soup', text: 'The lamb soup in Vík. Go twice.', meta: 'Everyone, unanimously', color: 'oklch(0.65 0.17 25)' },
  wallPhoto('ice', P.ice, 420, { alt: 'Blue ice on dark sand' }),
  wallPhoto('frost', P.frost, 320, { title: 'First frost', meta: 'Day 9' }),
  wallPhoto('vik', P.vik, 330, { alt: 'The coast at Vík' }),
]
export const shuffled = (list: MasonryItem[]): MasonryItem[] => list.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map(([, x]) => x)
export const wallOf = (kind: 'photos' | 'notes'): MasonryItem[] => tripWall.filter((x) => (kind === 'photos' ? !!x.image : !x.image))

const WALL: [string, string, number][] = [['dunes', P.dunes, 620], ['kyoto', P.kyoto, 360], ['lavender', P.lavender, 300], ['fern', P.fern, 580], ['lisbon', P.lisbon, 420], ['shore', P.shore, 320], ['fuji', P.fuji, 500], ['souk', P.souk, 640], ['oaxaca', P.oaxaca, 340], ['barrel', P.barrel, 420], ['dawn', P.dawn, 300], ['marrakesh', P.marrakesh, 560]]
/** The next twelve photographs, sizes and all, as a server would send them. */
const wallPage = (from: number): MasonryItem[] => WALL.map((_, i) => { const [name, at, h] = WALL[(i * 5 + (from / 12) * 7) % WALL.length]; return wallPhoto(`${name}-${from + i}`, at, h, { alt: name }) })
export const wallStart: MasonryItem[] = /* @__PURE__ */ wallPage(0)
export const wallMore = (list: MasonryItem[]): MasonryItem[] => (list.length >= 96 ? list : [...list, ...wallPage(list.length)])

/** What guests wrote, from one word to a paragraph. */
export const guestbook: MasonryItem[] = [
  { id: 'g1', text: 'We came for one night and stayed for four. The bread alone is worth the ferry.', meta: 'Maya Lindqvist' },
  { id: 'g2', text: 'Perfect.', meta: 'Tom Okafor' },
  { id: 'g3', text: 'Quiet, warm, and nobody asked us to rate anything. The room at the top has a window over the harbour, and at six in the morning you can watch the boats go out with a cup of tea in your hand.', meta: 'Ines Carvalho' },
  { id: 'g4', text: 'Our son still talks about the cat.', meta: 'Kenji Mori' },
  { id: 'g5', text: 'Ask for the soup. Then ask again.', meta: 'Sofia Reyes' },
  { id: 'g6', text: 'The best week of the year, for the third year running. Same table, same view, slightly better at chess.', meta: 'Lars Holm' },
  { id: 'g7', text: 'I finished a whole book. That has not happened since school.', meta: 'Priya Nair' },
  { id: 'g8', text: 'Bring a jumper, even in July.', meta: 'Ava Lim' },
]
export const bookOrder = (pack: 'order' | 'level'): 'order' | 'level' => (pack === 'level' ? 'order' : 'level')
