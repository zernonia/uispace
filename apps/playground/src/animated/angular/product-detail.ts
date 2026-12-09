// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ProductDetail } from '@registry/angular/product-detail'
import { useLog } from '../../components/angular/log'
import { productShades, productInfo } from '../items'

@Component({
  selector: 'demo-product-detail',
  imports: [ProductDetail],
  template: `
    <uv-product-detail [name]="'Trail Runner 2'" [price]="128" [compareAt]="160" [description]="'A light, springy trail shoe with a grippy sole and a knit upper that breathes on long climbs.'" [colors]="productShades" [sizes]="['7', '8', '9', '10', '11', '12']" [details]="productInfo" [rating]="4.7" [reviews]="312" (add)="onAdd($event)"></uv-product-detail>
  `,
})
export class Example {
  protected readonly productShades = productShades
  protected readonly productInfo = productInfo
  protected readonly log = useLog()
  protected onAdd(e: any) {
    this.log(`Added ${e.qty} × ${e.color} ${e.size}`)
  }
}
