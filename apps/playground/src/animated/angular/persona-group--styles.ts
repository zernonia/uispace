// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { PersonaGroup } from '@registry/angular/persona-group'
import { useLog } from '../../components/angular/log'
import { roomPeople, nextSpeaker, personaStyles } from '../items'

@Component({
  selector: 'demo-persona-group--styles',
  imports: [PersonaGroup],
  template: `
    <div class="demo-scene scene-room">
      <span class="scene-who"><b>Kenji, thirteen ways</b><small>Point at one</small></span>
      <us-persona-group [people]="personaStyles" [label]="'Styles'" (select)="onSelect($event)"></us-persona-group>
    </div>
  `,
})
export class Example {
  protected readonly roomPeople = roomPeople
  protected readonly nextSpeaker = nextSpeaker
  protected readonly personaStyles = personaStyles
  protected readonly talking = signal('ines')
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.talking.set(e.person.id)
    this.log(`${e.person.label}`)
  }
}
