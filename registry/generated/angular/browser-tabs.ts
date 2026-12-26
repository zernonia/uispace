// Generated from registry/browser-tabs/browser-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// A browser’s tab strip: tabs squeeze in and out as they open and close, the active one joins the toolbar below, and the address follows it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createBrowserTabs, type BrowserTab } from '@uispace/core/browser-tabs'

@Component({
  selector: 'us-browser-tabs',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="browser-tabs" data-us [attr.class]="hostClass()">
      <div data-slot="browser-tabs-strip">
        <span data-slot="browser-tabs-lights" aria-hidden="true"><i></i><i></i><i></i></span>
        <div data-slot="browser-tabs-list" role="tablist" aria-label="Tabs">
          @for (t of state().tabs; track t.id) {
            <div data-slot="browser-tabs-tab" role="presentation" [attr.data-id]="t.id" [attr.data-active]="t.on ? '' : undefined" [style.--hue]="t.hue" [style.--i]="t.i">
              <button type="button" role="tab" aria-keyshortcuts="Delete" [attr.aria-selected]="t.on ? 'true' : 'false'" [attr.tabindex]="t.on ? 0 : -1" (click)="controller.select(t.id)">
                <span data-slot="browser-tabs-icon" aria-hidden="true">{{ t.initial }}</span>
                <span data-slot="browser-tabs-title">{{ t.title }}</span>
              </button>
              <button type="button" data-slot="browser-tabs-close" tabindex="-1" aria-hidden="true" (click)="controller.close(t.id)">×</button>
            </div>
          }
        </div>
        <button type="button" data-slot="browser-tabs-new" aria-label="New tab" (click)="controller.open()">+</button>
      </div>
      <div data-slot="browser-tabs-bar"><span data-slot="browser-tabs-url">{{ state().url }}</span></div>
      <div data-slot="browser-tabs-page" role="tabpanel">
        @if (state().empty) {
          <p>No tabs open. Press + for one.</p>
        } @else {
          <p><b>{{ state().title }}</b></p>
        }
      </div>
    </div>
  `,
})
export class BrowserTabs {
  readonly tabs = input.required<BrowserTab[]>()
  readonly select = output<{ id: string }>()
  /** The class on <us-browser-tabs>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBrowserTabs({
    tabs: [] as BrowserTab[],
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTabs(this.tabs()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="browser-tabs"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'browser-tabs', controller: this.controller, agent: {'actions':{'select':'Switch to a tab: pass its id.','close':'Close a tab: pass its id.','open':'Open a new tab.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
