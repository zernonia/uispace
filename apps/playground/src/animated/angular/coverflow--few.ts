// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Coverflow } from '@registry/angular/coverflow'
import { useLog } from '../../components/angular/log'
import { covers } from '../items'

@Component({
  selector: 'demo-coverflow--few',
  imports: [Coverflow],
  template: `
    <uv-coverflow [items]="covers.slice(0, 3)" (change)="onChange($event)"></uv-coverflow>
  `,
})
export class Example {
  protected readonly covers = covers
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`Now showing ${e.item.title}`)
  }
}
