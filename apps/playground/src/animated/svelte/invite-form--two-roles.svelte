<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import InviteForm from '@registry/svelte/invite-form.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<InviteForm domain={'tally.studio'} roles={['member', 'viewer']} oninvite={(e) => log(`Invited ${e.emails.length} as ${e.role}`)} />
