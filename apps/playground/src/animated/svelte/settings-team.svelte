<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SettingsTeam from '@registry/svelte/settings-team.svelte'
  import { useLog } from '../../components/svelte/log'
  import { members } from '../items'

  const log = useLog()

</script>

<SettingsTeam heading={'Team'} subheading={'Invite people and choose what they can do.'} members={members} seats={6} domain={'tally.studio'} oninvite={(e) => log(`Invited ${e.emails.length}`)} onremove={(e) => log(`Removed ${e.id}`)} />
