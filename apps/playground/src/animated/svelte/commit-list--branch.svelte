<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CommitList from '@registry/svelte/commit-list.svelte'
  import { useLog } from '../../components/svelte/log'
  import { commits } from '../items'

  const log = useLog()

</script>

<CommitList commits={commits} branch={'feat/sheet-fling'} oncopy={(e) => log(`Copied ${e.sha.slice(0, 7)}`)} />
