// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DeployPipeline } from '@registry/angular/deploy-pipeline'
import { useLog } from '../../components/angular/log'
import { stages } from '../items'

@Component({
  selector: 'demo-deploy-pipeline--fast',
  imports: [DeployPipeline],
  template: `
    <us-deploy-pipeline [stages]="stages" [speed]="3" (finish)="onFinish($event)"></us-deploy-pipeline>
  `,
})
export class Example {
  protected readonly stages = stages
  protected readonly log = useLog()
  protected onFinish(e: any) {
    this.log(e.ok ? 'Deployed' : `Failed at ${e.stage}`)
  }
}
