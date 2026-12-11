// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DashboardDeploys } from '@registry/solid/dashboard-deploys'
import { useLog } from '../../components/solid/log'
import { stages, commits, logLines } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DashboardDeploys heading={'Ship it'} subheading={'Press Deploy: the result joins the log.'} stages={stages} commits={commits} lines={logLines} onFinish={(e) => log(e.ok ? 'Deployed' : `Failed at ${e.stage}`)} />
  )
}
