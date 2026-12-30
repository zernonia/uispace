/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { SettingsDeveloper } from '@registry/react/settings-developer'
import { useLog } from '../../components/react/log'
import { usage, keyFromServer } from '../items'

export function Example() {
  const log = useLog()
  const [key, setKey] = useState('uv_live_8f2c1a9e4b7d3f60')
  return (
    <SettingsDeveloper heading={'Developers'} subheading={'Keys, limits and a request to start from.'} apiKey={key} usage={usage} onRotate={(e) => { setKey(keyFromServer(e.previous)); log('Rotated the key') }} />
  )
}
