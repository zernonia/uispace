// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CurveEditor } from '@registry/solid/curve-editor'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <CurveEditor mode={'bezier'} duration={480} label={'Menu opens'} bezier={[0.34, 1.56, 0.64, 1]} onChange={(e) => log(e.mode === 'spring' ? `${e.duration}ms, ${Math.round(e.bounce * 100)}% bounce` : e.css)} />
  )
}
