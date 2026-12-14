// Generated from registry/navbar-mega/navbar-mega.spec.mjs: edit the spec, then run `pnpm generate`.
// A navigation bar whose menus share one panel: moving between them slides the content and resizes the panel; on narrow screens it folds into a menu button.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createNavbarMega, type MegaMenu } from '@uispace/core/blocks/navbar-mega'

@Component({
  selector: 'us-navbar-mega',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="navbar-mega" data-block [attr.data-open]="state().open ? '' : undefined" [attr.data-mobile]="state().mobile ? '' : undefined">
      <nav data-slot="navbar-mega-bar" aria-label="Main" (pointerleave)="controller.leave()">
        <button type="button" data-slot="navbar-mega-brand" (click)="controller.navigate('home')">
          <i aria-hidden="true">{{ state().mark }}</i>
          {{ state().brand }}
        </button>
        <ul data-slot="navbar-mega-menus">
          @for (m of state().menus; track m.id) {
            <li>
              <button type="button" data-slot="navbar-mega-trigger" [attr.aria-expanded]="m.on ? 'true' : 'false'" (pointerenter)="controller.show(m.id)" (click)="controller.toggle(m.id)">{{ m.label }}<i aria-hidden="true"></i></button>
            </li>
          }
          @for (l of state().links; track l.id) {
            <li>
              <button type="button" data-slot="navbar-mega-trigger" (pointerenter)="controller.leave()" (click)="controller.navigate(l.t)">{{ l.t }}</button>
            </li>
          }
        </ul>
        <div data-slot="navbar-mega-end">
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" (click)="controller.navigate('sign-in')">Sign in</button>
          <button type="button" data-slot="button" data-variant="solid" data-size="sm" (click)="controller.navigate('start')">{{ state().cta }}</button>
          <button type="button" data-slot="navbar-mega-burger" aria-label="Menu" [attr.aria-expanded]="state().mobile ? 'true' : 'false'" (click)="controller.menu()"><i></i><i></i></button>
        </div>
        <div data-slot="navbar-mega-panel" role="presentation" (pointerenter)="controller.stay()">
          @for (p of state().panel; track p.id) {
            <div data-slot="navbar-mega-content" role="region" [attr.data-dir]="state().dir" [attr.aria-label]="p.label">
              @for (x of p.items; track x.id) {
                <button type="button" data-slot="navbar-mega-item" (click)="controller.navigate(x.id)" [style.--hue]="x.hue" [style.--j]="x.j">
                  <i aria-hidden="true"></i>
                  <span><b>{{ x.title }}</b><small>{{ x.text }}</small></span>
                </button>
              }
            </div>
          }
        </div>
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
