// Docs for the maps (see ui.mjs for the shape). The drawn maps (choropleth, flow, globe, dot)
// take TopoJSON or GeoJSON and project it with d3-geo; the tile maps (tile, route, cluster) are
// MapLibre on CARTO's free basemaps. Shared code: map-kit.ts and tile-kit.ts in packages/core.
const GEO = ['', 'TopoJSON (the `world-atlas` package works as is: `world-atlas/countries-110m.json`) or a GeoJSON FeatureCollection.']
const OBJECT = ["'countries'", 'Which object of a topology to draw; the default is `countries`, else the first one.']
const PROJECTION = ["'equal-earth'", '`equal-earth`, `natural-earth`, `mercator` or `equirectangular`.']
const FORMAT = ['', '`Intl.NumberFormat` options for the values, e.g. `{ maximumFractionDigits: 0 }`.']
const POINTS = ['', 'Places: `id`, `label`, `lng`, `lat` and an optional `value`.']
const STYLE = ['', 'A MapLibre style URL. Leave it out for CARTO’s Positron or Dark Matter, swapped as the page goes light or dark.']
const TILES_FAQ = [
  ['Do the tile maps need an API key?', 'No. They use CARTO’s free basemaps with OpenStreetMap data, credited in the corner. For heavy production traffic, use your own style URL (MapTiler, Stadia, Protomaps…) through `mapStyle`.'],
  ['What do I install?', '`maplibre-gl` (version 5), an optional peer dependency of `@uispace/core`: the drawn maps don’t need it. The theme already carries the few MapLibre styles the map needs.'],
  ['Why doesn’t the wheel zoom the map?', 'So the page can scroll past it. The wheel zooms once the map has been clicked or focused, and the buttons and pinch always do.'],
  ['Can I control the camera or add my own layers?', 'Yes. `viewportChange` reports `{ center, zoom, bearing }` after every move; feed `center` and `zoom` back in to control the camera (a value it is already at starts no move, so there is no loop). `mapLoad` hands you the MapLibre map once, for your own sources, layers and `easeTo` calls.'],
]

export default {
  'choropleth-map': {
    intro: ['A choropleth for values by region: life expectancy, sales or sign-ups by country. Each region is filled in stepped shades of one colour, with a legend of the steps, so similar values read as one band.', 'The shades fade in when the map scrolls into view. Pointing at a region shows its value; a click zooms in on it (the borders stay hairline), and a second click, Escape or the button zooms back out.'],
    a11y: ['The map is a focusable `role="img"` labelled with what it shows and its range. The arrow keys walk the regions west to east with the tooltip, and Enter zooms in on the one shown.', 'Regions without a value are drawn plain and read “no data”.'],
    keys: [['← / →', 'Previous or next region, west to east'], ['Enter', 'Zoom in on the region'], ['Escape', 'Zoom out and hide the tooltip']],
    props: { geo: GEO, data: ['', 'Values: `{ id, value }`, where `id` is a feature’s id or name (world-atlas uses country names like `Brazil`).'], object: OBJECT, projection: PROJECTION, steps: ['5', 'How many shades the range is cut into (2 to 9).'], label: ["'Value'", 'The name of the values, for the legend and label.'], format: FORMAT, tint: ["'var(--us-chart-1)'", 'The colour the shades are made from.'] },
    faq: [['Where does the map come from?', 'Any TopoJSON or GeoJSON. Antarctica is left out of world maps, since it takes a fifth of the space and rarely has data.']],
    pairs: ['card', 'bar-list', 'stats-cards'],
    related: ['dot-map', 'flow-map', 'heatmap-chart', 'treemap-chart'],
  },
  'flow-map': {
    intro: ['A flow map for movement between places: flights, shipments, traffic between regions. Each flow is an arc as thick as its value, bowing the same way so out and back routes don’t overlap, with a light running along it.', 'Pointing at a place lights its routes and totals them; pointing at an arc shows its value. The arcs draw themselves in when the map scrolls into view.'],
    a11y: ['The map is a focusable `role="img"` labelled with every flow. The arrow keys step through the places, lighting each one’s routes with the tooltip.', 'The running lights stop for reduced motion.'],
    keys: [['← / →', 'Previous or next place'], ['Home / End', 'First or last place'], ['Escape', 'Clear']],
    props: { geo: GEO, points: POINTS, flows: ['', 'Flows: `from` and `to` (point ids) and a `value`.'], object: OBJECT, projection: PROJECTION, label: ["'Flow'", 'The name of the values, in the tooltip.'], format: FORMAT },
    pairs: ['card', 'bar-list', 'globe-map'],
    related: ['globe-map', 'route-map', 'dot-map', 'choropleth-map'],
  },
  'globe-map': {
    intro: ['A globe for a world that should feel round: offices, data centres, a network. It turns slowly by itself; drag to spin it and fling to let it coast. Places breathe on its face and hide round the back, and arcs follow great circles with a light running along each.', 'Choosing a place, on the globe or in the list beside it, turns the globe the short way round to face it.'],
    a11y: ['The globe is a focusable `role="img"` labelled with its places; the arrow keys turn it (Shift for bigger steps).', 'The list of places is a column of buttons with `aria-pressed`, so every place can be reached without the globe. The slow turn stops for reduced motion.'],
    keys: [['← → ↑ ↓', 'Turn the globe'], ['Shift + arrows', 'Turn it further'], ['Tab', 'Move through the places']],
    props: { geo: GEO, markers: POINTS, arcs: ['', 'Arcs: `from` and `to`, by marker id.'], object: OBJECT, still: ['false', 'Stops the slow turn.'], speed: ['6', 'Degrees a second for the slow turn.'], format: FORMAT, selected: ['', 'The id of the place to face, chosen from outside: the globe turns to it without a select event.'], list: ['true', 'Shows the list of places beside the globe; turn it off when your own list sits beside it.'] },
    faq: [['Canvas or SVG?', 'Canvas: the globe redraws every frame as it turns, and a canvas does that cheaply. Colours come from the theme and follow light and dark.']],
    pairs: ['card', 'stats-cards', 'flow-map'],
    related: ['flow-map', 'dot-map', 'tile-map', 'choropleth-map'],
  },
  'dot-map': {
    intro: ['A dot map for where things are happening right now: visitors, sign-ups, servers. The land is a grid of dots, places glow on it sized by their value and breathe, and the busiest are listed beside it with bars.', 'When a place grows, or a new one appears, it pops and flashes, so live data reads at a glance.'],
    a11y: ['The map is a focusable `role="img"` labelled with the total; the arrow keys step through the places with the tooltip.', 'The list beside the map carries the same top places as text.'],
    keys: [['← / →', 'Previous or next place'], ['Escape', 'Hide the tooltip']],
    props: { geo: ['', 'TopoJSON or GeoJSON; `world-atlas/land-110m.json` is the lightest.'], points: POINTS, object: OBJECT, projection: PROJECTION, spacing: ['9', 'Distance between dots on a 960-wide map: smaller is denser.'], top: ['5', 'How many places the list shows; 0 hides it.'], label: ["'Total'", 'The name of the total above the list.'], format: FORMAT },
    pairs: ['stat-card', 'bar-list', 'stats-cards'],
    related: ['choropleth-map', 'globe-map', 'cluster-map', 'flow-map'],
  },
  'tile-map': {
    intro: ['A real street map for places to visit: shops, offices, venues. Drag, pinch and turn it; it follows the page into dark mode with a matching basemap.', 'Markers drop in one after another. Choosing one flies to it and opens its card; the buttons zoom, point the map north again (the needle shows which way it faces) and fit every marker in view.'],
    a11y: ['Every marker is a button named after its place, with `aria-pressed` when its card is open; Tab reaches them all.', 'The card is labelled with its place and has a close button; Escape closes it too. The zoom, north and fit buttons are labelled.'],
    keys: [['Tab', 'Move through the markers and buttons'], ['Enter', 'Open a marker’s card'], ['Escape', 'Close the card'], ['+ / −', 'Zoom (MapLibre’s own keys, once the map is focused)']],
    props: { markers: ['', 'Markers: `id`, `label`, `lng`, `lat`, and an optional `detail` line and `color`.'], center: ['', '`[longitude, latitude]`. Leave it out to fit the markers.'], zoom: ['12', 'The zoom level to start at.'], selected: ['', 'The id of the marker whose card is open.'], mapStyle: STYLE },
    faq: TILES_FAQ,
    pairs: ['card', 'data-list', 'product-card'],
    related: ['route-map', 'cluster-map', 'globe-map', 'dot-map'],
  },
  'route-map': {
    intro: ['A route map for trips: deliveries, rides, runs. The chosen route is drawn on top with its alternatives beneath; choose another on the map or in the list, which shows each one’s time and distance and how much longer it is.', 'Play sends a vehicle along the route, turning with the road. The part behind it fades and the time and distance left count down until it arrives.'],
    a11y: ['The routes are buttons with `aria-pressed`, the play button says whether it plays, pauses or plays again, and the time left is announced politely as it changes.', 'The trip’s progress is a `progressbar`. The stops are labelled pins.'],
    keys: [['Tab', 'Move through play and the routes'], ['Enter / Space', 'Play, pause or choose a route']],
    props: { routes: ['', 'Routes: `id`, `label`, `coords` (`[longitude, latitude]` points), and `distance` (metres) and `duration` (seconds) if you have them.'], stops: ['', 'Pins along the way: `id`, `label`, `lng`, `lat`; the last is the destination.'], selected: ['', 'The id of the chosen route (the first by default).'], mapStyle: STYLE, playback: ['14', 'Seconds the vehicle takes for the whole trip.'] },
    faq: [['Where do routes come from?', 'Any routing service: OSRM, Valhalla, Mapbox or Google Directions all return the points as GeoJSON. The demo’s were traced once with OSRM.'], ...TILES_FAQ],
    pairs: ['card', 'steps', 'order-summary'],
    related: ['tile-map', 'flow-map', 'cluster-map', 'globe-map'],
  },
  'cluster-map': {
    intro: ['A cluster map for many points at once: earthquakes, stores, sightings. Points gather into counted bubbles that split apart as you zoom in; a click on a bubble zooms straight to where it splits.', 'Points are coloured by value in three steps with a legend, and a click on one opens its card.'],
    a11y: ['Bubbles are buttons that say how many points they hold; the card is labelled and closes with Escape or its button.', 'The legend gives the count and what each colour means.'],
    keys: [['Tab', 'Move through the bubbles and buttons'], ['Enter', 'Zoom into a bubble'], ['Escape', 'Close the card']],
    props: { points: POINTS, center: ['', '`[longitude, latitude]`. Leave it out to fit the points.'], zoom: ['', 'The zoom level to start at.'], radius: ['50', 'Pixels within which points gather into a bubble.'], label: ["'Points'", 'What the points are, for the count and labels.'], format: FORMAT, mapStyle: STYLE },
    faq: TILES_FAQ,
    pairs: ['card', 'stats-cards', 'data-table'],
    related: ['dot-map', 'tile-map', 'choropleth-map', 'route-map'],
  },
  'geojson-map': {
    intro: ['A GeoJSON map for shapes of your own on a real street map: delivery zones, service areas, routes, sites. Areas, lines and points are drawn in a colour per kind, and the legend shows or hides each kind.', 'Pointing at a shape names it beside the pointer; a click fits the map to the shape and opens its card with its detail.'],
    a11y: ['The legend entries are toggle buttons with `aria-pressed`, named with their kind and how many shapes it has.', 'The card is labelled with its shape and closes with its button or Escape; the zoom and fit buttons are labelled. The shapes themselves are pointer targets, so put anything people must reach in the card text or a list beside the map.'],
    keys: [['Tab', 'Move through the legend and buttons'], ['Enter / Space', 'Show or hide a kind'], ['Escape', 'Close the card']],
    props: { data: ['', 'A GeoJSON `FeatureCollection`. Each feature’s `properties` may carry `id`, `name`, `kind` (its colour and legend entry) and `detail` (the card’s text).'], kinds: ['', 'Labels and colours for the kinds: `{ id, label, color? }`. Without them, each kind gets the next chart colour.'], center: ['', '`[longitude, latitude]`. Leave it out to fit the shapes.'], zoom: ['11', 'The zoom level to start at.'], selected: ['', 'The id of the shape whose card is open.'], mapStyle: STYLE },
    faq: [['Which geometry does it draw?', 'Polygons and multipolygons as filled areas with an outline, line strings as lines, points as dots. Any GeoJSON works: from geojson.io, a PostGIS query or an export from QGIS.'], ...TILES_FAQ],
    pairs: ['card', 'bar-list', 'data-list'],
    related: ['tile-map', 'choropleth-map', 'route-map', 'cluster-map'],
  },
  'heatmap-map': {
    intro: ['A heatmap for where things cluster: earthquakes, rides, sign-ups. Far out, the points melt into heat weighted by their value, on a flat map or a globe; zoom in and the heat fades while the points themselves appear, sized and coloured by value.', 'The legend shows the five heat steps and says what they mean at the current zoom: density far out, values close in. A click on a point opens its card.'],
    a11y: ['The map is a labelled group with the count of points; the legend repeats the count and what the colours mean as text.', 'Points open a labelled card that closes with Escape; the zoom and fit buttons are labelled.'],
    keys: [['Tab', 'Move through the buttons'], ['+ / −', 'Zoom (MapLibre’s own keys, once the map is focused)'], ['Escape', 'Close the card']],
    props: { points: ['', 'Places: `id`, `label`, `lng`, `lat` and a `value` that weights their heat.'], center: ['', '`[longitude, latitude]` to start at.'], zoom: ['1.2', 'The zoom level to start at.'], globe: ['false', 'Draws the map as a globe instead of flat.'], radius: ['18', 'Pixels each point spreads its heat over; it grows as you zoom in.'], label: ["'Points'", 'What the points are, for the count and labels.'], format: FORMAT, mapStyle: STYLE },
    faq: [['What data does the heat map take?', 'A list of points, each with an `id`, a `label`, `lng`, `lat` and a `value` that weights its heat. [How to add a heat map](/guides/heat-map/) loads a live feed into one.'], ['Is there a heatmap for dates instead of places?', 'Yes: the [calendar heatmap](/c/heatmap-chart/) shades a grid of days, like a contribution graph.'], ['Isn’t the heat a gradient?', 'Yes, on purpose: density is continuous, so the heat blends five theme colours (`--us-map-heat-1` to `-5`). The legend shows them as steps.'], ...TILES_FAQ],
    pairs: ['card', 'stats-cards', 'bar-list'],
    related: ['cluster-map', 'dot-map', 'globe-map', 'choropleth-map'],
  },
}
