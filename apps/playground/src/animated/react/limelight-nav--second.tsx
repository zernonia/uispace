/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { LimelightNav } from '@registry/react/limelight-nav'
import { useLog } from '../../components/react/log'
import { limelightItems } from '../items'

export function Example() {
  const log = useLog()
  return (
    <LimelightNav items={limelightItems} value={'likes'} onValueChange={(e) => log(`Went to ${e.value}`)} />
  )
}
