// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { PersonaGroup } from '@registry/angular/persona-group'
import { useLog } from '../../components/angular/log'
import { roomPeople, nextSpeaker } from '../items'

@Component({
  selector: 'demo-persona-group',
  imports: [PersonaGroup],
  template: `
    <div class="demo-scene scene-room">
      <span class="scene-who"><b>Friday demo</b><small>8 people · 24:10</small></span>
      <div data-slot="stack">
        <us-persona-group [people]="roomPeople" [speaking]="talking()" [label]="'On the call'" (select)="onSelect($event)"></us-persona-group>
        <div data-slot="controls"><button type="button" (click)="talking.set(nextSpeaker(talking()))">Next speaker</button><button type="button" (click)="talking.set('')">Quiet</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly roomPeople = roomPeople
  protected readonly nextSpeaker = nextSpeaker
  protected readonly talking = signal('ines')
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.talking.set(e.person.id)
    this.log(`${e.person.name} has the floor`)
  }
}
