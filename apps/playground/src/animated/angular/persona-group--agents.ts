// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { PersonaGroup } from '@registry/angular/persona-group'
import { useLog } from '../../components/angular/log'
import { roomPeople, nextSpeaker, personaAgents } from '../items'

@Component({
  selector: 'demo-persona-group--agents',
  imports: [PersonaGroup],
  template: `
    <div class="demo-scene scene-room">
      <span class="scene-who"><b>Launch report</b><small>4 agents · 2 working</small></span>
      <us-persona-group [people]="personaAgents" [label]="'Agents'" (select)="onSelect($event)"></us-persona-group>
    </div>
  `,
})
export class Example {
  protected readonly roomPeople = roomPeople
  protected readonly nextSpeaker = nextSpeaker
  protected readonly personaAgents = personaAgents
  protected readonly talking = signal('ines')
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.talking.set(e.person.id)
    this.log(`${e.person.name} opened`)
  }
}
