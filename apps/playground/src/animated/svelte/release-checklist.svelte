<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ReleaseChecklist from '@registry/svelte/release-checklist.svelte'
  import { useLog } from '../../components/svelte/log'
  import { releaseItems } from '../items'

  const log = useLog()

</script>

<ReleaseChecklist heading={'Ready to ship?'} subheading={'Every box, then the button.'} version={'v1.0.0'} items={releaseItems} onrelease={(e) => log(`Released ${e.version}`)} />
