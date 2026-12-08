<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import NativeSelect from '@registry/svelte/native-select.svelte'
  import { useLog } from '../../components/svelte/log'
  import { selectOptions } from '../items'

  const log = useLog()

</script>

<NativeSelect options={selectOptions} placeholder={'Framework'} onvaluechange={(e) => log(`Picked ${e.value}`)} />
