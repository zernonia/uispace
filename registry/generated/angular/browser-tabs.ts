// Generated from registry/browser-tabs/browser-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// A browser’s tab strip: tabs squeeze in and out as they open and close, the active one joins the toolbar below, and the address follows it.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createBrowserTabs, type BrowserTab } from '@uiverse/core/browser-tabs'

@Component({
  selector: 'uv-browser-tabs',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="browser-tabs">
      <div data-slot="browser-tabs-strip" role="tablist" aria-label="Tabs">
        <span data-slot="browser-tabs-lights" aria-hidden="true"><i></i><i></i><i></i></span>
        @for (t of state().tabs; track t.id) {
          <div data-slot="browser-tabs-tab" [attr.data-active]="t.on ? '' : undefined" [style.--hue]="t.hue" [style.--i]="t.i">
            <button type="button" role="tab" [attr.aria-selected]="t.on ? 'true' : 'false'" (click)="controller.select(t.id)">
              <span data-slot="browser-tabs-icon" aria-hidden="true">{{ t.initial }}</span>
              <span data-slot="browser-tabs-title">{{ t.title }}</span>
            </button>
            <button type="button" data-slot="browser-tabs-close" [attr.aria-label]="t.closeLabel" (click)="controller.close(t.id)">×</button>
          </div>
        }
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

  protected readonly controller = createBrowserTabs({
    tabs: [] as BrowserTab[],
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTabs(this.tabs()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="browser-tabs"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
