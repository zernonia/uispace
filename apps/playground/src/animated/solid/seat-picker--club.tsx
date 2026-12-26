// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SeatPicker } from '@registry/solid/seat-picker'
import { useLog } from '../../components/solid/log'
import { cinemaRows, cinemaKinds, cinemaTaken, jazzRows, jazzKinds, jazzTaken } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SeatPicker heading={'Late set, 22:00'} subheading={'Trio in the cellar. Doors at nine.'} rows={jazzRows} kinds={jazzKinds} taken={jazzTaken} currency={'EUR'} stage={'Screen'} cta={'Book these seats'} max={4} curve={0} onChange={(e) => log(`${e.seats.join(", ") || "None"}: €${e.total}`)} onBook={(e) => log(`Booked ${e.seats.join(", ")}`)} />
  )
}
