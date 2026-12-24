<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Badge from '@registry/svelte/badge.svelte'
  import { cycle, badgeVariants } from '../items'

  let variant = $state('destructive')
</script>

<div class="demo-scene scene-badge">
  <img class="scene-wide" alt="" src="https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75" /><div class="scene-head"><b>Lofoten in winter</b><small>Added today by Ava Lim</small></div>
  <Badge variant={variant}><span>Sold out</span></Badge>
  <p class="scene-text">Twelve cabins, two ferries and one very good bakery.</p>
</div>
