/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { InputGroup } from '@registry/react/input-group'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <InputGroup placeholder={'1200'} type={'number'} onValueChange={(e) => log(`Width: ${e.value}px`)} suffix={<span>px</span>} />
  )
}
