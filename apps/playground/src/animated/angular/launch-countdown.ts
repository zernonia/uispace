// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LaunchCountdown } from '@registry/angular/launch-countdown'
import { useLog } from '../../components/angular/log'
import { boardPeople } from '../items'

@Component({
  selector: 'demo-launch-countdown',
  imports: [LaunchCountdown],
  template: `
    <uv-launch-countdown [heading]="'uiverse 1.0 lands soon'" [subheading]="'Be first to know.'" [days]="3" [people]="boardPeople" [count]="1280" (join)="onJoin($event)"></uv-launch-countdown>
  `,
})
export class Example {
  protected readonly boardPeople = boardPeople
  protected readonly log = useLog()
  protected onJoin(e: any) {
    this.log(`Joined: ${e.email}`)
  }
}
