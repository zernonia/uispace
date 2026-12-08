/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TeamGrid } from '@registry/react/team-grid'
import { teamMembers } from '../items'

export function Example() {
  return (
    <TeamGrid title={'Meet the team'} subtitle={'A small team that sweats the details.'} members={teamMembers} />
  )
}
