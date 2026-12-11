/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ProjectTeam } from '@registry/react/project-team'
import { projects, tooltipPeople } from '../items'

export function Example() {
  return (
    <ProjectTeam heading={'Made by people'} subheading={'Hover the work, hover the faces.'} projects={projects} people={tooltipPeople} note={'A small studio. We design, build and ship the motion ourselves.'} />
  )
}
