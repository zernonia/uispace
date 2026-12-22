/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroProjects } from '@registry/react/hero-projects'
import { useLog } from '../../components/react/log'
import { timberProjects } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroProjects heading={'Buildings that start with the ground'} primary={'Start a project'} note={'The first site walk is on us.'} projects={timberProjects} onAction={(e) => log('Start a project')} onView={(e) => log(`Viewing ${e.id}`)} />
  )
}
