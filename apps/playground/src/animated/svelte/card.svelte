<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Card from '@registry/svelte/card.svelte'


</script>

<Card><p class="card-demo">One purchase, lifetime updates, and new scenes as they ship.</p>{#snippet title()}<span>Upgrade to Pro</span>{/snippet}{#snippet description()}<span>50 WebGL scenes, every framework.</span>{/snippet}{#snippet action()}<span data-slot="badge" data-variant="solid">$99</span>{/snippet}{#snippet footer()}<button data-slot="button" type="button">Get Pro</button>{/snippet}</Card>
