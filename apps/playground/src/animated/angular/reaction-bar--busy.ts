// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ReactionBar } from '@registry/angular/reaction-bar'
import { useLog } from '../../components/angular/log'
import { reactions, reactionsBusy } from '../items'

@Component({
  selector: 'demo-reaction-bar--busy',
  imports: [ReactionBar],
  template: `
    <div class="demo-scene scene-post">
      <span class="scene-avatar" data-who="maya"></span><span class="scene-who"><b>Maya Chen</b><small>Shipped the new onboarding flow. Week-one retention is up 9%.</small></span>
      <us-reaction-bar [reactions]="reactionsBusy" (react)="onReact($event)"></us-reaction-bar>
    </div>
  `,
})
export class Example {
  protected readonly reactions = reactions
  protected readonly reactionsBusy = reactionsBusy
  protected readonly log = useLog()
  protected onReact(e: any) {
    this.log(`${e.on ? "Added" : "Removed"} ${e.emoji}`)
  }
}
