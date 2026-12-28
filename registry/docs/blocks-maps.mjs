// Docs for the map blocks: sections built from the maps and other uispace components (see
// blocks.mjs for the shape).
const RESPONSIVE = ['How does it adapt to small screens?', 'The block is a CSS container and its panels use container queries, so it follows the space it is given rather than the window. The map and its side panel stack on narrow screens.']
const CONTENT = ['How do I change the content?', 'Pass your own props. Every place, number and word comes from props, so the copied file stays a template you fill.']
const PARTS = ['Can I use the parts on their own?', 'Yes. The map and every panel are uispace components you can install by themselves; the block only wires them together and keeps the state they share.']
const TILES = ['Does it need an API key?', 'No. The street map is MapLibre on CARTO’s free basemaps; add `maplibre-gl` (version 5). Pass your own style URL to the map for heavy production traffic.']
const b = (doc, tiles = false) => ({ ...doc, faq: [...(doc.faq ?? []), ...(tiles ? [TILES] : []), PARTS, CONTENT, RESPONSIVE] })
const HEAD = { heading: ["''", 'The section heading; the header is hidden when it is empty.'], subheading: ["''", 'A line under the heading.'] }
const RM = 'Under reduced motion the panels appear at once and the maps stop their animations.'

export default {
  'analytics-map': b({
    intro: ['Live analytics around a dot map of the world: headline figures in stat cards, visitors glowing where they are, the top countries and the split by device.', 'While it is live, a visitor arrives every few seconds: their city flashes on the map and the first figure counts up. Turn `live` off to show a still snapshot.'],
    a11y: ['The map keeps its own label and keyboard walk through the places; the figures, countries and devices are real text beside it.', 'The live badge says Live or Paused in words; new visitors don’t interrupt a screen reader.', RM],
    props: { ...HEAD, geo: ['', 'The land, as TopoJSON or GeoJSON (`world-atlas/land-110m.json`).'], visitors: ['', 'Places with a `value`: where visitors are now.'], countries: ['', 'Top countries for the bar list: `{ label, value }`.'], devices: ['', 'The device split for the donut: `{ label, value }`.'], figures: ['', 'Headline figures: `id`, `label`, `value`, and optional `previous` and `points` for the stat cards.'], live: ['true', 'A visitor arrives every few seconds while true.'] },
    events: { visit: 'When a visitor arrives, with the place’s `id`.' },
    pairs: ['analytics-card', 'dashboard-overview'],
    related: ['dot-map', 'stat-card', 'bar-list', 'donut-chart'],
  }),
  'analytics-card': b({
    intro: ['A compact card for one number that matters: its value, the change against last period, and a small dot map of where it comes from.', 'Drop several into a dashboard row; each is a self-contained card.'],
    a11y: ['The change is shown as an arrow-less percentage and read out in words (“Up 11.4% on last week”).', 'The map is a labelled image; the places it shows are counted in the line under the value.'],
    props: { label: ["'Active users'", 'What the number is.'], value: ['', 'The number.'], previous: ['', 'Last period’s value, for the change.'], period: ["''", 'What the change compares with, e.g. “last week”.'], geo: ['', 'The land, as TopoJSON or GeoJSON.'], points: ['', 'Places with a `value`.'] },
    events: {},
    pairs: ['analytics-map', 'stat-card'],
    related: ['stat-card', 'dot-map', 'stats-cards'],
  }),
  'uptime-monitor': b({
    intro: ['A status page as a map: every edge location is a pin coloured by its health, beside a list with each one’s latency and uptime, and an overall status on top.', 'Choose a location on the map or in the list: both open it, and the history underneath shows that location’s last 90 days.'],
    a11y: ['The list is a column of buttons with `aria-pressed`, each naming the location and its health in words, so colour is never the only signal.', 'The overall status is the Status component, with its label. The map markers are named buttons too.', RM],
    props: { ...HEAD, regions: ['', 'Locations: `id`, `label`, `lng`, `lat`, `health` (`up`, `degraded` or `down`), `latency` (ms), `uptime` (%) and optional `days` for the history bars.'], selected: ['', 'The location open at first.'] },
    events: { select: 'When a location is chosen, with its `id`.' },
    pairs: ['status-page', 'dashboard-uptime'],
    related: ['tile-map', 'uptime-bars', 'status', 'status-page'],
  }, true),
  'choropleth-report': b({
    intro: ['One metric by country on a choropleth, with tabs to switch the metric (revenue, orders, growth…) and the leading countries ranked beside the map.', 'Switching the metric refills the map in that metric’s colour and re-ranks the list; the line beside the tabs names the leader.'],
    a11y: ['The metric switch is the pill tabs’ tab list. The map keeps its keyboard walk and tooltip; the ranking repeats the top countries as text.', RM],
    props: { ...HEAD, geo: ['', 'Countries as TopoJSON or GeoJSON (world-atlas works as is).'], metrics: ['', 'Metrics: `id`, `label`, `data` (`{ id, value }` by country name), and optional `format` and `tint`.'], metric: ['first metric', 'The metric shown first.'], top: ['6', 'How many countries the ranking shows.'] },
    events: { metricChange: 'When the metric changes, with its `id`.' },
    pairs: ['dashboard-overview', 'analytics-map'],
    related: ['choropleth-map', 'bar-list', 'pill-tabs'],
  }),
  'quake-watch': b({
    intro: ['A heatmap of events that cluster, on a globe: earthquakes here, but anything with a place and a magnitude works. A filter thins the heat to the stronger ones, and the strongest are listed beside the map.', 'Zoom into the globe and the heat gives way to the events themselves; a click opens one.'],
    a11y: ['The filter is the toggle group, with each step named; the count of what shows is beside it.', 'The strongest events are a ranked list in text, with where they were.', RM],
    props: { ...HEAD, points: ['', 'Events: `id`, `label`, `lng`, `lat` and a `value` (the magnitude).'], label: ["'Earthquakes'", 'What the events are.'], thresholds: ['[5, 6]', 'The filter’s steps, after All.'], minimum: ['0', 'The step chosen at first.'] },
    events: { filter: 'When the filter changes, with its `minimum`.' },
    pairs: ['cluster-map', 'analytics-map'],
    related: ['heatmap-map', 'toggle-group', 'bar-list'],
  }, true),
  'delivery-tracker': b({
    intro: ['An order on its way. Press play on the route map and the courier travels the route, the time and distance left counting down, while the panel beside it shows the order’s steps, the courier and what is in the bag.', 'When the courier arrives, the status turns to Delivered and the last step completes.'],
    a11y: ['The status line is a polite live region, so “Delivered” is announced. The steps are the Steps component, with the current one marked.', 'The route map’s play button and progress are labelled.', RM],
    props: { ...HEAD, route: ['', 'The courier’s route: `id`, `label`, `coords`, and `distance` (m) and `duration` (s).'], stops: ['', 'Pickup and drop-off pins.'], order: ['', 'The order: `id`, `place`, `address`, `courier`, `vehicle`, `photo`, `items` (for the data list) and `total`.'] },
    events: { delivered: 'When the courier arrives, with the order’s `id`.' },
    pairs: ['order-summary', 'checkout-summary'],
    related: ['route-map', 'steps', 'data-list'],
  }, true),
  'logistics-network': b({
    intro: ['A freight network on a flow map of one country: each lane between hubs is an arc as thick as its volume, with a light running along it. The sidebar holds the week’s figures and the busiest lanes.', 'Pointing at a hub lights its lanes and totals them.'],
    a11y: ['The map keeps its label listing every lane and its keyboard walk through the hubs; the figures are a description list and the busiest lanes a ranked list.', RM],
    props: { ...HEAD, geo: ['', 'The country or region as TopoJSON or GeoJSON; the map fits it.'], hubs: ['', 'Hubs: `id`, `label`, `lng`, `lat`.'], lanes: ['', 'Lanes: `from`, `to` (hub ids) and `value`.'], figures: ['', 'Figures: `id`, `label`, `value` and an optional `note`.'], unit: ["'Shipments'", 'What the volumes count.'] },
    events: {},
    pairs: ['dashboard-overview', 'stats-cards'],
    related: ['flow-map', 'bar-list', 'globe-map'],
  }),
  'community-globe': b({
    intro: ['A community on a turning globe: every member is a place on it, and the list beside it gives each one’s city and local time, awake or asleep.', '“Awake now” keeps only the members for whom it is daytime; choosing a member turns the globe to face them. The local times move on with the clock.'],
    a11y: ['Members are buttons with `aria-pressed`, each read as name, city, local time and awake or asleep.', '“Awake now” is a toggle button with `aria-pressed`. The globe keeps its label and arrow keys.', RM],
    props: { ...HEAD, geo: ['', 'Countries or land as TopoJSON or GeoJSON.'], members: ['', 'Members: `id`, `name`, `city`, `lng`, `lat`, `utcOffset` (hours), and optional `role` and `photo`.'], awakeOnly: ['false', 'Start with only the members in daytime.'] },
    events: { select: 'When a member is chosen, with their `id`.' },
    pairs: ['team-members', 'project-team'],
    related: ['globe-map', 'team-grid', 'avatar-stack'],
  }),
  'store-locator': b({
    intro: ['A store finder: search by name, street or what a store offers, and the list and the map narrow together. Choose a store in the list or on the map and both follow.', 'Each store says whether it is open now, from its hours and the visitor’s clock.'],
    a11y: ['The search is a labelled search field; the count of matches is a status line, so it is announced as you type.', 'Stores are buttons with `aria-pressed`; open or closed is written, not only coloured. The map markers are named buttons.', RM],
    props: { ...HEAD, stores: ['', 'Stores: `id`, `name`, `address`, `lng`, `lat`, `opens` and `closes` (hours, 7.5 = 7:30), and optional `tags`.'], query: ["''", 'A search to start with.'], selected: ['', 'The store open at first.'] },
    events: { select: 'When a store is chosen, with its `id`.' },
    faq: [['Can it show the nearest store first?', 'Yes. The list keeps the order you pass, so sort `stores` by distance from the visitor. [How to build a store locator](/guides/store-locator/) does it with the browser’s location.'], ['Does it look up a postcode?', 'No. The search matches the names, addresses and tags of the stores you pass. Turn a postcode into coordinates on your server, then sort by distance.']],
    pairs: ['contact-split', 'events-list'],
    related: ['tile-map', 'input-group', 'data-list'],
  }, true),
}
