// Demo data for the maps. Country shapes from world-atlas (Natural Earth, 1:110m); values are
// rounded, illustrative figures; the San Francisco routes were traced once with OSRM.
import countries from 'world-atlas/countries-110m.json'
import land from 'world-atlas/land-110m.json'
import routesSf from './routes-sf.json'
import type { GeoInput, MapValue } from '@uispace/core/choropleth-map'
import type { MapPoint, MapFlow } from '@uispace/core/flow-map'
import type { GlobeArc } from '@uispace/core/globe-map'
import type { MapMarker } from '@uispace/core/tile-map'
import type { MapRoute } from '@uispace/core/route-map'
import type { MapFeatureCollection, MapKind } from '@uispace/core/geojson-map'
import { features } from '@uispace/core/map-kit'
import type { BarListItem } from '@uispace/core/bar-list'
import type { DonutDatum } from '@uispace/core/donut-chart'
import type { VisitorFigure } from '@uispace/core/blocks/analytics-map'
import type { EdgeRegion } from '@uispace/core/blocks/uptime-monitor'
import type { MapMetric } from '@uispace/core/blocks/choropleth-report'
import type { DeliveryOrder } from '@uispace/core/blocks/delivery-tracker'
import type { NetworkFigure } from '@uispace/core/blocks/logistics-network'
import type { CommunityMember } from '@uispace/core/blocks/community-globe'
import type { StoreLocation } from '@uispace/core/blocks/store-locator'
import { who } from './photos'

export const worldAtlas = countries as unknown as GeoInput
export const worldLand = land as unknown as GeoInput
export const wholeNumber: Intl.NumberFormatOptions = { maximumFractionDigits: 0 }

// Life expectancy at birth, years (rounded, about 2019).
const LIFE: Record<string, number> = {
  Japan: 84, Switzerland: 83, Spain: 83, Italy: 83, Australia: 83, Iceland: 83, Israel: 83, 'South Korea': 83, Norway: 83, Sweden: 82, France: 82, Canada: 82, 'New Zealand': 82, Ireland: 82, Luxembourg: 82, Netherlands: 82, Finland: 82, Austria: 82, Belgium: 82, Portugal: 81, Greece: 81, Germany: 81, Denmark: 81, 'United Kingdom': 81, Slovenia: 81, Cyprus: 81, Taiwan: 81, Chile: 80, 'Costa Rica': 80, Qatar: 80, 'United States of America': 79, Czechia: 79, Lebanon: 79, Cuba: 78, Albania: 78, Estonia: 78, Poland: 78, Croatia: 78, 'United Arab Emirates': 78, Turkey: 78, Panama: 78, Uruguay: 78, Slovakia: 77, China: 77, Thailand: 77, Kuwait: 77, Oman: 77, Brunei: 76, Malaysia: 76, Argentina: 77, Colombia: 77, Ecuador: 77, Peru: 77, Hungary: 76, Montenegro: 77, Serbia: 76, 'Bosnia and Herz.': 77, Macedonia: 76, Kosovo: 76, Latvia: 76, Lithuania: 76, Romania: 76, Bulgaria: 75, Iran: 76, Vietnam: 74, 'Saudi Arabia': 75, Jordan: 75, Tunisia: 76, Algeria: 77, Morocco: 77, Mexico: 75, Brazil: 76, Paraguay: 74, Venezuela: 73, 'Sri Lanka': 77, Armenia: 76, Georgia: 74, Azerbaijan: 73, Belarus: 75, Ukraine: 72, Moldova: 72, Russia: 73, Kazakhstan: 73, Uzbekistan: 73, Kyrgyzstan: 72, Tajikistan: 71, Turkmenistan: 69, Mongolia: 70, Bangladesh: 73, Nepal: 71, Bhutan: 72, India: 71, Pakistan: 67, Afghanistan: 63, Iraq: 71, Syria: 72, Yemen: 66, Egypt: 72, Libya: 73, Palestine: 74, Indonesia: 72, Philippines: 71, Cambodia: 70, Laos: 68, Myanmar: 67, 'North Korea': 72, 'Timor-Leste': 70, 'Papua New Guinea': 65, Fiji: 68, 'Solomon Is.': 73, Vanuatu: 70, 'New Caledonia': 78, Bolivia: 72, Guyana: 70, Suriname: 72, Honduras: 75, Nicaragua: 75, 'El Salvador': 73, Guatemala: 74, Belize: 75, Jamaica: 74, 'Dominican Rep.': 74, Haiti: 64, Bahamas: 74, 'Trinidad and Tobago': 74, 'Puerto Rico': 80, Greenland: 72, 'South Africa': 64, Botswana: 69, Namibia: 64, Zimbabwe: 61, Zambia: 64, Malawi: 65, Mozambique: 61, Madagascar: 67, Angola: 63, 'Dem. Rep. Congo': 61, Congo: 65, Gabon: 66, Cameroon: 60, Nigeria: 55, Ghana: 64, "Côte d'Ivoire": 58, Senegal: 68, Mali: 59, Niger: 63, Chad: 55, 'Central African Rep.': 53, 'S. Sudan': 58, Sudan: 66, Ethiopia: 67, Eritrea: 66, Somalia: 57, Somaliland: 57, Djibouti: 67, Kenya: 67, Uganda: 64, Tanzania: 66, Rwanda: 69, Burundi: 62, Lesotho: 51, eSwatini: 58, Mauritania: 65, 'W. Sahara': 70, 'Burkina Faso': 62, Benin: 62, Togo: 61, Guinea: 62, 'Guinea-Bissau': 59, 'Sierra Leone': 55, Liberia: 64, Gambia: 62, 'Eq. Guinea': 59, 'N. Cyprus': 80,
}
export const lifeExpectancy: MapValue[] = Object.entries(LIFE).map(([id, value]) => ({ id, value }))
// The same countries a generation earlier: lower, and further apart.
export const lifeExpectancyLater: MapValue[] = lifeExpectancy.map((v, i) => ({ id: v.id, value: Math.round(v.value - 3 - ((84 - v.value) / 30) * 9 - (i % 4)) }))

// Hubs and the busiest routes between them (weekly seats, thousands).
export const airports: MapPoint[] = [
  { id: 'SFO', label: 'San Francisco', lng: -122.38, lat: 37.62 },
  { id: 'JFK', label: 'New York', lng: -73.78, lat: 40.64 },
  { id: 'LHR', label: 'London', lng: -0.45, lat: 51.47 },
  { id: 'DXB', label: 'Dubai', lng: 55.36, lat: 25.25 },
  { id: 'SIN', label: 'Singapore', lng: 103.99, lat: 1.36 },
  { id: 'HND', label: 'Tokyo', lng: 139.78, lat: 35.55 },
  { id: 'SYD', label: 'Sydney', lng: 151.18, lat: -33.95 },
  { id: 'GRU', label: 'São Paulo', lng: -46.47, lat: -23.43 },
  { id: 'JNB', label: 'Johannesburg', lng: 28.24, lat: -26.14 },
  { id: 'FRA', label: 'Frankfurt', lng: 8.57, lat: 50.04 },
]
export const flights: MapFlow[] = [
  { from: 'JFK', to: 'LHR', value: 92 }, { from: 'LHR', to: 'DXB', value: 71 }, { from: 'DXB', to: 'SIN', value: 58 }, { from: 'SIN', to: 'SYD', value: 64 },
  { from: 'SFO', to: 'HND', value: 41 }, { from: 'SFO', to: 'JFK', value: 77 }, { from: 'HND', to: 'SIN', value: 52 }, { from: 'GRU', to: 'FRA', value: 33 },
  { from: 'JNB', to: 'DXB', value: 29 }, { from: 'FRA', to: 'SIN', value: 38 }, { from: 'JFK', to: 'GRU', value: 35 }, { from: 'LHR', to: 'JNB', value: 31 },
]
export const flightsLater: MapFlow[] = flights.map((f, i) => ({ ...f, value: Math.round(f.value * (0.6 + ((i * 7) % 9) / 10)) }))

// Offices on the globe, and the links between them.
export const offices: MapPoint[] = [
  { id: 'sf', label: 'San Francisco', lng: -122.42, lat: 37.77, value: 420 },
  { id: 'ny', label: 'New York', lng: -74.0, lat: 40.71, value: 310 },
  { id: 'ldn', label: 'London', lng: -0.13, lat: 51.51, value: 280 },
  { id: 'ber', label: 'Berlin', lng: 13.4, lat: 52.52, value: 140 },
  { id: 'bom', label: 'Mumbai', lng: 72.88, lat: 19.08, value: 190 },
  { id: 'sin', label: 'Singapore', lng: 103.82, lat: 1.35, value: 220 },
  { id: 'tyo', label: 'Tokyo', lng: 139.69, lat: 35.69, value: 260 },
  { id: 'syd', label: 'Sydney', lng: 151.21, lat: -33.87, value: 120 },
  { id: 'sao', label: 'São Paulo', lng: -46.63, lat: -23.55, value: 110 },
  { id: 'nbo', label: 'Nairobi', lng: 36.82, lat: -1.29, value: 70 },
]
export const officeLinks: GlobeArc[] = [
  { from: 'sf', to: 'tyo' }, { from: 'sf', to: 'ny' }, { from: 'ny', to: 'ldn' }, { from: 'ldn', to: 'ber' }, { from: 'ldn', to: 'bom' },
  { from: 'bom', to: 'sin' }, { from: 'sin', to: 'syd' }, { from: 'tyo', to: 'sin' }, { from: 'ny', to: 'sao' }, { from: 'ldn', to: 'nbo' },
]

// Visitors right now, by city.
export const liveVisitors: MapPoint[] = [
  { id: 'sf', label: 'San Francisco', lng: -122.42, lat: 37.77, value: 182 },
  { id: 'ny', label: 'New York', lng: -74.0, lat: 40.71, value: 151 },
  { id: 'tor', label: 'Toronto', lng: -79.38, lat: 43.65, value: 64 },
  { id: 'mex', label: 'Mexico City', lng: -99.13, lat: 19.43, value: 38 },
  { id: 'sao', label: 'São Paulo', lng: -46.63, lat: -23.55, value: 57 },
  { id: 'ldn', label: 'London', lng: -0.13, lat: 51.51, value: 133 },
  { id: 'par', label: 'Paris', lng: 2.35, lat: 48.86, value: 72 },
  { id: 'ber', label: 'Berlin', lng: 13.4, lat: 52.52, value: 88 },
  { id: 'lag', label: 'Lagos', lng: 3.38, lat: 6.52, value: 31 },
  { id: 'bom', label: 'Mumbai', lng: 72.88, lat: 19.08, value: 96 },
  { id: 'sin', label: 'Singapore', lng: 103.82, lat: 1.35, value: 79 },
  { id: 'tyo', label: 'Tokyo', lng: 139.69, lat: 35.69, value: 104 },
  { id: 'syd', label: 'Sydney', lng: 151.21, lat: -33.87, value: 47 },
]
const MORE: MapPoint[] = [
  { id: 'sea', label: 'Seattle', lng: -122.33, lat: 47.61, value: 0 },
  { id: 'chi', label: 'Chicago', lng: -87.63, lat: 41.88, value: 0 },
  { id: 'mad', label: 'Madrid', lng: -3.7, lat: 40.42, value: 0 },
  { id: 'sto', label: 'Stockholm', lng: 18.07, lat: 59.33, value: 0 },
  { id: 'cai', label: 'Cairo', lng: 31.24, lat: 30.04, value: 0 },
  { id: 'seo', label: 'Seoul', lng: 126.98, lat: 37.57, value: 0 },
  { id: 'kul', label: 'Kuala Lumpur', lng: 101.69, lat: 3.14, value: 0 },
  { id: 'bue', label: 'Buenos Aires', lng: -58.38, lat: -34.6, value: 0 },
]
let pings = 0
/** One more visitor: an existing city gets busier, or a new one lights up. */
export function visit(list: MapPoint[]): MapPoint[] {
  pings++
  const pool = [...list, ...MORE.filter((m) => !list.some((p) => p.id === m.id))]
  const pick = pool[(pings * 7 + list.length * 3) % pool.length]
  const add = 4 + ((pings * 13) % 17)
  return list.some((p) => p.id === pick.id) ? list.map((p) => (p.id === pick.id ? { ...p, value: (p.value ?? 0) + add } : p)) : [...list, { ...pick, value: add }]
}

// Coffee in San Francisco.
export const cafes: MapMarker[] = [
  { id: 'ritual', label: 'Ritual Coffee', detail: 'Valencia St · Opens 7am', lng: -122.4216, lat: 37.7565 },
  { id: 'sightglass', label: 'Sightglass', detail: '7th St · Roastery and bar', lng: -122.4087, lat: 37.7770 },
  { id: 'saint-frank', label: 'Saint Frank', detail: 'Polk St · Pour-over', lng: -122.4214, lat: 37.7985 },
  { id: 'andytown', label: 'Andytown', detail: 'Outer Sunset · Snowy plover', lng: -122.5003, lat: 37.7531 },
  { id: 'four-barrel', label: 'Four Barrel', detail: 'Valencia St · Since 2008', lng: -122.4220, lat: 37.7670 },
  { id: 'wrecking-ball', label: 'Wrecking Ball', detail: 'Union St · Espresso', lng: -122.4335, lat: 37.7980 },
  { id: 'flywheel', label: 'Flywheel', detail: 'Stanyan St · By the park', lng: -122.4532, lat: 37.7692 },
]

// A delivery across San Francisco: the fastest way and two alternatives.
const R = routesSf as Record<string, { coords: [number, number][]; distance: number; duration: number }>
export const deliveryRoutes: MapRoute[] = [
  { id: 'fastest', label: 'Fastest', coords: R.fastest.coords, distance: R.fastest.distance, duration: R.fastest.duration },
  { id: 'van-ness', label: 'Via Van Ness', coords: R.alt1.coords, distance: R.alt1.distance, duration: R.alt1.duration },
  { id: 'divisadero', label: 'Via Divisadero', coords: R.alt2.coords, distance: R.alt2.distance, duration: R.alt2.duration },
]
export const deliveryStops: MapMarker[] = [
  { id: 'pickup', label: 'Pickup', detail: 'Mission Kitchen', lng: R.fastest.coords[0][0], lat: R.fastest.coords[0][1] },
  { id: 'dropoff', label: 'Drop-off', detail: '2400 Pacific Ave', lng: R.fastest.coords[R.fastest.coords.length - 1][0], lat: R.fastest.coords[R.fastest.coords.length - 1][1] },
]

// Earthquakes (magnitude 4.5 and up) over a month: points scattered along the plate edges.
const FAULTS: [number, number, number][] = [
  [142, 38, 3], [140, 30, 2], [125, 10, 3], [120, -8, 3], [150, -6, 2], [168, -16, 2], [-176, -20, 3], [176, -40, 1.5],
  [-72, -30, 3], [-76, -10, 2], [-80, 0, 1.5], [-92, 14, 2], [-104, 18, 1.5], [-152, 58, 2], [-178, 51, 2], [160, 54, 1.5],
  [28, 38, 1.5], [52, 30, 2], [85, 28, 1.5], [96, 3, 2], [-30, 0, 1], [-16, -35, 1], [30, -4, 1], [-28, 58, 1],
]
let seed = 7
const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
export const quakes: MapPoint[] = FAULTS.flatMap(([lng, lat, w], f) => Array.from({ length: Math.round(w * 14) }, (_, i) => {
  const g = rand()
  return { id: `q${f}-${i}`, label: `M ${(4.5 + g * g * 2.8).toFixed(1)}`, lng: lng + (rand() - 0.5) * 9, lat: lat + (rand() - 0.5) * 7, value: Math.round((4.5 + g * g * 2.8) * 10) / 10 }
}))
export const magnitude: Intl.NumberFormatOptions = { minimumFractionDigits: 1, maximumFractionDigits: 1 }

// Delivery coverage in San Francisco, as GeoJSON: zones, a planned zone, courier routes and hubs.
const box = (w: number, s: number, e: number, n: number, bend = 0): [number, number][][] => [[[w, s], [(w + e) / 2, s - bend], [e, s], [e, n], [(w + e) / 2, n + bend], [w, n], [w, s]]]
export const zoneKinds: MapKind[] = [
  { id: 'zone', label: 'Delivery zones' },
  { id: 'planned', label: 'Planned', color: 'var(--us-map-route-alt)' },
  { id: 'route', label: 'Courier routes', color: 'var(--us-chart-3)' },
  { id: 'hub', label: 'Hubs', color: 'var(--us-chart-2)' },
]
export const deliveryZones: MapFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: { id: 'mission', name: 'Mission', kind: 'zone', detail: '25 min average · 412 orders today' }, geometry: { type: 'Polygon', coordinates: box(-122.4285, 37.7485, -122.4055, 37.7695, 0.002) } },
    { type: 'Feature', properties: { id: 'soma', name: 'SoMa', kind: 'zone', detail: '19 min average · 538 orders today' }, geometry: { type: 'Polygon', coordinates: [[[-122.4155, 37.7705], [-122.3905, 37.7745], [-122.3935, 37.7895], [-122.4135, 37.7845], [-122.4155, 37.7705]]] } },
    { type: 'Feature', properties: { id: 'pac-heights', name: 'Pacific Heights', kind: 'zone', detail: '28 min average · 236 orders today' }, geometry: { type: 'Polygon', coordinates: box(-122.4485, 37.7855, -122.4215, 37.8025, 0.0015) } },
    { type: 'Feature', properties: { id: 'sunset', name: 'Outer Sunset', kind: 'planned', detail: 'Opens in March' }, geometry: { type: 'Polygon', coordinates: box(-122.5085, 37.7455, -122.4735, 37.7645, 0.002) } },
    { type: 'Feature', properties: { id: 'corridor', name: 'Mission → Pacific Heights', kind: 'route', detail: `${(R.fastest.distance / 1000).toFixed(1)} km · ${Math.round(R.fastest.duration / 60)} min` }, geometry: { type: 'LineString', coordinates: R.fastest.coords } },
    { type: 'Feature', properties: { id: 'alt', name: 'Divisadero run', kind: 'route', detail: `${(R.alt2.distance / 1000).toFixed(1)} km · ${Math.round(R.alt2.duration / 60)} min` }, geometry: { type: 'LineString', coordinates: R.alt2.coords } },
    { type: 'Feature', properties: { id: 'hub-mission', name: 'Mission hub', kind: 'hub', detail: '18 couriers on shift' }, geometry: { type: 'Point', coordinates: [-122.4183, 37.7599] } },
    { type: 'Feature', properties: { id: 'hub-soma', name: 'SoMa hub', kind: 'hub', detail: '24 couriers on shift' }, geometry: { type: 'Point', coordinates: [-122.4021, 37.7786] } },
    { type: 'Feature', properties: { id: 'hub-fillmore', name: 'Fillmore hub', kind: 'hub', detail: '11 couriers on shift' }, geometry: { type: 'Point', coordinates: [-122.4337, 37.7929] } },
  ],
}

// ---------------------------------------------------------------- Map blocks

// Analytics map: where today's visitors come from, and on what.
export const visitorCountries: BarListItem[] = [
  { label: 'United States', value: 4120 }, { label: 'United Kingdom', value: 1630 }, { label: 'Germany', value: 1210 },
  { label: 'India', value: 1180 }, { label: 'Japan', value: 940 }, { label: 'Brazil', value: 610 },
]
export const visitorDevices: DonutDatum[] = [{ label: 'Desktop', value: 58 }, { label: 'Mobile', value: 36 }, { label: 'Tablet', value: 6 }]
export const visitorFigures: VisitorFigure[] = [
  { id: 'now', label: 'Online now', value: 1142, previous: 1018, points: [820, 860, 910, 880, 960, 1010, 1080, 1142] },
  { id: 'views', label: 'Page views today', value: 48210, previous: 45120, points: [31, 33, 36, 35, 40, 42, 45, 48] },
  { id: 'session', label: 'Avg. session (s)', value: 184, previous: 191, points: [196, 194, 190, 192, 188, 186, 185, 184] },
]

// Uptime monitor: edge locations and the last 90 days of each.
const history = (seed: number, bad: number[] = []): ('up' | 'degraded' | 'down')[] =>
  Array.from({ length: 90 }, (_, i) => (bad.includes(i) ? (i % 2 ? 'down' : 'degraded') : (i * 7 + seed) % 41 === 0 ? 'degraded' : 'up'))
export const edgeRegions: EdgeRegion[] = [
  { id: 'sfo', label: 'San Francisco', lng: -122.42, lat: 37.77, health: 'up', latency: 18, uptime: 99.99, days: history(1) },
  { id: 'iad', label: 'Washington', lng: -77.04, lat: 38.9, health: 'up', latency: 22, uptime: 99.98, days: history(5) },
  { id: 'gru', label: 'São Paulo', lng: -46.63, lat: -23.55, health: 'degraded', latency: 148, uptime: 99.62, days: history(3, [84, 86, 87, 89]) },
  { id: 'lhr', label: 'London', lng: -0.13, lat: 51.51, health: 'up', latency: 24, uptime: 99.99, days: history(9) },
  { id: 'fra', label: 'Frankfurt', lng: 8.68, lat: 50.11, health: 'up', latency: 27, uptime: 99.97, days: history(2) },
  { id: 'jnb', label: 'Johannesburg', lng: 28.05, lat: -26.2, health: 'down', latency: 0, uptime: 98.71, days: history(4, [60, 61, 88, 89]) },
  { id: 'bom', label: 'Mumbai', lng: 72.88, lat: 19.08, health: 'up', latency: 41, uptime: 99.95, days: history(6) },
  { id: 'sin', label: 'Singapore', lng: 103.82, lat: 1.35, health: 'up', latency: 33, uptime: 99.98, days: history(8) },
  { id: 'nrt', label: 'Tokyo', lng: 139.69, lat: 35.69, health: 'degraded', latency: 96, uptime: 99.81, days: history(7, [89]) },
  { id: 'syd', label: 'Sydney', lng: 151.21, lat: -33.87, health: 'up', latency: 38, uptime: 99.96, days: history(10) },
]

// Choropleth report: three metrics by country (world-atlas names).
const SALES: Record<string, [number, number, number]> = {
  'United States of America': [4820, 31200, 12], Canada: [610, 4100, 9], Mexico: [290, 2300, 21], Brazil: [540, 4700, 26], Argentina: [180, 1500, 14],
  'United Kingdom': [1320, 9100, 7], France: [880, 6400, 6], Germany: [1260, 8700, 8], Spain: [470, 3600, 11], Italy: [520, 3900, 5], Netherlands: [410, 2800, 10],
  Sweden: [260, 1700, 4], Poland: [230, 2100, 18], Turkey: [190, 1900, 23], Russia: [150, 1600, -6], 'South Africa': [140, 1100, 15], Nigeria: [90, 1200, 34],
  Egypt: [80, 900, 19], India: [780, 9800, 31], China: [960, 8800, 3], Japan: [1050, 6900, 2], 'South Korea': [470, 3300, 9], Indonesia: [260, 3100, 28],
  Australia: [690, 4200, 6], 'Saudi Arabia': [220, 1300, 17], Vietnam: [120, 1600, 36], Philippines: [110, 1500, 24], Colombia: [130, 1200, 20],
}
const metric = (i: number) => Object.entries(SALES).map(([id, v]) => ({ id, value: v[i] }))
export const countryMetrics: MapMetric[] = [
  { id: 'revenue', label: 'Revenue', data: metric(0), format: { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 }, tint: 'var(--us-chart-1)' },
  { id: 'orders', label: 'Orders', data: metric(1), format: { notation: 'compact', maximumFractionDigits: 1 }, tint: 'var(--us-chart-5)' },
  { id: 'growth', label: 'Growth', data: metric(2), format: { style: 'percent', maximumFractionDigits: 0 }, tint: 'var(--us-chart-2)' },
].map((m) => (m.id === 'growth' ? { ...m, data: m.data.map((d) => ({ ...d, value: d.value / 100 })) } : m))

// Delivery tracker: one courier's route and the order in the bag.
export const courierRoute: MapRoute = deliveryRoutes[0]
export const deliveryOrder: DeliveryOrder = {
  id: '4821', place: 'Mission Kitchen', address: '2400 Pacific Ave, Apt 3', courier: 'Sam Ortiz', vehicle: 'E-bike · 4.9 rating', photo: who('Sam Ortiz', 96),
  items: [{ id: 'bowl', label: 'Green curry bowl', value: '× 2' }, { id: 'rolls', label: 'Summer rolls', value: '× 1' }, { id: 'tea', label: 'Iced lemongrass tea', value: '× 2' }],
  total: '$42.60',
}

// Logistics network: the lower 48 states, freight hubs and the lanes between them.
const usa = features(worldAtlas).find((f) => f.properties?.name === 'United States of America')
const lower48 = usa && usa.geometry.type === 'MultiPolygon'
  ? usa.geometry.coordinates.filter((poly) => poly[0].every(([x, y]) => x > -128 && y < 50))
  : []
export const usLand: GeoInput = { type: 'FeatureCollection', features: [{ type: 'Feature', id: 'usa', properties: { name: 'United States' }, geometry: { type: 'MultiPolygon', coordinates: lower48 } }] } as unknown as GeoInput
export const usHubs: MapPoint[] = [
  { id: 'lax', label: 'Los Angeles', lng: -118.24, lat: 34.05 }, { id: 'sea', label: 'Seattle', lng: -122.33, lat: 47.61 },
  { id: 'den', label: 'Denver', lng: -104.99, lat: 39.74 }, { id: 'dfw', label: 'Dallas', lng: -96.8, lat: 32.78 },
  { id: 'chi', label: 'Chicago', lng: -87.63, lat: 41.88 }, { id: 'atl', label: 'Atlanta', lng: -84.39, lat: 33.75 },
  { id: 'mem', label: 'Memphis', lng: -90.05, lat: 35.15 }, { id: 'nyc', label: 'New York', lng: -74.0, lat: 40.71 },
]
export const usLanes: MapFlow[] = [
  { from: 'lax', to: 'dfw', value: 1840 }, { from: 'lax', to: 'chi', value: 1310 }, { from: 'sea', to: 'chi', value: 620 }, { from: 'sea', to: 'lax', value: 540 },
  { from: 'den', to: 'chi', value: 480 }, { from: 'dfw', to: 'atl', value: 1120 }, { from: 'mem', to: 'nyc', value: 1560 }, { from: 'mem', to: 'chi', value: 990 },
  { from: 'chi', to: 'nyc', value: 1720 }, { from: 'atl', to: 'nyc', value: 1380 }, { from: 'dfw', to: 'mem', value: 860 },
]
export const networkFigures: NetworkFigure[] = [
  { id: 'shipments', label: 'Shipments', value: '12,420', note: '+6.2% on last week' },
  { id: 'ontime', label: 'On time', value: '96.4%', note: 'Target 95%' },
  { id: 'trucks', label: 'Trucks on the road', value: '318' },
]

// Community globe: members, their cities and their offsets from UTC.
export const communityMembers: CommunityMember[] = [
  { id: 'ada', name: 'Ada Lovelace', city: 'London', lng: -0.13, lat: 51.51, utcOffset: 0, role: 'Maintainer', photo: who('Ada Lovelace', 96) },
  { id: 'maya', name: 'Maya Chen', city: 'San Francisco', lng: -122.42, lat: 37.77, utcOffset: -8, role: 'Design', photo: who('Maya Chen', 96) },
  { id: 'jonas', name: 'Jonas Weber', city: 'Berlin', lng: 13.4, lat: 52.52, utcOffset: 1, role: 'Core', photo: who('Jonas Weber', 96) },
  { id: 'priya', name: 'Priya Nair', city: 'Bengaluru', lng: 77.59, lat: 12.97, utcOffset: 5.5, role: 'Docs', photo: who('Priya Nair', 96) },
  { id: 'kofi', name: 'Kofi Mensah', city: 'Accra', lng: -0.19, lat: 5.6, utcOffset: 0, role: 'Community', photo: who('Kofi Mensah', 96) },
  { id: 'aiko', name: 'Aiko Tanaka', city: 'Tokyo', lng: 139.69, lat: 35.69, utcOffset: 9, role: 'Core', photo: who('Aiko Tanaka', 96) },
  { id: 'tomas', name: 'Tomás Rivera', city: 'Mexico City', lng: -99.13, lat: 19.43, utcOffset: -6, role: 'Examples', photo: who('Tomás Rivera', 96) },
  { id: 'elena', name: 'Elena Rossi', city: 'Milan', lng: 9.19, lat: 45.46, utcOffset: 1, role: 'Design', photo: who('Elena Rossi', 96) },
  { id: 'ava', name: 'Ava Lim', city: 'Singapore', lng: 103.82, lat: 1.35, utcOffset: 8, role: 'Testing', photo: who('Ava Lim', 96) },
  { id: 'aisha', name: 'Aisha Bello', city: 'Lagos', lng: 3.38, lat: 6.52, utcOffset: 1, role: 'Community', photo: who('Aisha Bello', 96) },
  { id: 'leo', name: 'Leo Martin', city: 'Sydney', lng: 151.21, lat: -33.87, utcOffset: 11, role: 'Core', photo: who('Leo Martin', 96) },
  { id: 'hana', name: 'Hana Sato', city: 'São Paulo', lng: -46.63, lat: -23.55, utcOffset: -3, role: 'Docs', photo: who('Hana Sato', 96) },
]

// Store locator: the cafés, with opening hours.
const HOURS: Record<string, [number, number, string[]]> = {
  ritual: [7, 19, ['Espresso', 'Seating']], sightglass: [7.5, 18, ['Roastery', 'Pastries']], 'saint-frank': [7, 17, ['Pour-over']],
  andytown: [6.5, 16, ['Beach walk', 'Pastries']], 'four-barrel': [7, 20, ['Espresso', 'Seating']], 'wrecking-ball': [7, 15, ['Espresso']], flywheel: [7, 18, ['Roastery', 'Seating']],
}
export const coffeeStores: StoreLocation[] = cafes.map((c) => ({ id: c.id, name: c.label, address: c.detail?.split(' · ')[0] ?? '', lng: c.lng, lat: c.lat, opens: HOURS[c.id][0], closes: HOURS[c.id][1], tags: HOURS[c.id][2] }))
