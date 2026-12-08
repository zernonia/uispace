// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SignaturePad } from '@registry/solid/signature-pad'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-doc">
      <p class="scene-text"><b>Freelance agreement</b> I accept the scope, the fee of $4,800 and the dates above.</p>
      <SignaturePad onChange={(e) => log(e.empty ? 'Cleared' : 'Signed')} />
      <p class="scene-hint">Sign with a mouse, a finger or a pen</p>
    </div>
  )
}
