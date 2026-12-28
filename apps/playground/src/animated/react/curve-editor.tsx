/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CurveEditor } from '@registry/react/curve-editor'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <CurveEditor mode={'spring'} bounce={0.35} duration={720} label={'Card opens'} onChange={(e) => log(e.mode === 'spring' ? `${e.duration}ms, ${Math.round(e.bounce * 100)}% bounce` : e.css)} />
  )
}
