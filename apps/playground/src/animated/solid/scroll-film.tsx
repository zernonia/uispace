// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ScrollFilm } from '@registry/solid/scroll-film'
import { lensFrames, lensCaptions } from '../items'

export function Example() {
  return (
    <div class="demo-scene scene-scroll scene-film" role="region" aria-label="Scroll here" tabindex="0">
      <ScrollFilm frames={lensFrames} captions={lensCaptions} screens={5} label={'A camera lens turning, coming apart and closing again'} />
    </div>
  )
}
