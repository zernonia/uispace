<script lang="ts">
  import Sheet from '@registry/svelte/sheet.svelte'
  import { useLog } from '../../components/svelte/log'
  import { SNAPS, tracks, snapName } from '../items'

  const log = useLog()
  let snap = $state(0)
</script>

<div class="sheet-demo">
  <div data-slot="controls">
    <button type="button" onclick={() => (snap = 1)}>Open</button>
    <button type="button" onclick={() => (snap = 2)}>Full</button>
  </div>
  <Sheet snaps={SNAPS} {snap} onsnapchange={(e) => { snap = e.snap; log(snapName(e.snap)) }}>
    <h3>Up next</h3>
    <ul class="sheet-rows">{#each tracks as t (t.id)}<li><img src={t.image} alt="" /><b>{t.title}</b><small>{t.artist}</small></li>{/each}</ul>
  </Sheet>
</div>
