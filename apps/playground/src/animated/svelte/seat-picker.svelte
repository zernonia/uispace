<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SeatPicker from '@registry/svelte/seat-picker.svelte'
  import { useLog } from '../../components/svelte/log'
  import { cinemaRows, cinemaKinds, cinemaTaken } from '../items'

  const log = useLog()

</script>

<SeatPicker heading={'Saturday, 20:30'} subheading={'The Lighthouse Keeper, screen two. Subtitled.'} rows={cinemaRows} kinds={cinemaKinds} taken={cinemaTaken} currency={'EUR'} stage={'Screen'} cta={'Book these seats'} onchange={(e) => log(`${e.seats.join(", ") || "None"}: €${e.total}`)} onbook={(e) => log(`Booked ${e.seats.join(", ")}`)} />
