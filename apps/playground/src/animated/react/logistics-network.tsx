/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { LogisticsNetwork } from '@registry/react/logistics-network'
import { usLand, usHubs, usLanes, networkFigures } from '../items'

export function Example() {
  return (
    <LogisticsNetwork heading={'Freight network'} subheading={'Shipments between our hubs this week.'} geo={usLand} hubs={usHubs} lanes={usLanes} figures={networkFigures} />
  )
}
