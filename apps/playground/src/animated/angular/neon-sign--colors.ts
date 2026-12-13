// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NeonSign } from '@registry-pro/angular/neon-sign'

@Component({
  selector: 'demo-neon-sign--colors',
  imports: [NeonSign],
  template: `
    <us-neon-sign [text]="'open late'" [colors]="['#22d3ee', '#a78bfa', '#f472b6']"></us-neon-sign>
  `,
})
export class Example {

}
