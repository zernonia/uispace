<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Card from '@registry/svelte/card.svelte'


</script>

<Card><div class="card-demo"><img class="card-demo-photo" alt="" src="https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=720&amp;h=360&amp;q=75" /><span>On the edge of a quiet fjord, with a sauna and a rowing boat.</span></div>{#snippet title()}<span>Cabin in Lofoten</span>{/snippet}{#snippet description()}<span>Two nights, 11 to 13 March</span>{/snippet}{#snippet action()}<span data-slot="badge" >★ 4.9</span>{/snippet}{#snippet footer()}<button data-slot="button" data-variant="solid" type="button">Reserve for $240</button>{/snippet}</Card>
