// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { AgentRun } from '@registry/angular/agent-run'
import { useLog } from '../../components/angular/log'
import { agentFrames, agentQueue, agentFailed } from '../items'

@Component({
  selector: 'demo-agent-run--failed',
  imports: [AgentRun],
  template: `
    <us-agent-run [steps]="agentFailed" [heading]="'Nightly import'" (stop)="onStop($event)" (unqueue)="onUnqueue($event)"></us-agent-run>
  `,
})
export class Example {
  protected readonly agentFrames = agentFrames
  protected readonly agentQueue = agentQueue
  protected readonly agentFailed = agentFailed
  protected readonly at = signal(2)
  protected readonly queue = signal(agentQueue)
  protected readonly log = useLog()
  protected onStop(e: any) {
    this.log(`Asked to stop`)
  }
  protected onUnqueue(e: any) {
    this.queue.set([])
    this.log(`Took ${e.id} out of the queue`)
  }
}
