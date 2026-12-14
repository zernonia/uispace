// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLogisticsNetwork, type LogisticsNetworkElement } from '@registry/web/logistics-network'
import { usLand, usHubs, usLanes, networkFigures } from '../items'

export function mount(root: HTMLElement) {
  defineLogisticsNetwork()

  const el = document.createElement('us-logistics-network') as LogisticsNetworkElement
  const apply = () => {
    el.heading = 'Freight network'
    el.subheading = 'Shipments between our hubs this week.'
    el.geo = usLand
    el.hubs = usHubs
    el.lanes = usLanes
    el.figures = networkFigures
  }
  apply()


  root.append(el)
}
