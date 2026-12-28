// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { GradientEditor } from '@registry/solid/gradient-editor'
import { useLog } from '../../components/solid/log'
import { duskGradient, wheelGradient } from '../items'

export function Example() {
  const log = useLog()
  return (
    <GradientEditor value={wheelGradient} label={'Wheel'} onChange={(e) => log(e.css)} />
  )
}
