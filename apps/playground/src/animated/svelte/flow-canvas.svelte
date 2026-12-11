<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FlowCanvas from '@registry/svelte/flow-canvas.svelte'
  import { flowNodes, flowEdges } from '../items'


</script>

<div class="demo-scene scene-flow">
  <FlowCanvas nodes={flowNodes} edges={flowEdges} fitView={true} minimap={true} controls={true} />
</div>
