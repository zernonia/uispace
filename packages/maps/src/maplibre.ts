// MapLibre, for the tile maps. maplibre-gl 5 ships as one UMD file: through a bundler its exports
// are named, but Node on its own (a server render that leaves dependencies to Node, as SvelteKit
// does) only sees `default`, and a named import fails to link there. Reading both ways keeps the
// tile maps importable on the server; they only build a map in the browser.
import * as ns from 'maplibre-gl'

type MapLibreGL = typeof ns

/** The maplibre-gl module, however it was loaded. */
export const maplibre = (): MapLibreGL => ((ns as unknown as { default?: MapLibreGL }).default ?? ns)
