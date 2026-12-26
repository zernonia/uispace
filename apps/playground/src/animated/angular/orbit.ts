// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Orbit } from '@registry/angular/orbit'
import { useLog } from '../../components/angular/log'
import { orbitTeam } from '../items'

@Component({
  selector: 'demo-orbit',
  imports: [Orbit],
  template: `
    <us-orbit [items]="orbitTeam" [label]="'The team'" (select)="onSelect($event)"><span class="orbit-hub"><b>9</b><small>online now</small></span></us-orbit>
  `,
})
export class Example {
  protected readonly orbitTeam = orbitTeam
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Say hello to ${e.item.label}`)
  }
}
