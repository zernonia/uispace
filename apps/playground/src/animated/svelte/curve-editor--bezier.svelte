<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CurveEditor from '@registry/svelte/curve-editor.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<CurveEditor mode={'bezier'} duration={480} label={'Menu opens'} bezier={[0.34, 1.56, 0.64, 1]} onchange={(e) => log(e.mode === 'spring' ? `${e.duration}ms, ${Math.round(e.bounce * 100)}% bounce` : e.css)} />
