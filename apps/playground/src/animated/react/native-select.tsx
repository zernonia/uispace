/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { NativeSelect } from '@registry/react/native-select'
import { useLog } from '../../components/react/log'
import { selectOptions } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-field">
      <small className="scene-eyebrow">New project</small><b>Which framework do you use?</b>
      <NativeSelect options={selectOptions} placeholder={'Framework'} onValueChange={(e) => log(`Picked ${e.value}`)} />
      <p className="scene-hint">We copy the components in that framework’s idiom.</p>
    </div>
  )
}
