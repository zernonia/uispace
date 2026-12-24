<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Tour from '@registry/svelte/tour.svelte'
  import { useLog } from '../../components/svelte/log'
  import { tourSteps } from '../items'

  const log = useLog()

</script>

<Tour steps={tourSteps} onfinish={(e) => log(e.completed ? 'Tour finished' : 'Tour skipped')}><div class="tour-demo"><span class="tour-demo-logo">◆</span><span class="tour-demo-search">Search…</span><button class="tour-demo-new" type="button">+ New</button><span class="tour-demo-avatar" data-who="ada"></span><span class="tour-demo-grid"><i></i><i></i><i></i></span></div></Tour>
