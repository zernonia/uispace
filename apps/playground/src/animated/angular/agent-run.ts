// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { AgentRun } from '@registry/angular/agent-run'
import { useLog } from '../../components/angular/log'
import { agentFrames, agentQueue } from '../items'

@Component({
  selector: 'demo-agent-run',
  imports: [AgentRun],
  template: `
    <div data-slot="stack">
      <us-agent-run [steps]="agentFrames[at()]" [heading]="'Ship the pricing page'" [queue]="queue()" (stop)="onStop($event)" (unqueue)="onUnqueue($event)"></us-agent-run>
      <div data-slot="controls"><button type="button" (click)="at.set(at() === 5 ? 0 : at() + 1)">Next step</button></div>
    </div>
  `,
})
export class Example {
  protected readonly agentFrames = agentFrames
  protected readonly agentQueue = agentQueue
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
