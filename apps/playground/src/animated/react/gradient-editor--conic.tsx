/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { GradientEditor } from '@registry/react/gradient-editor'
import { useLog } from '../../components/react/log'
import { duskGradient, wheelGradient } from '../items'

export function Example() {
  const log = useLog()
  return (
    <GradientEditor value={wheelGradient} label={'Wheel'} onChange={(e) => log(e.css)} />
  )
}
