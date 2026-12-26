<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PersonaGroup from '@registry/svelte/persona-group.svelte'
  import { useLog } from '../../components/svelte/log'
  import { roomPeople, nextSpeaker, personaAgents } from '../items'

  const log = useLog()
  let talking = $state('ines')
</script>

<div class="demo-scene scene-room">
  <span class="scene-who"><b>Launch report</b><small>4 agents · 2 working</small></span>
  <PersonaGroup people={personaAgents} label={'Agents'} onselect={(e) => { talking = e.person.id; log(`${e.person.name} opened`) }} />
</div>
