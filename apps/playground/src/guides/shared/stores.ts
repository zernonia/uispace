import type { StoreLocation } from '@uispace/maps/blocks/store-locator'

// Yours come from a database or a JSON file. Hours are numbers: 7.5 is 7:30.
export const stores: StoreLocation[] = [
  { id: 'baixa', name: 'Baixa', address: 'Rua Augusta 120', lng: -9.1372, lat: 38.7107, opens: 8, closes: 19, tags: ['Wifi'] },
  { id: 'chiado', name: 'Chiado', address: 'Rua Garrett 42', lng: -9.1412, lat: 38.7106, opens: 7.5, closes: 20, tags: ['Terrace'] },
  { id: 'alfama', name: 'Alfama', address: 'Rua dos Remédios 9', lng: -9.1262, lat: 38.7131, opens: 9, closes: 18 },
  { id: 'principe-real', name: 'Príncipe Real', address: 'Rua da Escola Politécnica 60', lng: -9.1502, lat: 38.7173, opens: 8, closes: 22, tags: ['Terrace', 'Wifi'] },
  { id: 'belem', name: 'Belém', address: 'Rua de Belém 88', lng: -9.2004, lat: 38.6975, opens: 8, closes: 20 },
]

/** Asks the browser where the visitor is. They can say no. */
export const whereAmI = () => new Promise<GeolocationCoordinates>((resolve, reject) => navigator.geolocation.getCurrentPosition((at) => resolve(at.coords), reject))

/** The stores with the nearest first, each saying how far it is. */
export function nearest(all: StoreLocation[], here: { latitude: number; longitude: number }) {
  const rad = Math.PI / 180
  const km = (s: StoreLocation) => {
    const dLat = (s.lat - here.latitude) * rad
    const dLng = (s.lng - here.longitude) * rad
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(here.latitude * rad) * Math.cos(s.lat * rad) * Math.sin(dLng / 2) ** 2
    return 12742 * Math.asin(Math.sqrt(a))
  }
  return all
    .map((s) => ({ store: s, km: km(s) }))
    .sort((a, b) => a.km - b.km)
    .map(({ store, km }) => ({ ...store, address: `${store.address} · ${km.toFixed(1)} km` }))
}
