// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { InputGroup } from '@registry/solid/input-group'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Your site address</small>
      <InputGroup placeholder={'1200'} type={'number'} onValueChange={(e) => log(`Width: ${e.value}px`)} suffix={<span>px</span>} />
      <p class="scene-hint">Lowercase letters, numbers and dashes. You can add your own domain later.</p>
    </div>
  )
}
