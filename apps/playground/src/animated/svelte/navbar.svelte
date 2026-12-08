<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Navbar from '@registry/svelte/navbar.svelte'
  import { useLog } from '../../components/svelte/log'
  import { navLinks } from '../items'

  const log = useLog()

</script>

<Navbar brand={'Acme'} links={navLinks} value={'product'} cta={'Get started'} onnavigate={(e) => log(`Went to ${e.id}`)} />
