// Demo data for the work apps of 0.4: calendar, grid, Gantt, org chart, editor, viewer.
import type { CalendarItem } from '@uispace/core/event-calendar'
import type { OrgPerson } from '@uispace/core/org-chart'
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
