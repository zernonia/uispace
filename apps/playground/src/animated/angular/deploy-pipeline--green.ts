// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DeployPipeline } from '@registry/angular/deploy-pipeline'
import { useLog } from '../../components/angular/log'
import { stages, stagesGreen } from '../items'

@Component({
  selector: 'demo-deploy-pipeline--green',
  imports: [DeployPipeline],
  template: `
    <uv-deploy-pipeline [stages]="stagesGreen" (finish)="onFinish($event)"></uv-deploy-pipeline>
  `,
})
export class Example {
  protected readonly stages = stages
  protected readonly stagesGreen = stagesGreen
  protected readonly log = useLog()
  protected onFinish(e: any) {
    this.log(e.ok ? 'Deployed' : `Failed at ${e.stage}`)
  }
}
