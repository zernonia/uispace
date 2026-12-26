<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Persona from '@registry/svelte/persona.svelte'
  import { useLog } from '../../components/svelte/log'
  import { nextPersona, personaOrb } from '../items'

  const log = useLog()
  let who = $state('Kenji Mori')
  let act = $state('')
  let mode = $state('thinking')
</script>

<div class="demo-scene scene-persona">
  <div data-slot="stack">
    <Persona name={who} size={208} status={mode} variant={personaOrb} onmoveend={(e) => { act = ''; log(`That was a ${e.move}`) }} />
    <div data-slot="controls"><button type="button" onclick={() => (who = nextPersona(who))}>Someone else</button><button type="button" onclick={() => (mode = mode === 'thinking' ? 'idle' : 'thinking')}>Think</button></div>
  </div>
</div>
