// Demo data for the 0.6 components.
import type { AnnotatorPin } from '@uispace/core/image-annotator'
import type { ExpandingItem } from '@uispace/core/expanding-card'
import type { FallingTag } from '@uispace/core/falling-tags'
import type { FilmCaption, FilmDraw } from '@uispace/core/scroll-film'
import type { FlipPage } from '@uispace/core/flipbook'
import type { GradientValue } from '@uispace/core/gradient-editor'
import type { SpherePhoto } from '@uispace/core/photo-sphere'
import type { TimelineClip, TimelineTrack } from '@uispace/core/clip-timeline'
import type { VirtualItem } from '@uispace/core/virtual-list'
import { P, Q, photo, who } from './photos'

const LOG_WHO = ['Maya Lindqvist', 'Tom Okafor', 'Ines Carvalho', 'Aisha Bello', 'Sofia Reyes', 'Lars Holm']
const LOG_WHAT = [
  'Halden II in on time.', 'Fog until ten. Horn every two minutes, and a seal that answered it twice.', 'Two bikes, one cello, forty on foot.', 'Rope on the east side is worn. Swapped it for the new one from the store and tagged the old one, so nobody ties up a boat with it by mistake.',
  'Quiet morning.', 'A school trip of thirty. All thirty went back.', 'Wind from the north at fourteen knots. The 12:15 went out half empty and came back full, because the bus had broken down by the bridge.', 'Found a red mitten. It is on the hook.', 'Lights tested, all fine.',
  'Somebody left a birthday cake on the upper deck. We rang everyone on the list and in the end the baker came for it herself, laughing.',
]
const twoDigits = (n: number) => String(n).padStart(2, '0')
const logEntry = (i: number): VirtualItem => { const name = LOG_WHO[(i * 7 + (i >> 3)) % LOG_WHO.length]; return { id: `log-${i}`, title: name, image: who(name, 72), text: LOG_WHAT[(i * 13 + (i >> 2)) % LOG_WHAT.length], meta: `${twoDigits(6 + ((i * 3) % 15))}:${twoDigits((i * 17) % 60)}  ·  #${(i + 1).toLocaleString('en')}` } }
export const harbourLog: VirtualItem[] = /* @__PURE__ */ Array.from({ length: 10000 }, (_, i) => logEntry(i))
export const deckChat: VirtualItem[] = /* @__PURE__ */ Array.from({ length: 240 }, (_, i) => logEntry(i))
export const oneMore = (list: VirtualItem[]): VirtualItem[] => [...list, logEntry(list.length)]

export const dayTrips: ExpandingItem[] = [
  { id: 'vik', eyebrow: 'Two hours east', title: 'The black beach at Vík', text: 'Go before breakfast.', image: photo(P.vik, 900, 1000), alt: 'Sea stacks off a black beach under low cloud', color: '#5a636b', body: ['The sand is lava, ground down for a thousand winters, and at seven in the morning it is all yours.', 'Park by the church on the hill rather than at the beach. The walk down takes ten minutes and shows you the stacks first from above, which is the way the fishermen saw them.', 'The waves here are not a joke. Every seventh one runs much further up than you think, so keep the sea in sight and your boots dry.', 'There is soup in the village afterwards. You will want it.'] },
  { id: 'lavender', eyebrow: 'One hour south', title: 'Lavender, for ten days a year', text: 'The second week of July.', image: photo(P.lavender, 900, 1000), alt: 'Rows of lavender at dusk', color: '#6b5a9e', body: ['For most of the year these are ordinary fields. Then, for about ten days, you can smell them from the road.', 'Come late. The buses leave at five, and the light is best at eight.', 'The farm by the well sells honey from its own hives, on trust, from a box by the gate. Bring coins.'] },
  { id: 'kyoto', eyebrow: 'A night away', title: 'Kyoto, after the crowds', text: 'Take the last train in.', image: photo(P.kyoto, 900, 1000), alt: 'A pagoda above red maples', color: '#8a4436', body: ['The temples close at five, and most people go home. The streets below them stay open, and they are the better half.', 'Walk up through the lanes with the lanterns, turn left at the tea shop that never seems to close, and keep going until you can see the whole city.', 'Stay in a small place with a shared bath. Breakfast will be fish, and it will be excellent.'] },
]
export const mapTrips: ExpandingItem[] = /* @__PURE__ */ dayTrips.slice(0, 2)

export const deskPhoto: string = /* @__PURE__ */ photo(Q.studioDesk, 1200, 800)
export const annotatorMe = { name: 'Maya Lindqvist', image: /* @__PURE__ */ who('Maya Lindqvist', 72) }
const said = (id: string, author: string, text: string, time: string) => ({ id, author, text, time, image: who(author, 72) })
export const deskPins: AnnotatorPin[] = [
  { id: 'p1', x: 0.3, y: 0.42, notes: [said('n1', 'Kenji Mori', 'Can this come forward a little? It gets lost behind the screen.', '9:12'), said('n2', 'Sofia Reyes', 'Moved it a hand’s width. Better?', '9:20')] },
  { id: 'p2', x: 0.68, y: 0.6, notes: [said('n3', 'Ines Carvalho', 'Love this corner. Leave it exactly as it is.', '9:31')] },
  { id: 'p3', x: 0.52, y: 0.2, resolved: true, notes: [said('n4', 'Tom Okafor', 'This lamp leans a little to the left.', 'Yesterday'), said('n5', 'Sofia Reyes', 'Straight now. It was the screw.', 'Yesterday')] },
]

export const filmTracks: TimelineTrack[] = [
  { id: 'film', label: 'Film', icon: '🎬', color: 'oklch(0.6 0.15 255)' },
  { id: 'words', label: 'Titles', icon: '✏️', color: 'oklch(0.66 0.16 55)' },
  { id: 'voice', label: 'Voice', icon: '🎙', color: 'oklch(0.6 0.17 350)' },
  { id: 'music', label: 'Music', icon: '🎵', color: 'oklch(0.58 0.12 165)' },
]
export const filmClips: TimelineClip[] = [
  { id: 'beach', track: 'film', label: 'Beach, first light', start: 0, length: 4.2, image: photo(P.stokksnes, 160, 92) },
  { id: 'ice', track: 'film', label: 'Glacier walk', start: 4.2, length: 3.4, image: photo(P.glacier, 160, 92) },
  { id: 'lava', track: 'film', label: 'Lava', start: 8.4, length: 3, image: photo(P.lava, 160, 92) },
  { id: 'sky', track: 'film', label: 'The sky, last night', start: 11.4, length: 5.6, image: photo(P.aurora, 160, 92) },
  { id: 't1', track: 'words', label: 'Ten days in Iceland', start: 0.8, length: 2.6 },
  { id: 't2', track: 'words', label: 'Thank you, Hildur', start: 13.6, length: 2.8 },
  { id: 'v1', track: 'voice', label: 'Maya, take 2', start: 2.4, length: 4.4, wave: true, offset: 0.6, source: 6.5 },
  { id: 'v2', track: 'voice', label: 'Hildur', start: 8.8, length: 3.6, wave: true, offset: 0, source: 5 },
  { id: 'm1', track: 'music', label: 'Low Tide', start: 0, length: 17, wave: true, offset: 0, source: 17 },
]
export const voiceTracks: TimelineTrack[] = [{ id: 'host', label: 'Maya', color: 'oklch(0.6 0.17 350)' }, { id: 'guest', label: 'Tom', color: 'oklch(0.6 0.14 235)' }]
export const voiceClips: TimelineClip[] = [
  { id: 'h1', track: 'host', label: 'Hello', start: 0.4, length: 3.2, wave: true }, { id: 'h2', track: 'host', label: 'So how did it start?', start: 9.4, length: 2.4, wave: true },
  { id: 'g1', track: 'guest', label: 'Thanks for having me', start: 3.9, length: 5.2, wave: true }, { id: 'g2', track: 'guest', label: 'With a boat', start: 12.1, length: 6.3, wave: true },
]

export const duskGradient: GradientValue = { kind: 'linear', angle: 150, smooth: true, stops: [{ id: 'sky', color: '#2b3a75', at: 0 }, { id: 'rose', color: '#d8638a', at: 52 }, { id: 'sun', color: '#ffc27a', at: 100 }] }
export const wheelGradient: GradientValue = { kind: 'conic', angle: 40, smooth: true, stops: [{ id: 'a', color: '#19b394', at: 0 }, { id: 'b', color: '#f4d35e', at: 34 }, { id: 'c', color: '#ee6c4d', at: 66 }, { id: 'd', color: '#19b394', at: 100 }] }

export const northMagazine: FlipPage[] = [
  { id: 'cover', image: photo(P.aurora, 700, 930), alt: 'Northern lights over a ridge', eyebrow: 'Issue nine', title: 'North' },
  { id: 'note', color: '#24483f', eyebrow: 'From the editor', title: 'It gets dark, and that is the point', text: 'We made this one in November, when the sun is up for four hours and everybody walks faster. Then, some time after dinner, somebody shouts from the yard, and we all go out without our coats.' },
  { id: 'beach', image: photo(P.stokksnes, 700, 930), alt: 'A jagged mountain over a black beach', eyebrow: 'Page three', title: 'The mountain that isn’t on the way to anything' },
  { id: 'walk', image: photo(P.glacier, 700, 460), alt: 'Blue glacier ice', eyebrow: 'On foot', title: 'Three hours on the ice', text: 'You hear it before you see it: a tick, like a house cooling at night. That is the glacier, moving about as fast as your fingernails grow.' },
  { id: 'moss', image: photo(P.moss, 700, 930), alt: 'Moss on a forest floor' },
  { id: 'soup', color: '#8c3b2a', eyebrow: 'In the kitchen', title: 'Lamb soup, the slow way', text: 'Brown the bones first. Then swede, carrots, a leek, and as much time as you have. It is better on the second day, and there is never a second day.' },
  { id: 'lava', image: photo(P.lava, 700, 930), alt: 'A river of lava at dusk', eyebrow: 'Still warm', title: 'We walked round it for a week' },
  { id: 'fjord', image: photo(P.fjord, 700, 460), alt: 'A fjord between steep hills', eyebrow: 'By boat', title: 'The post still comes by sea', text: 'Twice a week, unless the wind has other plans. Einar has brought it for thirty-one years, and he reads the postcards.' },
  { id: 'frost', image: photo(P.frost, 700, 930), alt: 'Frost on a window' },
  { id: 'back', color: '#1f2a44', eyebrow: 'Next time', title: 'South', text: 'Oranges, mostly.' },
]

const TAGS: [string, string, string?][] = [['Sea swims', '🌊', '#1f6f8b'], ['Bakeries', '🥐', '#a4582a'], ['Long trains', '🚂'], ['Old maps', '🗺'], ['Film cameras', '📷', '#7a3b69'], ['Mushrooms', '🍄', '#a63d40'], ['Chess', '♟️'], ['Night markets', '🏮'], ['Bird song', '🐦', '#2d6a4f'], ['Ceramics', '🏺'], ['Vinyl', '🎶', '#4f4789'], ['Hot springs', '♨️']]
export const weekendTags: FallingTag[] = /* @__PURE__ */ TAGS.map(([label, icon, color], i) => ({ id: `tag-${i}`, label, icon, color }))
const LATE: [string, string, string?][] = [['Kites', '🪁', '#1f6f8b'], ['Tomatoes', '🍅', '#a63d40'], ['Card games', '🃏'], ['Ferries', '⛴'], ['Jazz', '🎷', '#7a5c12'], ['Star gazing', '🔭', '#4f4789']]
/** Three more on the heap, or a fresh heap from nothing. */
export const moreTags = (list: FallingTag[]): FallingTag[] => {
  if (!list.length) { const k = Math.floor(Math.random() * 1e6); return weekendTags.map((t, i) => ({ ...t, id: `tag-${k}-${i}` })) }
  if (list.length > 26) return list
  return [...list, ...[0, 1, 2].map((i) => { const [label, icon, color] = LATE[(list.length + i) % LATE.length]; return { id: `late-${list.length + i}`, label, icon, color } })]
}
export const crewTags: FallingTag[] = /* @__PURE__ */ ['Maya Lindqvist', 'Tom Okafor', 'Ines Carvalho', 'Kofi Mensah', 'Sofia Reyes', 'Lars Holm', 'Ava Lim', 'Priya Nair', 'Jonas Weber'].map((name) => ({ id: name, label: name.split(' ')[0], image: who(name, 64) }))

export const lensFrames: string[] = /* @__PURE__ */ Array.from({ length: 64 }, (_, i) => `/demo/lens/${twoDigits(i)}.webp`)
export const lensCaptions: FilmCaption[] = [
  { id: 'whole', at: 0, title: 'One lens', text: 'Keep scrolling.' },
  { id: 'apart', at: 0.3, title: 'Eleven parts', text: 'Turned from three metals and four kinds of glass.' },
  { id: 'glass', at: 0.52, title: 'The glass does the seeing', text: 'Each piece undoes what the last one got wrong.' },
  { id: 'nine', at: 0.7, title: 'Nine blades', text: 'So a street lamp far away is a circle.' },
  { id: 'again', at: 0.9, title: 'And back again', text: 'Without a screw left over.' },
]
/** A sunset, painted: the sun goes down, the sky follows, and the windows come on. */
export const paintEvening: FilmDraw = (ctx, p, w, h) => {
  const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(' ')})`, sea = h * 0.68
  ctx.fillStyle = mix([255, 214, 160], [22, 26, 58], Math.min(1, p * 1.25)); ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = mix([255, 120, 80], [240, 90, 110], p); ctx.beginPath(); ctx.arc(w * 0.5, h * (0.2 + p * 0.62), h * 0.12, 0, 7); ctx.fill()
  for (let i = 0; i < 40; i++) { const on = Math.max(0, p * 1.6 - 0.9 - (i % 7) * 0.05); ctx.fillStyle = `rgb(255 255 255 / ${Math.min(1, on * 2)})`; ctx.fillRect((i * 97.3) % w, (i * 41.7) % (sea * 0.7), 2, 2) }
  ctx.fillStyle = mix([84, 128, 160], [14, 18, 42], Math.min(1, p * 1.2)); ctx.fillRect(0, sea, w, h)
  for (let i = 0; i < 9; i++) { const x = w * 0.08 + (i * w) / 10.5, t = h * (0.1 + ((i * 37) % 10) / 70), wide = w / 13; ctx.fillStyle = mix([120, 84, 88], [30, 28, 58], Math.min(1, p * 1.3)); ctx.fillRect(x, sea - t, wide, t); for (let k = 0; k < 4; k++) if ((i * 5 + k * 3) % 10 < p * 13 - 4) { ctx.fillStyle = 'rgb(255 214 130)'; ctx.fillRect(x + wide * (0.2 + (k % 2) * 0.38), sea - t + 10 + Math.floor(k / 2) * 16, wide * 0.2, 7) } }
}
export const eveningCaptions: FilmCaption[] = [{ id: 'five', at: 0, title: 'Five o’clock' }, { id: 'six', at: 0.4, title: 'Half past six' }, { id: 'nine', at: 0.75, title: 'Everybody’s home' }]

const PLACES: [string, string][] = [[P.kyoto, 'Kyoto'], [P.dunes, 'The dunes'], [P.fjord, 'Lofoten'], [P.lavender, 'Provence'], [P.fuji, 'Fuji'], [P.lisbon, 'Lisbon'], [P.moss, 'The moss forest'], [P.aurora, 'Aurora, 2 a.m.'], [P.marrakesh, 'Marrakesh'], [P.glacier, 'The glacier'], [P.souk, 'The souk'], [P.vik, 'Vík'], [P.oaxaca, 'Oaxaca'], [P.shore, 'The long beach']]
export const worldPhotos: SpherePhoto[] = /* @__PURE__ */ PLACES.map(([id, label], i) => ({ id: `place-${i}`, label, image: photo(id, 320, 320) }))
export const crewSphere: SpherePhoto[] = /* @__PURE__ */ ['Maya Lindqvist', 'Tom Okafor', 'Ines Carvalho', 'Kofi Mensah', 'Sofia Reyes', 'Lars Holm', 'Ava Lim', 'Priya Nair', 'Jonas Weber', 'Aisha Bello', 'Hana Sato', 'Lena Fischer'].map((label) => ({ id: label, label, image: who(label, 240)! }))
