// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { TextReveal } from '@registry/angular/text-reveal'
import { lines, nextLine } from '../items'

@Component({
  selector: 'demo-text-reveal--letters',
  imports: [TextReveal],
  template: `
    <div class="demo-scene scene-hero scene-photo scene-photo-words">
      <small class="scene-eyebrow">Our manifesto</small>
      <div data-slot="stack">
        <us-text-reveal [text]="line()" [by]="'letter'"></us-text-reveal>
        <div data-slot="controls"><button type="button" (click)="line.set(nextLine(line()))">Next line</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly lines = lines
  protected readonly nextLine = nextLine
  protected readonly line = signal(lines[0])
}
