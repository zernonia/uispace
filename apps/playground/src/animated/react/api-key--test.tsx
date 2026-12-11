/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ApiKey } from '@registry/react/api-key'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <ApiKey value={'sk_test_4eC39HqLyjWDarjtT1zdp7dc'} name={'Test key'} created={'Created today · never used'} keyPrefix={'sk_test_'} onRotate={(e) => log('Rolled a new key')} onCopy={(e) => log('Copied the key')} />
  )
}
