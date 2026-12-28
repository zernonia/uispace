// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FallingTags } from '@registry/angular/falling-tags'
import { useLog } from '../../components/angular/log'
import { weekendTags, moreTags, crewTags } from '../items'

@Component({
  selector: 'demo-falling-tags--crew',
  imports: [FallingTags],
  template: `
    <us-falling-tags [items]="crewTags" [label]="'The crew'" [gravity]="0.18" [bounce]="0.62" (select)="onSelect($event)"></us-falling-tags>
  `,
})
export class Example {
  protected readonly weekendTags = weekendTags
  protected readonly moreTags = moreTags
  protected readonly crewTags = crewTags
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`${e.item.label}, noted`)
  }
}
