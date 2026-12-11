// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ShopCart } from '@registry/angular/shop-cart'
import { useLog } from '../../components/angular/log'
import { shoeColors, cart } from '../items'

@Component({
  selector: 'demo-shop-cart',
  imports: [ShopCart],
  template: `
    <uv-shop-cart [heading]="'Shop'" [subheading]="'Pick a colour and size, add it, check out.'" [name]="'Trail Runner 2'" [price]="128" [compareAt]="160" [colors]="shoeColors" [sizes]="['7', '8', '9', '10', '11']" [rating]="4.7" [reviews]="312" [badge]="'New'" [lines]="cart.slice(1)" (add)="onAdd($event)" (checkout)="onCheckout($event)"></uv-shop-cart>
  `,
})
export class Example {
  protected readonly shoeColors = shoeColors
  protected readonly cart = cart
  protected readonly log = useLog()
  protected onAdd(e: any) {
    this.log(`Added ${e.color}, size ${e.size}`)
  }
  protected onCheckout(e: any) {
    this.log(`Checkout ${e.total}`)
  }
}
