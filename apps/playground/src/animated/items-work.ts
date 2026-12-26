// Demo data for the work apps of 0.4: calendar, grid, Gantt, org chart, editor, viewer.
import type { CalendarItem } from '@uispace/core/event-calendar'
import type { OrgPerson } from '@uispace/core/org-chart'
import type { QuoteField } from '@uispace/core/blocks/quote-calculator'
import type { SeatKind, SeatRow } from '@uispace/core/blocks/seat-picker'
import type { SankeyFlow, SankeyStop } from '@uispace/core/sankey-chart'
import type { GanttTask } from '@uispace/core/gantt-chart'
import { FACES, face } from './photos'
import type { GridColumn, GridRow } from '@uispace/core/data-grid'

const c = { rose: 'oklch(0.63 0.2 12)', amber: 'oklch(0.72 0.16 70)', green: 'oklch(0.62 0.15 152)', blue: 'oklch(0.6 0.16 250)', violet: 'oklch(0.58 0.2 293)', teal: 'oklch(0.62 0.11 195)' }
const at = (id: string, title: string, day: number, from: string, to: string, color: string, place?: string): CalendarItem => ({ id, title, start: `2027-03-${String(day).padStart(2, '0')}T${from}`, end: `2027-03-${String(day).padStart(2, '0')}T${to}`, color, place })
export const studioWeek: CalendarItem[] = [
  { id: 'fair', title: 'Milan design fair', start: '2027-03-11', end: '2027-03-13', color: c.amber },
  at('stand1', 'Week kick-off', 8, '09:00', '09:45', c.blue, 'Kitchen table'),
  at('brief', 'New client: Halden Ferries', 8, '11:00', '12:30', c.violet, 'Studio 2'),
  at('swim', 'Swim', 8, '17:30', '18:30', c.teal),
  at('shoot', 'Product shoot', 9, '09:30', '13:00', c.rose, 'Daylight room'),
  at('crit', 'Poster critique', 9, '14:00', '15:15', c.violet),
  at('kid', 'Pick up Ada', 9, '15:30', '16:15', c.green),
  at('type', 'Type lab', 10, '09:00', '10:30', c.blue, 'Lena, Noor'),
  at('lunch', 'Lunch with Tomás', 10, '12:00', '13:15', c.amber, 'Bar do Rio'),
  at('proto', 'Prototype the ferry kiosk', 10, '13:30', '16:30', c.violet, 'Workshop'),
  at('call', 'Call: printers', 10, '14:00', '14:45', c.rose),
  at('train', 'Train to Milan', 11, '08:10', '12:40', c.teal, 'Seat 41, window'),
  at('dinner', 'Dinner at Lucia’s', 11, '19:00', '20:45', c.amber),
  at('talk', 'Talk: signs people trust', 12, '10:00', '11:00', c.violet, 'Hall 3'),
  at('walk', 'Walk the fair', 12, '11:30', '15:00', c.green),
  at('review', 'Quarter review', 16, '10:00', '11:30', c.blue),
  at('print', 'Press check', 17, '08:30', '12:00', c.rose),
  at('crit2', 'Poster critique', 18, '14:00', '15:00', c.violet),
  at('ferry', 'Kiosk on the boat', 23, '07:00', '12:00', c.teal),
  at('ferry2', 'Ride along with the crew', 23, '12:30', '14:00', c.green),
  at('ferry3', 'Write up', 23, '15:00', '16:00', c.blue),
  at('ferry4', 'Drinks', 23, '18:00', '19:00', c.amber),
  { id: 'off', title: 'Studio closed', start: '2027-03-26', end: '2027-03-29', color: c.green },
]
export const shiftDay: CalendarItem[] = [
  at('open', 'Open up, first bake', 10, '05:30', '07:30', c.amber),
  at('counter', 'Counter: Mina', 10, '07:30', '11:30', c.rose),
  at('counter2', 'Counter: Joel', 10, '09:00', '13:00', c.blue),
  at('dough', 'Dough for tomorrow', 10, '10:30', '12:30', c.green),
  at('school', 'School visit, 24 children', 10, '13:00', '14:00', c.violet, 'Aprons are in the back'),
]

const status = { Paid: c.green, Packing: c.amber, Shipped: c.blue, Returned: c.rose, Draft: c.violet }
export const orderColumns: GridColumn[] = [
  { id: 'customer', label: 'Customer', width: 180, pinned: true },
  { id: 'city', label: 'City', width: 130 },
  { id: 'item', label: 'Item', width: 190 },
  { id: 'qty', label: 'Qty', type: 'number', width: 76 },
  { id: 'total', label: 'Total', type: 'number', width: 118, format: { style: 'currency', currency: 'USD' } },
  { id: 'status', label: 'Status', type: 'choice', width: 124, options: Object.keys(status), colors: status },
  { id: 'gift', label: 'Gift', type: 'check', width: 72 },
  { id: 'due', label: 'Due', type: 'date', width: 130 },
  { id: 'note', label: 'Note', width: 220 },
]
const pick = <T,>(list: T[], n: number) => list[Math.abs(n) % list.length]
const first = ['Maya', 'Tom', 'Ines', 'Kenji', 'Sofia', 'Lars', 'Ava', 'Kofi', 'Priya', 'Jonas', 'Mei', 'Omar', 'Lucia', 'Noah', 'Aisha', 'Hugo', 'Yuki', 'Elena']
const lastName = ['Lindqvist', 'Okafor', 'Carvalho', 'Mori', 'Reyes', 'Holm', 'Lim', 'Mensah', 'Nair', 'Weber', 'Tanaka', 'Haddad', 'Ferri', 'Berg', 'Bello', 'Petit', 'Sato', 'Popa', 'Archer']
const goods: [string, number][] = [['Linen apron', 48], ['Stoneware bowl', 32.5], ['Oak serving board', 79], ['Beeswax candles, 6', 24], ['Copper kettle', 145], ['Wool blanket', 168], ['Enamel mug', 14.9], ['Seed tins, set of 4', 39], ['Cast-iron pan', 92]]
/** Ten thousand orders, the same ones every time. */
export const manyOrders: GridRow[] = Array.from({ length: 10_000 }, (_, i) => {
  const h = Math.imul(i + 11, 2654435761) >>> 0, [item, price] = pick(goods, h >>> 7), qty = 1 + ((h >>> 11) % 6)
  return { id: `o${i}`, customer: `${pick(first, h >>> 3)} ${pick(lastName, h >>> 9)}`, city: pick(['Lisbon', 'Malmö', 'Kuala Lumpur', 'Kyoto', 'Accra', 'Porto', 'Turin', 'Austin', 'Leeds'], h >>> 5), item, qty, total: Math.round(price * qty * 100) / 100, status: pick(Object.keys(status), h >>> 13), gift: (h >>> 17) % 5 === 0, due: new Date(Date.UTC(2027, 2, 1 + ((h >>> 15) % 60))).toISOString().slice(0, 10), note: pick(['', '', '', 'Leave with the neighbour', '', 'Ring twice', '', 'Second try', ''], h >>> 19) }
})
export const budgetColumns: GridColumn[] = [
  { id: 'line', label: 'Line', width: 170, pinned: true },
  ...['Jan', 'Feb', 'Mar', 'Apr'].map((m) => ({ id: m, label: m, type: 'number' as const, width: 104, format: { maximumFractionDigits: 0 } })),
]
export const budgetRows: GridRow[] = [['rent', 'Studio rent', 2400, 2400, 2400, 2400], ['pay', 'Freelancers', 3100, 1850, 4200, 2600], ['print', 'Print and paper', 640, 210, 980, 430], ['trips', 'Trips', 0, 320, 1460, 180], ['tools', 'Tools', 189, 189, 214, 214], ['food', 'Friday lunches', 260, 244, 301, 275]].map(([id, line, ...m]) => ({ id: id as string, line: line as string, Jan: m[0] as number, Feb: m[1] as number, Mar: m[2] as number, Apr: m[3] as number }))

const day = (n: number) => new Date(Date.UTC(2027, 2, n)).toISOString().slice(0, 10)
export const kioskPlan: GanttTask[] = [
  { id: 'ride', group: 'Learn', label: 'Ride the boat', start: day(1), end: day(3), done: 1, color: c.teal, image: face(FACES[0], 44) },
  { id: 'talk', group: 'Learn', label: 'Talk to the crew', start: day(3), end: day(5), done: 1, color: c.teal, after: [], image: face(FACES[3], 44) },
  { id: 'flow', group: 'Design', label: 'Ticket flow', start: day(8), end: day(12), done: 0.6, color: c.violet, after: ['talk'], image: face(FACES[1], 44) },
  { id: 'signs', group: 'Design', label: 'Signs and sounds', start: day(10), end: day(16), done: 0.25, color: c.violet, after: ['talk'], image: face(FACES[4], 44) },
  { id: 'ok', group: 'Design', label: 'Halden says yes', start: day(16), end: day(16), milestone: true, color: c.amber, after: ['flow', 'signs'] },
  { id: 'case', group: 'Build', label: 'Steel case', start: day(17), end: day(24), color: c.blue, after: ['ok'], image: face(FACES[2], 44) },
  { id: 'app', group: 'Build', label: 'Screens and card reader', start: day(17), end: day(26), color: c.blue, after: ['ok'], image: face(FACES[1], 44) },
  { id: 'salt', group: 'Build', label: 'Salt water test', start: day(25), end: day(28), color: c.rose, after: ['case'], image: face(FACES[5], 44) },
  { id: 'fit', group: 'On board', label: 'Fit it by the gangway', start: day(29), end: day(30), color: c.green, after: ['salt', 'app'], image: face(FACES[0], 44) },
  { id: 'go', group: 'On board', label: 'First ticket sold', start: day(31), end: day(31), milestone: true, color: c.amber, after: ['fit'] },
]

export const euro: Intl.NumberFormatOptions = { style: 'currency', currency: 'EUR' }
export const ticketStops: SankeyStop[] = [
  { id: 'web', label: 'Bought online', color: c.blue }, { id: 'kiosk', label: 'At the kiosk', color: c.violet }, { id: 'pass', label: 'Season pass', color: c.teal },
  { id: 'fare', label: 'The fare', color: c.green }, { id: 'extra', label: 'Car and bike deck', color: c.amber },
  { id: 'boat', label: 'Keeping it sailing', color: c.blue }, { id: 'people', label: 'People', color: c.rose }, { id: 'state', label: 'Port and tax', color: 'oklch(0.6 0.02 260)' },
  { id: 'fuel', label: 'Fuel', color: c.amber }, { id: 'repair', label: 'Repairs', color: c.violet }, { id: 'crew', label: 'Crew', color: c.rose }, { id: 'office', label: 'Office', color: c.teal }, { id: 'left', label: 'New boats', color: c.green },
]
const flow = (from: string, to: string, value: number): SankeyFlow => ({ from, to, value })
export const ticketFlows = [flow('web', 'fare', 9.6), flow('web', 'extra', 3.1), flow('kiosk', 'fare', 5.2), flow('kiosk', 'extra', 1.4), flow('pass', 'fare', 4.7), flow('fare', 'boat', 8.1), flow('fare', 'people', 7.6), flow('fare', 'state', 3.8), flow('extra', 'boat', 2.4), flow('extra', 'people', 2.1), flow('boat', 'fuel', 5.3), flow('boat', 'repair', 2.6), flow('boat', 'left', 2.6), flow('people', 'crew', 7.2), flow('people', 'office', 2.5)]
export const ticketWinter = [flow('web', 'fare', 5.1), flow('web', 'extra', 1.2), flow('kiosk', 'fare', 2.3), flow('kiosk', 'extra', 0.6), flow('pass', 'fare', 14.8), flow('fare', 'boat', 10.9), flow('fare', 'people', 8.7), flow('fare', 'state', 2.6), flow('extra', 'boat', 1.0), flow('extra', 'people', 0.8), flow('boat', 'fuel', 6.4), flow('boat', 'repair', 4.9), flow('boat', 'left', 0.6), flow('people', 'crew', 7.4), flow('people', 'office', 2.1)]

const crew = (id: string, name: string, role: string, reportsTo?: string, f?: number, extra: Partial<OrgPerson> = {}): OrgPerson => ({ id, name, role, reportsTo, image: f === undefined ? undefined : face(FACES[f % FACES.length], 80), ...extra })
export const ferryCrew: OrgPerson[] = [
  crew('ida', 'Ida Halden', 'Runs the company', undefined, 0),
  crew('capt', 'Lars Holm', 'Captain', 'ida', 1), crew('noor', 'Noor Haddad', 'Passengers', 'ida', 2), crew('yard', 'Mateo Reyes', 'The yard', 'ida', 3), crew('ben', 'Ben Archer', 'Money', 'ida', 5),
  crew('mate', 'Yuki Sato', 'First mate', 'capt', 6), crew('eng', 'Omar Bello', 'Engineer', 'capt', 7), crew('deck', 'Elena Popa', 'Deckhand', 'capt', 8),
  crew('kiosk', 'Maya Lindqvist', 'Ticket kiosk', 'noor', 9), crew('cafe', 'Lucia Ferri', 'Café', 'noor', 10), crew('web', 'Kofi Mensah', 'Website', 'noor', 11),
  crew('cook', 'Tomás Carvalho', 'Cook', 'cafe', undefined, { color: c.amber }), crew('bar', 'Priya Nair', 'Coffee and cakes', 'cafe', undefined, { color: c.rose }),
  crew('weld', 'Jonas Weber', 'Welder', 'yard', undefined, { color: c.teal }), crew('paint', 'Aisha Bello', 'Painter', 'yard', undefined, { color: c.violet }), crew('elec', 'Hugo Petit', 'Electrics', 'yard', undefined, { color: c.blue }),
]

export const ferryGuide: string = '/demo/ferry-guide.pdf'
export const boatNote = '<h2>No ferry on Thursday morning</h2><p>We are lifting <strong>Halden II</strong> out of the water to paint her hull. The first boat leaves at <strong>12:15</strong>, and after that <em>everything runs as usual</em>.</p><blockquote><p>She has carried us for eleven years. She can have a morning off.</p></blockquote><p>If you need to cross before noon:</p><ul><li><p>Bus 14 goes round by the bridge, every twenty minutes</p></li><li><p>Your ferry ticket is <a href="https://uispace.dev">good on the bus</a></p></li><li><p>Bikes go free, if there is room</p></li></ul>'
export const yardTeam: OrgPerson[] = ferryCrew.filter((p) => p.id === 'yard' || p.reportsTo === 'yard').map((p) => (p.id === 'yard' ? { ...p, reportsTo: undefined } : p))
export const shopStops: SankeyStop[] = [{ id: 'bread', label: 'Bread', color: c.amber }, { id: 'coffee', label: 'Coffee', color: c.violet }, { id: 'cake', label: 'Cakes', color: c.rose }, { id: 'till', label: 'The till', color: c.blue }, { id: 'flour', label: 'Ingredients', color: c.amber }, { id: 'pay', label: 'Wages', color: c.teal }, { id: 'rent', label: 'Rent', color: 'oklch(0.6 0.02 260)' }, { id: 'keep', label: 'Left over', color: c.green }]
export const shopFlows = [flow('bread', 'till', 9200), flow('coffee', 'till', 7400), flow('cake', 'till', 5100), flow('till', 'flour', 6300), flow('till', 'pay', 9800), flow('till', 'rent', 2600), flow('till', 'keep', 3000)]

/** A few seconds of a plucked tune with a breath of sea under it, made on the fly. */
function harbour() {
  if (typeof URL === 'undefined' || !URL.createObjectURL) return ''
  const rate = 22050, secs = 7.2, n = Math.floor(rate * secs), v = new DataView(new ArrayBuffer(44 + n * 2)), d = new Float32Array(n)
  const str = (o: number, s: string) => [...s].forEach((ch, i) => v.setUint8(o + i, ch.charCodeAt(0)))
  str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 2, true)
  const tune: [number, number, number][] = [[0.3, 0, 0.5], [0.65, 7, 0.4], [1, 12, 0.6], [1.6, 9, 0.95], [1.95, 7, 0.6], [2.3, 4, 0.8], [2.65, 12, 1], [3, 16, 0.9], [3.35, 14, 0.7], [3.7, 12, 0.85], [4.05, 9, 0.55], [4.4, 7, 0.7], [5.1, 5, 0.4], [5.45, 4, 0.45], [5.8, 0, 0.6]]
  for (const [at, semi, loud] of tune) { const f = 262 * 2 ** (semi / 12), from = Math.floor(at * rate); for (let i = 0; from + i < n && i < rate * 1.3; i++) { const t = i / rate, e = Math.min(1, t * 400) * Math.exp(-t * 4.2); d[from + i] += e * loud * 0.3 * (Math.sin(6.2832 * f * t) + 0.28 * Math.exp(-t * 6) * Math.sin(6.2832 * f * 2 * t) + 0.12 * Math.exp(-t * 14) * Math.sin(6.2832 * f * 5.4 * t)) } }
  let sea = 0
  for (let i = 0; i < n; i++) { sea = sea * 0.97 + (Math.random() - 0.5) * 0.03; v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, d[i] + sea * (0.5 + 0.5 * Math.sin(i / rate * 1.6)))) * 30000, true) }
  return URL.createObjectURL(new Blob([v.buffer], { type: 'audio/wav' }))
}
export const harbourTune = /* @__PURE__ */ harbour()

export const movingDay: QuoteField[] = [
  { id: 'boxes', label: 'How many boxes?', line: 'Boxes', kind: 'range', min: 5, max: 80, step: 5, value: 30, unit: 'boxes', price: 3.5, color: c.amber },
  { id: 'km', label: 'How far?', line: 'The drive', kind: 'range', min: 0, max: 60, step: 2, value: 14, unit: 'km', price: 2.4, color: c.blue },
  { id: 'day', label: 'Which day?', kind: 'choice', value: 'week', color: c.rose, options: [{ value: 'week', label: 'Tuesday to Thursday', note: 'Quiet streets', times: 1 }, { value: 'fri', label: 'Monday or Friday', note: 'A bit busier', times: 1.1 }, { value: 'sat', label: 'Weekend', note: 'Everyone moves then', times: 1.25 }] },
  { id: 'pack', label: 'Pack it all for me', line: 'Packing', note: 'We bring the boxes and the paper', kind: 'extra', price: 140, color: c.violet },
  { id: 'piano', label: 'There is a piano', line: 'The piano', note: 'Four people and a lot of care', kind: 'extra', price: 95, value: true, color: c.teal },
]

export const cinemaKinds: SeatKind[] = [{ id: 's', label: 'Standard', price: 11, color: c.blue }, { id: 'c', label: 'Middle', price: 14, color: c.violet }, { id: 'l', label: 'Sofa', price: 19, color: c.rose }]
export const cinemaRows: SeatRow[] = [{ label: 'A', seats: 'ss_ssssss_ss' }, { label: 'B', seats: 'sss_ssssss_sss' }, { label: 'C', seats: 'sss_ssssss_sss' }, { label: 'D', seats: 'sss_cccccc_sss' }, { label: 'E', seats: 'sss_cccccc_sss' }, { label: 'F', seats: 'sss_cccccc_sss' }, { label: 'G', seats: 'sss_ssssss_sss' }, { label: 'H', seats: 'll_llllll_ll' }]
export const cinemaTaken = ['A4', 'B5', 'B6', 'C1', 'C2', 'C8', 'C9', 'D4', 'D5', 'D11', 'D12', 'E6', 'E7', 'E8', 'E1', 'F4', 'F5', 'F9', 'F10', 'F12', 'G2', 'G3', 'G7', 'H3', 'H4', 'H9', 'H10']
export const jazzRows: SeatRow[] = [{ label: 'A', seats: 'tttttt' }, { label: 'B', seats: 'tttt_tttt' }, { label: 'C', seats: 'bbbb_bbbb' }]
export const jazzKinds: SeatKind[] = [{ id: 't', label: 'At a table', price: 32, color: c.amber }, { id: 'b', label: 'On the balcony', price: 22, color: c.teal }]
export const jazzTaken = ['A2', 'A3', 'B7', 'C1', 'C2']
