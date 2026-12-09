/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TeamMembers } from '@registry/react/team-members'
import { teamPeople } from '../items'

export function Example() {
  return (
    <TeamMembers heading={'The people behind the motion'} subheading={'Tap a card to meet them.'} people={teamPeople} />
  )
}
