// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Persona } from '@registry/angular/persona'
import { useLog } from '../../components/angular/log'
import { nextPersona, personaOrb } from '../items'

@Component({
  selector: 'demo-persona--glass',
  imports: [Persona],
  template: `
    <div class="demo-scene scene-persona">
      <div data-slot="stack">
        <us-persona [name]="who()" [size]="208" [status]="mode()" [variant]="personaOrb" (moveEnd)="onMoveEnd($event)"></us-persona>
        <div data-slot="controls"><button type="button" (click)="who.set(nextPersona(who()))">Someone else</button><button type="button" (click)="mode.set(mode() === 'thinking' ? 'idle' : 'thinking')">Think</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly nextPersona = nextPersona
  protected readonly personaOrb = personaOrb
  protected readonly who = signal('Kenji Mori')
  protected readonly act = signal('')
  protected readonly mode = signal('thinking')
  protected readonly log = useLog()
  protected onMoveEnd(e: any) {
    this.act.set('')
    this.log(`That was a ${e.move}`)
  }
}
