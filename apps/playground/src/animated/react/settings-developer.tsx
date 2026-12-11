/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SettingsDeveloper } from '@registry/react/settings-developer'
import { useLog } from '../../components/react/log'
import { usage } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SettingsDeveloper heading={'Developers'} subheading={'Keys, limits and a request to start from.'} apiKey={'uv_live_8f2c1a9e4b7d3f60'} usage={usage} onRotate={(e) => log('Rotated the key')} />
  )
}
