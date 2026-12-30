// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ApiKey } from '@registry/solid/api-key'
import { useLog } from '../../components/solid/log'
import { keyFromServer } from '../items'

export function Example() {
  const log = useLog()
  const [key, setKey] = createSignal('sk_test_4eC39HqLyjWDarjtT1zdp7dc')
  return (
    <ApiKey value={key()} name={'Test key()'} created={'Created today · never used'} keyPrefix={'sk_test_'} onRotate={(e) => { setKey(keyFromServer(e.previous)); log('Rolled a new key') }} onCopy={(e) => log('Copied the key')} />
  )
}
