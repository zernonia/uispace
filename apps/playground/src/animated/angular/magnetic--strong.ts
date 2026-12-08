// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Magnetic } from '@registry/angular/magnetic'

@Component({
  selector: 'demo-magnetic--strong',
  imports: [Magnetic],
  template: `
    <uv-magnetic [strength]="0.8"><button type="button" data-slot="button" data-variant="solid">Hover near me</button></uv-magnetic>
  `,
})
export class Example {

}
