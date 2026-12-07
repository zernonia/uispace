import { Component, signal } from '@angular/core'
import { NumberTicker } from '@registry/angular/number-ticker'
import { money, nextValue } from '../items'

@Component({
  imports: [NumberTicker],
  template: `
    <div data-slot="stack" class="ticker-demo">
      <uv-number-ticker [value]="value()" [format]="money" />
      <div data-slot="controls"><button type="button" (click)="value.set(nextValue(value()))">Shuffle</button></div>
    </div>
  `,
})
export class Example {
  protected readonly value = signal(1234.5)
  protected readonly money = money
  protected readonly nextValue = nextValue
}
