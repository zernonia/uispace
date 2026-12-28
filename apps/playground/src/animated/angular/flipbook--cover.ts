// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Flipbook } from '@registry/angular/flipbook'
import { useLog } from '../../components/angular/log'
import { northMagazine } from '../items'

@Component({
  selector: 'demo-flipbook--cover',
  imports: [Flipbook],
  template: `
    <us-flipbook [pages]="northMagazine" [label]="'North, issue nine'" (pageChange)="onPageChange($event)"></us-flipbook>
  `,
})
export class Example {
  protected readonly northMagazine = northMagazine
  protected readonly log = useLog()
  protected onPageChange(e: any) {
    this.log(`Page ${e.page + 1}`)
  }
}
