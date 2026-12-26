<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PersonaGroup from '@registry/svelte/persona-group.svelte'
  import { useLog } from '../../components/svelte/log'
  import { roomPeople, nextSpeaker, personaStyles } from '../items'

  const log = useLog()
  let talking = $state('ines')
</script>

<div class="demo-scene scene-room">
  <span class="scene-who"><b>Kenji, thirteen ways</b><small>Point at one</small></span>
  <PersonaGroup people={personaStyles} label={'Styles'} onselect={(e) => { talking = e.person.id; log(`${e.person.label}`) }} />
</div>
