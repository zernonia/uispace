// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroRotating } from '@registry/angular/hero-rotating'
import { useLog } from '../../components/angular/log'
import { heroWords } from '../items'

@Component({
  selector: 'demo-hero-rotating',
  imports: [HeroRotating],
  template: `
    <uv-hero-rotating [title]="'Build interfaces that'" [words]="heroWords" [subtitle]="'Components with real springs and gestures, for React, Vue, Svelte, Solid, Angular and the web.'" [secondary]="'Read the docs'" (action)="onAction($event)"></uv-hero-rotating>
  `,
})
export class Example {
  protected readonly heroWords = heroWords
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(`Clicked ${e.action}`)
  }
}
