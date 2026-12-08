// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LogosCycle } from '@registry/angular/logos-cycle'
import { logoNames } from '../items'

@Component({
  selector: 'demo-logos-cycle',
  imports: [LogosCycle],
  template: `
    <uv-logos-cycle [heading]="'Trusted by teams at'" [logos]="logoNames"></uv-logos-cycle>
  `,
})
export class Example {
  protected readonly logoNames = logoNames
}
