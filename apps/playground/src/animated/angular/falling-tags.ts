// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { FallingTags } from '@registry/angular/falling-tags'
import { useLog } from '../../components/angular/log'
import { weekendTags, moreTags } from '../items'

@Component({
  selector: 'demo-falling-tags',
  imports: [FallingTags],
  template: `
    <div data-slot="stack">
      <us-falling-tags [items]="tags()" [label]="'A good weekend'" (select)="onSelect($event)"></us-falling-tags>
      <div data-slot="controls"><button type="button" (click)="tags.set(moreTags(tags()))">Add a few</button><button type="button" (click)="tags.set(moreTags([]))">Start again</button></div>
    </div>
  `,
})
export class Example {
  protected readonly weekendTags = weekendTags
  protected readonly moreTags = moreTags
  protected readonly tags = signal(weekendTags)
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`${e.item.label}, noted`)
  }
}
