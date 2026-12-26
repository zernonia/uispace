// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { QuoteCalculator } from '@registry/angular/quote-calculator'
import { useLog } from '../../components/angular/log'
import { movingDay } from '../items'

@Component({
  selector: 'demo-quote-calculator',
  imports: [QuoteCalculator],
  template: `
    <us-quote-calculator [heading]="'What will the move cost?'" [subheading]="'Three questions and you know. The price we show is the price you pay.'" [fields]="movingDay" [base]="120" [baseLabel]="'Two movers, one van'" [currency]="'EUR'" [totalLabel]="'Moving day, all in'" [note]="'Free to change until the day before.'" [cta]="'Book this move'" (change)="onChange($event)" (send)="onSend($event)"></us-quote-calculator>
  `,
})
export class Example {
  protected readonly movingDay = movingDay
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`€${e.total}`)
  }
  protected onSend(e: any) {
    this.log(`Booked for €${e.total}`)
  }
}
