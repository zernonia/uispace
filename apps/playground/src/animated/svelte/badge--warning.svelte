<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Badge from '@registry/svelte/badge.svelte'
  import { cycle, badgeVariants } from '../items'

  let variant = $state('warning')
</script>

<div class="demo-scene scene-badge">
  <div class="scene-head"><b>v2.4 · Twenty new blocks</b><small>Released today by Ava Lim</small></div>
  <Badge variant={variant}><span>Due soon</span></Badge>
  <p class="scene-text">Pricing sliders, cookie notices and sign-up steps, all in six frameworks.</p>
</div>
