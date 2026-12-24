<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ReactionBar from '@registry/svelte/reaction-bar.svelte'
  import { useLog } from '../../components/svelte/log'
  import { reactions, reactionsBusy } from '../items'

  const log = useLog()

</script>

<div class="demo-scene scene-post">
  <span class="scene-avatar" data-who="maya"></span><span class="scene-who"><b>Maya Chen</b><small>Shipped the new onboarding flow. Week-one retention is up 9%.</small></span>
  <ReactionBar reactions={reactionsBusy} onreact={(e) => log(`${e.on ? "Added" : "Removed"} ${e.emoji}`)} />
</div>
