// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DashboardDeploys } from '@registry/angular/dashboard-deploys'
import { useLog } from '../../components/angular/log'
import { stages, commits, logLines } from '../items'

@Component({
  selector: 'demo-dashboard-deploys',
  imports: [DashboardDeploys],
  template: `
    <uv-dashboard-deploys [heading]="'Ship it'" [subheading]="'Press Deploy: the result joins the log.'" [stages]="stages" [commits]="commits" [lines]="logLines" (finish)="onFinish($event)"></uv-dashboard-deploys>
  `,
})
export class Example {
  protected readonly stages = stages
  protected readonly commits = commits
  protected readonly logLines = logLines
  protected readonly log = useLog()
  protected onFinish(e: any) {
    this.log(e.ok ? 'Deployed' : `Failed at ${e.stage}`)
  }
}
