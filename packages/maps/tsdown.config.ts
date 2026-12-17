import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/map-kit.ts', 'src/tile-kit.ts', 'src/maplibre.ts', 'src/choropleth-map.ts', 'src/flow-map.ts', 'src/globe-map.ts', 'src/dot-map.ts', 'src/tile-map.ts', 'src/route-map.ts', 'src/cluster-map.ts', 'src/geojson-map.ts', 'src/heatmap-map.ts', 'src/blocks/map-memo.ts', 'src/blocks/analytics-card.ts', 'src/blocks/analytics-map.ts', 'src/blocks/choropleth-report.ts', 'src/blocks/community-globe.ts', 'src/blocks/delivery-tracker.ts', 'src/blocks/logistics-network.ts', 'src/blocks/quake-watch.ts', 'src/blocks/store-locator.ts', 'src/blocks/uptime-monitor.ts'],
  format: 'esm',
  dts: true,
  unbundle: true,
  external: [/^animejs/, /^@ui-sdk\//, /^@uispace\//, /^d3-geo/, /^topojson-client/, /^maplibre-gl/],
})
