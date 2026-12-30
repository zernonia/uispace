// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { SettingsDeveloper } from '@registry/solid/settings-developer'
import { useLog } from '../../components/solid/log'
import { usage, keyFromServer } from '../items'

export function Example() {
  const log = useLog()
  const [key, setKey] = createSignal('uv_live_8f2c1a9e4b7d3f60')
  return (
    <SettingsDeveloper heading={'Developers'} subheading={'Keys, limits and a request to start from.'} apiKey={key()} usage={usage} onRotate={(e) => { setKey(keyFromServer(e.previous)); log('Rotated the key') }} />
  )
}
