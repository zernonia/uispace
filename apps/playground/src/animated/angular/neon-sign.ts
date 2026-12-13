// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NeonSign } from '@registry-pro/angular/neon-sign'

@Component({
  selector: 'demo-neon-sign',
  imports: [NeonSign],
  template: `
    <us-neon-sign [text]="'open late'"></us-neon-sign>
  `,
})
export class Example {

}
