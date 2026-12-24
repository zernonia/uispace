/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TourStart, TourPopup, TourTitle, TourDescription, TourActions, TourCount, TourSkip, TourBack, TourNext, TourRoot } from '@registry/react/tour-parts'
import { useLog } from '../../components/react/log'
import { tourSteps } from '../items'

export function Example() {
  const log = useLog()
  return (
    <TourRoot steps={tourSteps} onFinish={(e) => log(e.completed ? 'Tour finished' : 'Tour skipped')}>
      <div className="tour-demo"><span className="tour-demo-logo">◆</span><span className="tour-demo-search">Search…</span><button className="tour-demo-new" type="button">+ New</button><span className="tour-demo-avatar" data-who="ada"></span><span className="tour-demo-grid"><i></i><i></i><i></i></span></div>
      <TourStart>Show me around</TourStart>
      <TourPopup>
        <TourTitle />
        <TourDescription />
        <TourActions>
          <TourCount />
          <TourSkip />
          <TourBack />
          <TourNext>Continue</TourNext>
        </TourActions>
      </TourPopup>
    </TourRoot>
  )
}
