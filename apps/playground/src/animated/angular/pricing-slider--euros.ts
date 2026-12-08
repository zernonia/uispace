// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PricingSlider } from '@registry/angular/pricing-slider'
import { useLog } from '../../components/angular/log'
import { priceStops, sliderFeatures } from '../items'

@Component({
  selector: 'demo-pricing-slider--euros',
  imports: [PricingSlider],
  template: `
    <uv-pricing-slider [title]="'Pay for what you use'" [subtitle]="'Every feature on every plan. The price follows your traffic.'" [unit]="'monthly active users'" [stops]="priceStops" [features]="sliderFeatures" [currency]="'EUR'" (select)="onSelect($event)"></uv-pricing-slider>
  `,
})
export class Example {
  protected readonly priceStops = priceStops
  protected readonly sliderFeatures = sliderFeatures
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Chose ${e.value} for ${e.price}`)
  }
}
