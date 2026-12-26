// Generated from registry/navbar-mega/navbar-mega.spec.mjs: edit the spec, then run `pnpm generate`.
// A navigation bar whose menus share one panel: moving between them slides the content and resizes the panel; on narrow screens it folds into a menu button.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createNavbarMega, type MegaMenu } from '@uispace/core/blocks/navbar-mega'

import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport } from '@ui-sdk/angular/navigation-menu'

@Component({
  selector: 'us-navbar-mega',
  imports: [NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="navbar-mega" data-block data-us [attr.data-open]="state().open ? '' : undefined" [attr.data-mobile]="state().mobile ? '' : undefined" [attr.class]="hostClass()">
      <nav uiNavigationMenu [value]="state().openId" data-part="navbar-mega-bar" aria-label="Main" (valueChange)="controller.setOpen($any($event))">
        <button type="button" data-slot="navbar-mega-brand" (click)="controller.navigate('home')">
          <i aria-hidden="true">{{ state().mark }}</i>
          {{ state().brand }}
        </button>
        <ul uiNavigationMenuList data-part="navbar-mega-menus">
          @for (m of state().menus; track m.id) {
            <li uiNavigationMenuItem [value]="m.id">
              <button uiNavigationMenuTrigger data-part="navbar-mega-trigger">{{ m.label }}</button>
              <div *uiNavigationMenuContent data-part="navbar-mega-content">
                @for (x of m.items; track x.id) {
                  <a uiNavigationMenuLink data-part="navbar-mega-item" [attr.href]="'#' + x.id" [attr.data-id]="x.id" [style.--hue]="x.hue" [style.--j]="x.j">
                    <i aria-hidden="true"></i>
                    <span><b>{{ x.title }}</b><small>{{ x.text }}</small></span>
                  </a>
                }
              </div>
            </li>
          }
          @for (l of state().links; track l.id) {
            <li uiNavigationMenuItem [value]="'link-' + l.id">
              <a uiNavigationMenuLink data-part="navbar-mega-link" [attr.href]="'#' + l.id" [attr.data-id]="l.t">{{ l.t }}</a>
            </li>
          }
        </ul>
        <div data-slot="navbar-mega-end">
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" (click)="controller.navigate('sign-in')">Sign in</button>
          <button type="button" data-slot="button" data-variant="solid" data-size="sm" (click)="controller.navigate('start')">{{ state().cta }}</button>
          <button type="button" data-slot="navbar-mega-burger" aria-label="Menu" [attr.aria-expanded]="state().mobile ? 'true' : 'false'" (click)="controller.menu()"><i></i><i></i></button>
        </div>
        <div *uiNavigationMenuViewport="{ sideOffset: 12 }" data-part="navbar-mega-panel"></div>
      </nav>
      @if (state().mobile) {
        <div data-slot="navbar-mega-sheet">
          @for (m of state().menus; track m.id) {
            <div>
              <h3>{{ m.label }}</h3>
              @for (x of m.items; track x.id) {
                <button type="button" (click)="controller.navigate(x.id)">{{ x.title }}</button>
              }
            </div>
          }
          <div>
            @for (l of state().links; track l.id) {
              <button type="button" (click)="controller.navigate(l.t)">{{ l.t }}</button>
            }
          </div>
        </div>
      }
      <div data-slot="navbar-mega-page" aria-hidden="true"><i></i><i></i><i></i></div>
    </section>
  `,
})
export class NavbarMega {
  readonly brand = input.required<string>()
  readonly menus = input.required<MegaMenu[]>()
  readonly links = input<string[]>()
  readonly cta = input<string>()
  readonly navigate = output<{ id: string }>()
  /** The class on <us-navbar-mega>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNavbarMega({
    brand: undefined as unknown as string,
    menus: [] as MegaMenu[],
    links: undefined,
    cta: undefined,
    onNavigate: (event) => this.navigate.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setBrand(this.brand()))
    effect(() => this.controller.setMenus(this.menus()))
    effect(() => this.controller.setLinks(this.links()))
    effect(() => this.controller.setCta(this.cta()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="navbar-mega"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'navbar-mega', controller: this.controller, agent: {'actions':{'show':'Open a menu’s panel: pass the menu id.','toggle':'Open a menu’s panel, or close it: pass the menu id.','menu':'Open or close the whole menu (narrow screens).','navigate':'Follow a link: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
