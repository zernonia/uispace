<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SlideToConfirm from '@registry/svelte/slide-to-confirm.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene ">
  <span class="scene-who"><b>Iceland, 2024</b><small>214 photos, 3.1 GB</small></span>
  <SlideToConfirm label={'Hold to delete 214 photos'} doneLabel={'Deleted'} mode={'hold'} tone={'danger'} onconfirm={(e) => log(`Deleted`)} />
</div>
