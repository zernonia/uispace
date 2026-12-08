// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FooterColumns } from '@registry/angular/footer-columns'
import { footerColumns } from '../items'

@Component({
  selector: 'demo-footer-columns',
  imports: [FooterColumns],
  template: `
    <uv-footer-columns [brand]="'Northwind'" [tagline]="'Interfaces that move the way people expect.'" [columns]="footerColumns" [legal]="'© 2026 Northwind Labs All rights reserved.'"></uv-footer-columns>
  `,
})
export class Example {
  protected readonly footerColumns = footerColumns
}
