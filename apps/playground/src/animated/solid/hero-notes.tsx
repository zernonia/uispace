// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroNotes } from '@registry/solid/hero-notes'
import { useLog } from '../../components/solid/log'
import { fieldNotes, fieldFindings } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroNotes heading={'We go and ask'} subheading={'Then we turn four hundred notes into the three things you should build.'} primary={'Start a project'} secondary={'How we work'} notes={fieldNotes} findings={fieldFindings} onAction={(e) => log(`Clicked ${e.action}`)} />
  )
}
