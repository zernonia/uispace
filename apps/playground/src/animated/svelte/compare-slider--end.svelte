<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CompareSlider from '@registry/svelte/compare-slider.svelte'


</script>

<CompareSlider position={80}>{#snippet before()}<div class="compare-demo compare-demo-before"><b>Before</b></div>{/snippet}{#snippet after()}<div class="compare-demo compare-demo-after"><b>After</b></div>{/snippet}</CompareSlider>
