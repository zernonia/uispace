<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CurveEditor from '@registry/svelte/curve-editor.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<CurveEditor mode={'spring'} bounce={0.35} duration={720} label={'Card opens'} onchange={(e) => log(e.mode === 'spring' ? `${e.duration}ms, ${Math.round(e.bounce * 100)}% bounce` : e.css)} />
