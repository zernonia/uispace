// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroTerminal } from '@registry/angular/hero-terminal'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-hero-terminal',
  imports: [HeroTerminal],
  template: `
    <us-hero-terminal [badge]="'v1.0 is out'" [title]="'Motion-first components for every framework'" [subtitle]="'One install, six frameworks. Springs, gestures and physics that feel the same everywhere.'" [command]="'npx uispace add pricing-toggle'" [output]="'Ready. Import the component and press save.'" (copy)="onCopy($event)" (start)="onStart($event)"></us-hero-terminal>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onCopy(e: any) {
    this.log(`Copied ${e.command}`)
  }
  protected onStart(e: any) {
    this.log('Get started')
  }
}
