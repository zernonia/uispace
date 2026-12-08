<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import InputGroup from '@registry/svelte/input-group.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<InputGroup placeholder={'1200'} type={'number'} onvaluechange={(e) => log(`Width: ${e.value}px`)}>{#snippet suffix()}<span>px</span>{/snippet}</InputGroup>
