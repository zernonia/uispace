<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Persona from '@registry/svelte/persona.svelte'
  import { useLog } from '../../components/svelte/log'
  import { nextPersona, personaPals, personaGlasses } from '../items'

  const log = useLog()
  let who = $state('Tom Okafor')
  let act = $state('')
  let mode = $state('idle')
</script>

<div class="demo-scene scene-persona">
  <div data-slot="stack">
    <Persona name={who} size={208} variant={personaPals} traits={personaGlasses} onmoveend={(e) => { act = ''; log(`That was a ${e.move}`) }} />
    <div data-slot="controls"><button type="button" onclick={() => (who = nextPersona(who))}>Someone else</button></div>
  </div>
</div>
