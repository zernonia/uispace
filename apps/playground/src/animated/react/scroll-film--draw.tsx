/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ScrollFilm } from '@registry/react/scroll-film'
import { lensFrames, lensCaptions, paintEvening, eveningCaptions } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-scroll scene-film" role="region" aria-label="Scroll here" tabIndex={0}>
      <ScrollFilm captions={eveningCaptions} screens={4} label={'The sun setting over a harbour town'} draw={paintEvening} />
    </div>
  )
}
