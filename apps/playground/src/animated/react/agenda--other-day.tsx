/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Agenda } from '@registry/react/agenda'
import { useLog } from '../../components/react/log'
import { agendaEvents, agendaFriday } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Agenda events={agendaFriday} day={'Friday, 13 March'} from={8} to={17} onSelect={(e) => log(`Selected ${e.id}`)} />
  )
}
