// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Kbd } from '@registry/angular/kbd'

@Component({
  selector: 'demo-kbd--command',
  imports: [Kbd],
  template: `
    <uv-kbd [keys]="'mod+k'"></uv-kbd>
  `,
})
export class Example {

}
