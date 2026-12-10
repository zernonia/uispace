// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroCentered } from '@registry/angular/hero-centered'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-hero-centered',
  imports: [HeroCentered],
  template: `
    <uv-hero-centered [badge]="'Page templates are here'" [title]="'Motion that feels native, in every framework'" [subtitle]="'One behaviour core and generated adapters for React, Vue, Svelte, Solid, Angular and Web Components.'" [primary]="'Browse components'" [secondary]="'Read the docs'" (action)="onAction($event)"></uv-hero-centered>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(`Clicked ${e.action}`)
  }
}
