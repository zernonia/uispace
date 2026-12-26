// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { OrgChart } from '@registry/angular/org-chart'
import { useLog } from '../../components/angular/log'
import { ferryCrew, yardTeam } from '../items'

@Component({
  selector: 'demo-org-chart--crew',
  imports: [OrgChart],
  template: `
    <div data-slot="stack">
      <us-org-chart [people]="yardTeam" [picked]="who()" [label]="'The yard'" (pick)="onPick($event)"></us-org-chart>
      <div data-slot="controls"><button type="button" (click)="who.set('cook')">Find the cook</button><button type="button" (click)="who.set('capt')">Find the captain</button></div>
    </div>
  `,
})
export class Example {
  protected readonly ferryCrew = ferryCrew
  protected readonly yardTeam = yardTeam
  protected readonly who = signal('noor')
  protected readonly log = useLog()
  protected onPick(e: any) {
    this.who.set(e.person.id)
    this.log(`${e.person.name}, ${e.person.role}`)
  }
}
