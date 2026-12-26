// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Persona } from '@registry/angular/persona'
import { useLog } from '../../components/angular/log'
import { nextPersona, personaPals, personaGlasses } from '../items'

@Component({
  selector: 'demo-persona--pals',
  imports: [Persona],
  template: `
    <div class="demo-scene scene-persona">
      <div data-slot="stack">
        <us-persona [name]="who()" [size]="208" [variant]="personaPals" [traits]="personaGlasses" (moveEnd)="onMoveEnd($event)"></us-persona>
        <div data-slot="controls"><button type="button" (click)="who.set(nextPersona(who()))">Someone else</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly nextPersona = nextPersona
  protected readonly personaPals = personaPals
  protected readonly personaGlasses = personaGlasses
  protected readonly who = signal('Tom Okafor')
  protected readonly act = signal('')
  protected readonly mode = signal('idle')
  protected readonly log = useLog()
  protected onMoveEnd(e: any) {
    this.act.set('')
    this.log(`That was a ${e.move}`)
  }
}
