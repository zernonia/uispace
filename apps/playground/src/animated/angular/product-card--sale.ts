// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ProductCard } from '@registry/angular/product-card'
import { useLog } from '../../components/angular/log'
import { shoeColors } from '../items'

@Component({
  selector: 'demo-product-card--sale',
  imports: [ProductCard],
  template: `
    <us-product-card [name]="'Trail Runner 2'" [price]="96" [compareAt]="128" [colors]="shoeColors" [rating]="4.7" [reviews]="312" [badge]="'Sale'" (add)="onAdd($event)"></us-product-card>
  `,
})
export class Example {
  protected readonly shoeColors = shoeColors
  protected readonly log = useLog()
  protected onAdd(e: any) {
    this.log(`Added ${e.color}, size ${e.size}`)
  }
}
