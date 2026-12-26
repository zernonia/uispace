// Generated from registry/app-launcher/app-launcher.spec.mjs: edit the spec, then run `pnpm generate`.
// A desktop: apps in a dock open their window, and a radial menu holds quick actions.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createAppLauncher, type DockItem, type RadialItem } from '@uispace/core/blocks/app-launcher'
import { RadialMenu } from './radial-menu'
import { Dock } from './dock'

@Component({
  selector: 'us-app-launcher',
  imports: [RadialMenu, Dock],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="app-launcher" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="app-launcher-desk">
        @if (state().open) {
          <div data-slot="app-launcher-window" role="dialog" [attr.aria-label]="state().title" [style.--app]="state().color">
            <header>
              <button type="button" aria-label="Close" (click)="controller.close()"></button>
              <i></i>
              <i></i>
              <b>{{ state().title }}</b>
            </header>
            <div>
              <span aria-hidden="true">{{ state().icon }}</span>
              <p>{{ state().title }} is open.</p>
            </div>
          </div>
        }
        <div data-slot="app-launcher-menu">
          <us-radial-menu [items]="state().actions" (select)="controller.action($event.item.label)"></us-radial-menu>
          <small aria-live="polite">{{ state().last }}</small>
        </div>
        <us-dock [items]="state().apps" (select)="controller.open($event.item.id)"></us-dock>
      </div>
    </section>
  `,
})
export class AppLauncher {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly apps = input.required<DockItem[]>()
  readonly actions = input.required<RadialItem[]>()
  readonly open = output<{ id: string }>()
  /** The class on <us-app-launcher>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAppLauncher({
    heading: undefined,
    subheading: undefined,
    apps: [] as DockItem[],
    actions: [] as RadialItem[],
    onOpen: (event) => this.open.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setApps(this.apps()))
    effect(() => this.controller.setActions(this.actions()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="app-launcher"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'app-launcher', controller: this.controller, agent: {'actions':{'open':'Open an app window: pass the app id.','close':'Close the open window.','action':'Run a quick action from the radial menu: pass its label.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
