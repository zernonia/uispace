// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ClothFlag } from '@registry-pro/angular/cloth-flag'

@Component({
  selector: 'demo-cloth-flag--colors',
  imports: [ClothFlag],
  template: `
    <uv-cloth-flag [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Raise the wind</strong></uv-cloth-flag>
  `,
})
export class Example {

}
