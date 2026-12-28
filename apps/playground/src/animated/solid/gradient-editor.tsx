// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { GradientEditor } from '@registry/solid/gradient-editor'
import { useLog } from '../../components/solid/log'
import { duskGradient } from '../items'

export function Example() {
  const log = useLog()
  return (
    <GradientEditor value={duskGradient} label={'Dusk'} onChange={(e) => log(e.css)} />
  )
}
