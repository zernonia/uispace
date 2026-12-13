// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { useLog } from '../../components/angular/log'
import { megaMenus } from '../items'

@Component({
  selector: 'demo-navbar-mega',
  imports: [NavbarMega],
  template: `
    <us-navbar-mega [brand]="'uispace'" [menus]="megaMenus" [links]="['Pricing', 'Blog']" [cta]="'Get started'" (navigate)="onNavigate($event)"></us-navbar-mega>
  `,
})
export class Example {
  protected readonly megaMenus = megaMenus
  protected readonly log = useLog()
  protected onNavigate(e: any) {
    this.log(`Go to ${e.id}`)
  }
}
