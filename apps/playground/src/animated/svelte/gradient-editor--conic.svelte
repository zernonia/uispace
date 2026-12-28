<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import GradientEditor from '@registry/svelte/gradient-editor.svelte'
  import { useLog } from '../../components/svelte/log'
  import { duskGradient, wheelGradient } from '../items'

  const log = useLog()

</script>

<GradientEditor value={wheelGradient} label={'Wheel'} onchange={(e) => log(e.css)} />
