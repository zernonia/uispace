<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PersonaGroup from '@registry/svelte/persona-group.svelte'
  import { useLog } from '../../components/svelte/log'
  import { roomPeople, nextSpeaker } from '../items'

  const log = useLog()
  let talking = $state('ines')
</script>

<div class="demo-scene scene-room">
  <span class="scene-who"><b>Friday demo</b><small>8 people · 24:10</small></span>
  <div data-slot="stack">
    <PersonaGroup people={roomPeople} speaking={talking} label={'On the call'} onselect={(e) => { talking = e.person.id; log(`${e.person.name} has the floor`) }} />
    <div data-slot="controls"><button type="button" onclick={() => (talking = nextSpeaker(talking))}>Next speaker</button><button type="button" onclick={() => (talking = '')}>Quiet</button></div>
  </div>
</div>
