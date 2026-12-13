// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Terminal } from '@registry/angular/terminal'
import { terminalLines, terminalError } from '../items'

@Component({
  selector: 'demo-terminal--build',
  imports: [Terminal],
  template: `
    <us-terminal [lines]="terminalError" [heading]="'~/projects/app'"></us-terminal>
  `,
})
export class Example {
  protected readonly terminalLines = terminalLines
  protected readonly terminalError = terminalError
}
