# @uispace/maps

The map controllers behind uispace's map components and map blocks, kept out of `@uispace/core` so an app without maps never installs d3-geo or TopoJSON.

- **Drawn maps** (choropleth, flow, globe, dot): project TopoJSON or GeoJSON with d3-geo.
- **Tile maps** (tile, route, cluster, GeoJSON, heatmap): MapLibre 5 on CARTO basemaps. `maplibre-gl` is an optional peer: install it only for these.
- **Map blocks** (analytics map, store locator, delivery tracker and the rest): `@uispace/maps/blocks/<slug>`.

Part of [uispace](https://uispace.dev): every component, every framework.

## Install

```bash
pnpm add @uispace/maps @uispace/core @uispace/theme animejs @ui-sdk/core
pnpm add maplibre-gl@5   # only for the tile maps
```

You rarely import it directly: add a map with the shadcn CLI (or copy it from the docs) and its file imports the controller it needs, for example `@uispace/maps/choropleth-map`.

## Docs

The docs for coding agents ship in `@uispace/core` (`node_modules/@uispace/core/docs`). Components, live previews and code for every framework: https://uispace.dev/c/choropleth-map/

## Licence

MIT
