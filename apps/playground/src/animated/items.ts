import type { SwipeDeckItem } from '@uiverse/core/swipe-deck'

export const trips: SwipeDeckItem[] = [
  { id: 'kyoto', title: 'Kyoto', subtitle: 'Temples and tea houses', color: 'oklch(0.62 0.17 25)' },
  { id: 'lisbon', title: 'Lisbon', subtitle: 'Tiles, trams, pastéis', color: 'oklch(0.6 0.14 230)' },
  { id: 'marrakesh', title: 'Marrakesh', subtitle: 'Souks and riads', color: 'oklch(0.66 0.15 60)' },
  { id: 'reykjavik', title: 'Reykjavík', subtitle: 'Hot springs, long light', color: 'oklch(0.58 0.12 190)' },
  { id: 'oaxaca', title: 'Oaxaca', subtitle: 'Mole and mezcal', color: 'oklch(0.55 0.17 330)' },
]

export const describe = (e: { item: SwipeDeckItem; dir: 1 | -1 }) => `${e.dir > 0 ? 'Liked' : 'Passed on'} ${e.item.title}`

import type { LightboxItem } from '@uiverse/core/lightbox'

export const photos: LightboxItem[] = [
  { id: 'dunes', title: 'Dunes at dawn', color: 'oklch(0.72 0.13 65)' },
  { id: 'fjord', title: 'Fjord', color: 'oklch(0.55 0.1 220)' },
  { id: 'moss', title: 'Moss forest', color: 'oklch(0.58 0.12 145)' },
  { id: 'lava', title: 'Lava field', color: 'oklch(0.5 0.17 30)' },
  { id: 'glacier', title: 'Glacier', color: 'oklch(0.78 0.07 210)' },
  { id: 'lavender', title: 'Lavender rows', color: 'oklch(0.6 0.13 300)' },
]

export const SNAPS = [0, 0.4, 0.92]
export const tracks = Array.from({ length: 14 }, (_, i) => `Track ${i + 1}`)
export const snapName = (snap: number) => ['Closed', 'Half open', 'Fully open'][snap]
