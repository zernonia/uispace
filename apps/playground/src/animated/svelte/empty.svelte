<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Empty from '@registry/svelte/empty.svelte'


</script>

<Empty><span>Start one and it will show up here.</span>{#snippet icon()}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 7l9-4 9 4-9 4-9-4z"></path><path d="M3 12l9 4 9-4M3 17l9 4 9-4"></path></svg>{/snippet}{#snippet title()}<span>No projects yet</span>{/snippet}{#snippet actions()}<button data-slot="button" type="button">Create project</button>{/snippet}</Empty>
