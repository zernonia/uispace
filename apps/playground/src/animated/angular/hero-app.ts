// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroApp } from '@registry/angular/hero-app'
import { useLog } from '../../components/angular/log'
import { phoneScreens } from '../items'

@Component({
  selector: 'demo-hero-app',
  imports: [HeroApp],
  template: `
    <us-hero-app [heading]="'Your money, finally in one place'" [subheading]="'Every account, card and goal on one screen, with a nudge before a bill lands. Free for your first year.'" [screens]="phoneScreens" [rating]="'4.9 from 12,000 ratings'" (store)="onStore($event)"></us-hero-app>
  `,
})
export class Example {
  protected readonly phoneScreens = phoneScreens
  protected readonly log = useLog()
  protected onStore(e: any) {
    this.log(`Opened the ${e.store} store`)
  }
}
