// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { InputGroup } from '@registry/solid/input-group'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Your site address</small>
      <InputGroup placeholder={'my-site'} onValueChange={(e) => log(`Address: ${e.value}`)} prefix={<span>https://</span>} suffix={<span>.uiverse.dev</span>} />
      <p class="scene-hint">Lowercase letters, numbers and dashes. You can add your own domain later.</p>
    </div>
  )
}
