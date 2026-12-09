/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CareersList } from '@registry/react/careers-list'
import { useLog } from '../../components/react/log'
import { jobs } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CareersList heading={'Build the motion layer of the web'} subheading={'We are a small, remote-first team. Every role ships to production in the first week.'} jobs={jobs} onApply={(e) => log(`Apply: ${e.id}`)} />
  )
}
