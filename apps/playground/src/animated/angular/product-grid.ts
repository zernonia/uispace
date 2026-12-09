// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ProductGrid } from '@registry/angular/product-grid'
import { useLog } from '../../components/angular/log'
import { shopItems } from '../items'

@Component({
  selector: 'demo-product-grid',
  imports: [ProductGrid],
  template: `
    <uv-product-grid [heading]="'New this season'" [subheading]="'Made for long days outside.'" [items]="shopItems" (add)="onAdd($event)"></uv-product-grid>
  `,
})
export class Example {
  protected readonly shopItems = shopItems
  protected readonly log = useLog()
  protected onAdd(e: any) {
    this.log(`Added ${e.id}`)
  }
}
