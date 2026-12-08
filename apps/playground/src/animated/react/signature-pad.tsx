/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SignaturePad } from '@registry/react/signature-pad'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-doc">
      <p className="scene-text"><b>Freelance agreement</b> I accept the scope, the fee of $4,800 and the dates above.</p>
      <SignaturePad onChange={(e) => log(e.empty ? 'Cleared' : 'Signed')} />
      <p className="scene-hint">Sign with a mouse, a finger or a pen</p>
    </div>
  )
}
