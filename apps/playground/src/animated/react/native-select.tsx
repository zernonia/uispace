/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { NativeSelect } from '@registry/react/native-select'
import { useLog } from '../../components/react/log'
import { selectOptions } from '../items'

export function Example() {
  const log = useLog()
  return (
    <NativeSelect options={selectOptions} placeholder={'Framework'} onValueChange={(e) => log(`Picked ${e.value}`)} />
  )
}
