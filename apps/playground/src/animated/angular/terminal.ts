// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Terminal } from '@registry/angular/terminal'
import { terminalLines } from '../items'

@Component({
  selector: 'demo-terminal',
  imports: [Terminal],
  template: `
    <us-terminal [lines]="terminalLines" [heading]="'zsh — uispace'"></us-terminal>
  `,
})
export class Example {
  protected readonly terminalLines = terminalLines
}
