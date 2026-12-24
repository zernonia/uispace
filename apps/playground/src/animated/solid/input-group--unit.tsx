// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { InputGroup } from '@registry/solid/input-group'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Canvas width</small>
      <InputGroup placeholder={'1200'} type={'number'} onValueChange={(e) => log(`Width: ${e.value}px`)} suffix={<span>px</span>} />
      <p class="scene-hint">Between 320 and 3840 pixels.</p>
    </div>
  )
}
