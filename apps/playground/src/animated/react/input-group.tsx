/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { InputGroup } from '@registry/react/input-group'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <InputGroup placeholder={'my-site'} onValueChange={(e) => log(`Address: ${e.value}`)} prefix={<span>https://</span>} suffix={<span>.uiverse.dev</span>} />
  )
}
