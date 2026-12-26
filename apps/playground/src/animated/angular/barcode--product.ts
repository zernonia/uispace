// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Barcode } from '@registry/angular/barcode'

@Component({
  selector: 'demo-barcode--product',
  imports: [Barcode],
  template: `
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>Stabilo point 88</b><small>Fineliner, 0.4 mm</small></span>
      <us-barcode [value]="code()" [format]="'ean13'"></us-barcode>
    </div>
  `,
})
export class Example {
  protected readonly code = signal('400638133393')
}
