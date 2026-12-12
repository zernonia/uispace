// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AnalyticsMap } from '@registry/solid/analytics-map'
import { useLog } from '../../components/solid/log'
import { worldLand, liveVisitors, visitorCountries, visitorDevices, visitorFigures } from '../items'

export function Example() {
  const log = useLog()
  return (
    <AnalyticsMap heading={'Who’s on the site'} subheading={'Live visitors, where they are and what they use.'} geo={worldLand} visitors={liveVisitors} countries={visitorCountries} devices={visitorDevices} figures={visitorFigures} onVisit={(e) => log(`Visitor in ${e.id}`)} />
  )
}
