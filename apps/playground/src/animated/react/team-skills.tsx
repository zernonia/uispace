/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TeamSkills } from '@registry/react/team-skills'
import { useLog } from '../../components/react/log'
import { skillPeople, skillNames } from '../items'

export function Example() {
  const log = useLog()
  return (
    <TeamSkills heading={'What the team is good at'} subheading={'Pick someone to compare them with the average.'} people={skillPeople} skills={skillNames} onPick={(e) => log(`Picked ${e.id}`)} />
  )
}
