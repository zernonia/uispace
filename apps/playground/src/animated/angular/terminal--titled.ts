// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Terminal } from '@registry/angular/terminal'
import { terminalLines } from '../items'

@Component({
  selector: 'demo-terminal--titled',
  imports: [Terminal],
  template: `
    <us-terminal [lines]="terminalLines" [heading]="'~/projects/app'"></us-terminal>
  `,
})
export class Example {
  protected readonly terminalLines = terminalLines
}
