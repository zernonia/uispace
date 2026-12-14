// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDashboardDeploys, type DashboardDeploysElement } from '@registry/web/dashboard-deploys'
import { log } from '../../components/web/log'
import { stages, commits, logLines } from '../items'

export function mount(root: HTMLElement) {
  defineDashboardDeploys()

  const el = document.createElement('us-dashboard-deploys') as DashboardDeploysElement
  const apply = () => {
    el.heading = 'Ship it'
    el.subheading = 'Press Deploy: the result joins the log.'
    el.stages = stages
    el.commits = commits
    el.lines = logLines
  }
  apply()

  el.addEventListener('finish', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.ok ? 'Deployed' : `Failed at ${e.stage}`)
  })
  root.append(el)
}
