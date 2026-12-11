<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import JsonViewer from '@registry/svelte/json-viewer.svelte'
  import { jsonSample } from '../items'


</script>

<JsonViewer data={jsonSample} expand={0} label={'response'} />
