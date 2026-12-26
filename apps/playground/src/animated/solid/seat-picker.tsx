// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SeatPicker } from '@registry/solid/seat-picker'
import { useLog } from '../../components/solid/log'
import { cinemaRows, cinemaKinds, cinemaTaken } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SeatPicker heading={'Saturday, 20:30'} subheading={'The Lighthouse Keeper, screen two. Subtitled.'} rows={cinemaRows} kinds={cinemaKinds} taken={cinemaTaken} currency={'EUR'} stage={'Screen'} cta={'Book these seats'} onChange={(e) => log(`${e.seats.join(", ") || "None"}: €${e.total}`)} onBook={(e) => log(`Booked ${e.seats.join(", ")}`)} />
  )
}
