// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { LogosMarquee } from '@registry/angular/logos-marquee'
import { logoNames } from '../items'

@Component({
  selector: 'demo-logos-marquee',
  imports: [LogosMarquee],
  template: `
    <us-logos-marquee [heading]="'Trusted by teams shipping every day'" [logos]="logoNames"></us-logos-marquee>
  `,
})
export class Example {
  protected readonly logoNames = logoNames
}
