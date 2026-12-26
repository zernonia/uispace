// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Orbit } from '@registry/angular/orbit'
import { useLog } from '../../components/angular/log'
import { orbitTeam, orbitTools } from '../items'

@Component({
  selector: 'demo-orbit--tools',
  imports: [Orbit],
  template: `
    <us-orbit [items]="orbitTools" [label]="'Works with'" [rings]="1" [seconds]="18" (select)="onSelect($event)"><span class="orbit-hub"><b>6</b><small>apps linked</small></span></us-orbit>
  `,
})
export class Example {
  protected readonly orbitTeam = orbitTeam
  protected readonly orbitTools = orbitTools
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Say hello to ${e.item.label}`)
  }
}
