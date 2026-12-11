<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DiffViewer from '@registry/svelte/diff-viewer.svelte'
  import { diffBefore, diffAfter } from '../items'


</script>

<DiffViewer original={diffBefore} changed={diffAfter} file={'src/spring.ts'} mode={'split'} />
