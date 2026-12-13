// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroTypewriter } from '@registry/angular/hero-typewriter'
import { useLog } from '../../components/angular/log'
import { heroWords, logoNames } from '../items'

@Component({
  selector: 'demo-hero-typewriter',
  imports: [HeroTypewriter],
  template: `
    <us-hero-typewriter [subheading]="'Motion-first components for React, Vue, Svelte, Solid, Angular and the web.'" [lead]="'Interfaces that'" [words]="heroWords" [logos]="logoNames" (action)="onAction($event)"></us-hero-typewriter>
  `,
})
export class Example {
  protected readonly heroWords = heroWords
  protected readonly logoNames = logoNames
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(`Pressed ${e.action}`)
  }
}
