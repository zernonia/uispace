<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import TeamSkills from '@registry/svelte/team-skills.svelte'
  import { useLog } from '../../components/svelte/log'
  import { skillPeople, skillNames } from '../items'

  const log = useLog()

</script>

<TeamSkills heading={'What the team is good at'} subheading={'Pick someone to compare them with the average.'} people={skillPeople} skills={skillNames} onpick={(e) => log(`Picked ${e.id}`)} />
