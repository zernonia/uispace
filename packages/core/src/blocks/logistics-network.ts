// Logistics network: freight between a country's hubs as a flow map, with the network's figures
// and the busiest lanes beside it.
import { define } from '../define'
import type { MapPoint, MapFlow } from '../components/flow-map'
import type { GeoInput } from '../components/map-kit'
import type { BarListItem } from '../components/bar-list'
import { keep } from './map-memo'
export type { MapPoint, MapFlow, GeoInput }

export interface NetworkFigure { id: string; label: string; value: string; note?: string }
type Options = { heading?: string; subheading?: string; geo: GeoInput; hubs: MapPoint[]; lanes: MapFlow[]; figures?: NetworkFigure[]; unit?: string }

export function createLogisticsNetwork(options: Options) {
  const busiest = keep<BarListItem[]>()
  return define(options, {
    props: ['heading', 'subheading', 'geo', 'hubs', 'lanes', 'figures', 'unit'],
    local: {},
    reveal: 0.15,
    view: (p) => {
      const name = (id: string) => (p.hubs ?? []).find((h) => h.id === id)?.label ?? id
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        geo: p.geo, hubs: p.hubs ?? [], lanes: p.lanes ?? [],
        figures: p.figures ?? [],
        unit: p.unit ?? 'Shipments',
        busiest: busiest([p.lanes, p.hubs], () => [...(p.lanes ?? [])].sort((a, b) => b.value - a.value).slice(0, 6).map((l) => ({ label: `${name(l.from)} → ${name(l.to)}`, value: l.value }))),
      }
    },
  })
}
