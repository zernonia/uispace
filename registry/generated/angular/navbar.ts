// Generated from registry/navbar/navbar.spec.mjs: edit the spec, then run `pnpm generate`.
// Brand, links and a call to action; a soft pill follows the pointer across the links, and on narrow screens a menu button opens them.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createNavbar, type NavLink } from '@uispace/core/blocks/navbar'

import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@ui-sdk/angular/navigation-menu'

@Component({
  selector: 'us-navbar',
  imports: [NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList],
  host: { style: 'display: contents' },
  template: `
    <header data-slot="navbar" data-block data-us [attr.data-open]="state().open ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="navbar-bar">
        <span data-slot="navbar-brand"><i aria-hidden="true"></i>{{ state().brand }}</span>
        <nav uiNavigationMenu data-part="navbar-nav" aria-label="Main">
          <ul uiNavigationMenuList data-part="navbar-links">
            <li data-slot="navbar-hover" aria-hidden="true"></li>
            @for (l of state().links; track l.id) {
              <li uiNavigationMenuItem [value]="l.id">
                <a uiNavigationMenuLink [current]="l.active" data-part="navbar-link" [attr.href]="'#' + l.id" [attr.data-id]="l.id">{{ l.label }}</a>
              </li>
            }
          </ul>
        </nav>
        <div data-slot="navbar-end">
          <button type="button" data-slot="button" data-variant="solid" data-size="sm">{{ state().cta }}</button>
          <button type="button" data-slot="navbar-burger" aria-label="Menu" [attr.aria-expanded]="state().open ? 'true' : 'false'" (click)="controller.toggleMenu()"><i></i><i></i></button>
        </div>
      </div>
    </header>
  `,
})
export class Navbar {
  readonly brand = input.required<string>()
  readonly links = input.required<NavLink[]>()
  readonly cta = input<string>()
  readonly value = input<string>()
  readonly navigate = output<{ id: string }>()
  /** The class on <us-navbar>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNavbar({
    brand: undefined as unknown as string,
    links: [] as NavLink[],
    cta: undefined,
    value: undefined,
    onNavigate: (event) => this.navigate.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setBrand(this.brand()))
    effect(() => this.controller.setLinks(this.links()))
    effect(() => this.controller.setCta(this.cta()))
    effect(() => this.controller.setValue(this.value()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="navbar"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'navbar', controller: this.controller, agent: {'actions':{'go':'Follow a link: pass its id.','toggleMenu':'Open or close the menu (narrow screens).'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
