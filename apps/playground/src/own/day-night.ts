import { geoCircle, geoPath } from 'd3-geo'
import { features, featureName, fitWorld, notAntarctica, type GeoInput } from '@uispace/maps/map-kit'

/** Where the sun is overhead: 15° west every hour, and 23° north or south with the seasons. */
export function sunAt(date: Date): [number, number] {
  const day = (date.getTime() - Date.UTC(date.getUTCFullYear(), 0, 0)) / 864e5
  const hours = date.getUTCHours() + date.getUTCMinutes() / 60
  return [(12 - hours) * 15, -23.44 * Math.cos(((day + 10) / 365.25) * 2 * Math.PI)]
}

/** A world map in `root` with the night drawn over it. Call what it gives back with a new time. */
export function dayNight(root: HTMLElement, geo: GeoInput) {
  const countries = features(geo).filter(notAntarctica)
  const world = fitWorld(countries, 'natural-earth', 960)
  root.innerHTML = `<svg viewBox="0 0 960 ${world.height}" role="img" aria-label="Where it is day and night">
    ${countries.map((c) => `<path class="land" d="${world.path(c) ?? ''}"><title>${featureName(c)}</title></path>`).join('')}
    <path class="night" /><circle class="sun" r="9" />
  </svg>`
  const night = root.querySelector('.night')!
  const sun = root.querySelector('.sun')!

  return (date: Date) => {
    const [lng, lat] = sunAt(date)
    // Night is everything within 90° of the point opposite the sun.
    night.setAttribute('d', geoPath(world.projection)(geoCircle().center([lng + 180, -lat]).radius(90)()) ?? '')
    const [x, y] = world.projection([lng, lat])!
    sun.setAttribute('transform', `translate(${x} ${y})`)
  }
}
