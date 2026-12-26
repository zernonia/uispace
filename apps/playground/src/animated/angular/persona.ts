// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Persona } from '@registry/angular/persona'
import { useLog } from '../../components/angular/log'
import { nextPersona } from '../items'

@Component({
  selector: 'demo-persona',
  imports: [Persona],
  template: `
    <div class="demo-scene scene-persona">
      <div data-slot="stack">
        <us-persona [name]="who()" [size]="208" [move]="act()" [status]="mode()" (moveEnd)="onMoveEnd($event)"></us-persona>
        <div data-slot="controls"><button type="button" (click)="who.set(nextPersona(who()))">Someone else</button><button type="button" (click)="act.set('hop')">Hop</button><button type="button" (click)="act.set('flip')">Flip</button><button type="button" (click)="act.set('burst')">Burst</button><button type="button" (click)="act.set('heart')">Heart</button><button type="button" (click)="act.set('melt')">Melt</button><button type="button" (click)="mode.set(mode() === 'thinking' ? 'idle' : 'thinking')">Think</button><button type="button" (click)="mode.set(mode() === 'asleep' ? 'idle' : 'asleep')">Sleep</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly nextPersona = nextPersona
  protected readonly who = signal('Kenji Mori')
  protected readonly act = signal('')
  protected readonly mode = signal('idle')
  protected readonly log = useLog()
  protected onMoveEnd(e: any) {
    this.act.set('')
    this.log(`That was a ${e.move}`)
  }
}
