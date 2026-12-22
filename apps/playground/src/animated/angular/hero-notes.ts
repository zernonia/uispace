// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroNotes } from '@registry/angular/hero-notes'
import { useLog } from '../../components/angular/log'
import { fieldNotes, fieldFindings } from '../items'

@Component({
  selector: 'demo-hero-notes',
  imports: [HeroNotes],
  template: `
    <us-hero-notes [heading]="'We go and ask'" [subheading]="'Then we turn four hundred notes into the three things you should build.'" [primary]="'Start a project'" [secondary]="'How we work'" [notes]="fieldNotes" [findings]="fieldFindings" (action)="onAction($event)"></us-hero-notes>
  `,
})
export class Example {
  protected readonly fieldNotes = fieldNotes
  protected readonly fieldFindings = fieldFindings
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(`Clicked ${e.action}`)
  }
}
