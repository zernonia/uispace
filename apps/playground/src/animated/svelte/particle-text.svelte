<script lang="ts">
  import ParticleText from '@registry-pro/svelte/particle-text.svelte'
  import { words, nextWord } from '../items'

  let word = $state(words[0])
</script>

<div data-slot="stack">
  <ParticleText text={word} />
  <div data-slot="controls"><button type="button" onclick={() => (word = nextWord(word))}>Next word</button></div>
</div>
