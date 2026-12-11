<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SitePreview from '@registry/svelte/site-preview.svelte'
  import { useLog } from '../../components/svelte/log'
  import { previewPages } from '../items'

  const log = useLog()

</script>

<SitePreview heading={'Your site, live'} subheading={'Click a tab.'} pages={previewPages} onopen={(e) => log(`Opened ${e.id}`)} />
