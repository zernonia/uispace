// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Tour } from '@registry/solid/tour'
import { useLog } from '../../components/solid/log'
import { tourSteps } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Tour steps={tourSteps} onFinish={(e) => log(e.completed ? 'Tour finished' : 'Tour skipped')}><div class="tour-demo"><span class="tour-demo-logo">◆</span><span class="tour-demo-search">Search…</span><button class="tour-demo-new" type="button">+ New</button><span class="tour-demo-avatar" data-who="ada"></span><span class="tour-demo-grid"><i></i><i></i><i></i></span></div></Tour>
  )
}
