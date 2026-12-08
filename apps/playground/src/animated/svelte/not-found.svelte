<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import NotFound from '@registry/svelte/not-found.svelte'
  import { useLog } from '../../components/svelte/log'
  import { lostLinks } from '../items'

  const log = useLog()

</script>

<NotFound title={'This page drifted off'} subtitle={'The link may be old, or the page moved. Try a search, or start from one of these.'} links={lostLinks} onfind={(e) => log(`Searched ${e.query}`)} onnavigate={(e) => log(`Went to ${e.id}`)} />
