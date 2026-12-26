// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Barcode } from '@registry/angular/barcode'

@Component({
  selector: 'demo-barcode--badge',
  imports: [Barcode],
  template: `
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>Kenji Mori</b><small>Workshop, building C</small></span>
      <us-barcode [value]="code()" [format]="'code39'"></us-barcode>
    </div>
  `,
})
export class Example {
  protected readonly code = signal('STAFF 2071')
}
