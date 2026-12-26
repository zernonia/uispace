// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Barcode } from '@registry/angular/barcode'

@Component({
  selector: 'demo-barcode',
  imports: [Barcode],
  template: `
    <div class="demo-scene scene-parcel">
      <div class="scene-parcel-head"><b>Northwind Freight</b><span>2-day</span></div><div class="scene-parcel-to"><small>Ship to</small><b>Ines Carvalho</b><span>Rua da Rosa 114, 1200-389 Lisbon</span></div>
      <div data-slot="stack">
        <us-barcode [value]="code()"></us-barcode>
        <div data-slot="controls"><button type="button" (click)="code.set(code() === 'NW-8841-2207-LIS' ? 'NW-8841-2208-OPO' : 'NW-8841-2207-LIS')">Next parcel</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly code = signal('NW-8841-2207-LIS')
}
