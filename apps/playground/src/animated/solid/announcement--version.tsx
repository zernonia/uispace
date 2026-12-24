// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Announcement } from '@registry/solid/announcement'

export function Example() {
  return (
    <div class="demo-scene scene-photo scene-photo-dusk scene-announce">
      <Announcement tag={<span>v2.0</span>}><span>Solid and Angular adapters</span></Announcement>
      <b class="scene-title">Plan less, see more</b><p class="scene-text">Trips put together by people who live there.</p>
    </div>
  )
}
