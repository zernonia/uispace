// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { useLog } from '../../components/angular/log'
import { navLinks } from '../items'

@Component({
  selector: 'demo-navbar',
  imports: [Navbar],
  template: `
    <us-navbar [brand]="'Northwind'" [links]="navLinks" [value]="'product'" [cta]="'Get started'" (navigate)="onNavigate($event)"></us-navbar>
  `,
})
export class Example {
  protected readonly navLinks = navLinks
  protected readonly log = useLog()
  protected onNavigate(e: any) {
    this.log(`Went to ${e.id}`)
  }
}
