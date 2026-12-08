<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import NativeSelect from '@registry/svelte/native-select.svelte'
  import { useLog } from '../../components/svelte/log'
  import { selectOptions } from '../items'

  const log = useLog()

</script>

<div class="demo-scene scene-field">
  <small class="scene-eyebrow">New project</small><b>Which framework do you use?</b>
  <NativeSelect options={selectOptions} placeholder={'Framework'} onvaluechange={(e) => log(`Picked ${e.value}`)} />
  <p class="scene-hint">We copy the components in that framework’s idiom.</p>
</div>
