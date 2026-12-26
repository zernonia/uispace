<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SeatPicker from '@registry/svelte/seat-picker.svelte'
  import { useLog } from '../../components/svelte/log'
  import { cinemaRows, cinemaKinds, cinemaTaken, jazzRows, jazzKinds, jazzTaken } from '../items'

  const log = useLog()

</script>

<SeatPicker heading={'Late set, 22:00'} subheading={'Trio in the cellar. Doors at nine.'} rows={jazzRows} kinds={jazzKinds} taken={jazzTaken} currency={'EUR'} stage={'Screen'} cta={'Book these seats'} max={4} curve={0} onchange={(e) => log(`${e.seats.join(", ") || "None"}: €${e.total}`)} onbook={(e) => log(`Booked ${e.seats.join(", ")}`)} />
