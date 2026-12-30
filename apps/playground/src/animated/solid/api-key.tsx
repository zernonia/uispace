// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ApiKey } from '@registry/solid/api-key'
import { useLog } from '../../components/solid/log'
import { keyFromServer } from '../items'

export function Example() {
  const log = useLog()
  const [key, setKey] = createSignal('sk_live_51Hq8Xk2mVZr7TbN4cWp9eLdQ')
  return (
    <ApiKey value={key()} name={'Production key()'} created={'Created 12 Mar 2026 · used 2 minutes ago'} onRotate={(e) => { setKey(keyFromServer(e.previous)); log('Rolled a new key') }} onCopy={(e) => log('Copied the key')} />
  )
}
