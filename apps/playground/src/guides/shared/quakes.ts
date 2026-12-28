import type { MapPoint } from '@uispace/maps/heatmap-map'

// Every earthquake of magnitude 2.5 and up in the past week, from the US Geological Survey.
const FEED = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.geojson'

export async function loadQuakes(): Promise<MapPoint[]> {
  const response = await fetch(FEED)
  if (!response.ok) throw new Error('The earthquake feed did not answer.')
  const { features } = await response.json()
  return features.map(({ id, geometry, properties }: any) => ({
    id,
    label: properties.place,
    lng: geometry.coordinates[0],
    lat: geometry.coordinates[1],
    value: properties.mag,
  }))
}

/** Magnitudes read as 4.6, not 5. */
export const magnitude = { minimumFractionDigits: 1, maximumFractionDigits: 1 }
