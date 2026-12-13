/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { InputGroup } from '@registry/react/input-group'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-field">
      <small className="scene-eyebrow">Your site address</small>
      <InputGroup placeholder={'my-site'} onValueChange={(e) => log(`Address: ${e.value}`)} prefix={<span>https://</span>} suffix={<span>.uispace.dev</span>} />
      <p className="scene-hint">Lowercase letters, numbers and dashes. You can add your own domain later.</p>
    </div>
  )
}
