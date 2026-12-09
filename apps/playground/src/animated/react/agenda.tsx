/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Agenda } from '@registry/react/agenda'
import { useLog } from '../../components/react/log'
import { agendaEvents } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Agenda events={agendaEvents} day={'Thursday, 12 March'} from={8} to={17} now={'11:20'} onSelect={(e) => log(`Selected ${e.id}`)} />
  )
}
