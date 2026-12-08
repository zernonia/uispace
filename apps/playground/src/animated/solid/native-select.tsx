// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { NativeSelect } from '@registry/solid/native-select'
import { useLog } from '../../components/solid/log'
import { selectOptions } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">New project</small><b>Which framework do you use?</b>
      <NativeSelect options={selectOptions} placeholder={'Framework'} onValueChange={(e) => log(`Picked ${e.value}`)} />
      <p class="scene-hint">We copy the components in that framework’s idiom.</p>
    </div>
  )
}
