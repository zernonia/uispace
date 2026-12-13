// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ScrambleText } from '@registry/angular/scramble-text'
import { lines, nextLine } from '../items'

@Component({
  selector: 'demo-scramble-text',
  imports: [ScrambleText],
  template: `
    <div data-slot="stack">
      <us-scramble-text [text]="line()"></us-scramble-text>
      <div data-slot="controls"><button type="button" (click)="line.set(nextLine(line()))">Next line</button></div>
    </div>
  `,
})
export class Example {
  protected readonly lines = lines
  protected readonly nextLine = nextLine
  protected readonly line = signal(lines[1])
}
