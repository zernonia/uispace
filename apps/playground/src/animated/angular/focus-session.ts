// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FocusSession } from '@registry/angular/focus-session'
import { useLog } from '../../components/angular/log'
import { todos } from '../items'

@Component({
  selector: 'demo-focus-session',
  imports: [FocusSession],
  template: `
    <us-focus-session [heading]="'Deep work'" [subheading]="'One timer, one list.'" [tasks]="todos" [minutes]="25" (session)="onSession($event)"></us-focus-session>
  `,
})
export class Example {
  protected readonly todos = todos
  protected readonly log = useLog()
  protected onSession(e: any) {
    this.log(`${e.sessions} sessions`)
  }
}
