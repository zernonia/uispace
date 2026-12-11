// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ProductCard } from '@registry/angular/product-card'
import { useLog } from '../../components/angular/log'
import { shoeColors } from '../items'

@Component({
  selector: 'demo-product-card--sale',
  imports: [ProductCard],
  template: `
    <uv-product-card [name]="'Field cap'" [price]="24" [compareAt]="32" [colors]="shoeColors" [rating]="4.4" [reviews]="86" [badge]="'Sale'" (add)="onAdd($event)"></uv-product-card>
  `,
})
export class Example {
  protected readonly shoeColors = shoeColors
  protected readonly log = useLog()
  protected onAdd(e: any) {
    this.log(`Added ${e.color}, size ${e.size}`)
  }
}
