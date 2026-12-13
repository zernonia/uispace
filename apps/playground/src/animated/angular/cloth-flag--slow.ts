// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ClothFlag } from '@registry-pro/angular/cloth-flag'

@Component({
  selector: 'demo-cloth-flag--slow',
  imports: [ClothFlag],
  template: `
    <us-cloth-flag [speed]="0.3"><strong class="pro-label">Raise the wind</strong></us-cloth-flag>
  `,
})
export class Example {

}
