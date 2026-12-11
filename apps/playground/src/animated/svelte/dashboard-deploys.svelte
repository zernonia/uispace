<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DashboardDeploys from '@registry/svelte/dashboard-deploys.svelte'
  import { useLog } from '../../components/svelte/log'
  import { stages, commits, logLines } from '../items'

  const log = useLog()

</script>

<DashboardDeploys heading={'Ship it'} subheading={'Press Deploy: the result joins the log.'} stages={stages} commits={commits} lines={logLines} onfinish={(e) => log(e.ok ? 'Deployed' : `Failed at ${e.stage}`)} />
