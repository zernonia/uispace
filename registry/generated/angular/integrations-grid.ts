// Generated from registry/integrations-grid/integrations-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A searchable grid of integrations filtered by category; each Connect button turns into a ticked "Connected".

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createIntegrationsGrid, type Integration } from '@uispace/core/blocks/integrations-grid'

@Component({
  selector: 'us-integrations-grid',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="integrations-grid" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="block-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
      <div data-slot="integrations-grid-toolbar">
        <div data-slot="integrations-grid-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input type="search" data-slot="integrations-grid-search" aria-label="Search integrations" placeholder="Search integrations" autocomplete="off" />
        </div>
        <div data-slot="integrations-grid-chips" role="group" aria-label="Categories">
          @for (c of state().chips; track c.id) {
            <button type="button" data-slot="integrations-grid-chip" [attr.aria-pressed]="c.on ? 'true' : 'false'" (click)="controller.filter(c.id)">{{ c.label }}</button>
          }
        </div>
      </div>
      <ul data-slot="integrations-grid-list">
        @for (i of state().cards; track i.id) {
          <li data-slot="integrations-grid-card" [style.--i]="i.index" [style.--hue]="i.hue">
            <span data-slot="integrations-grid-logo" aria-hidden="true">{{ i.initial }}</span>
            <div data-slot="integrations-grid-copy">
              <h3>{{ i.name }}</h3>
              <p data-slot="integrations-grid-category">{{ i.category }}</p>
              <p>{{ i.text }}</p>
            </div>
            <button type="button" data-slot="integrations-grid-connect" [attr.aria-pressed]="i.connected ? 'true' : 'false'" (click)="controller.toggle(i.id)">
              <span>{{ i.connected ? 'Connected' : 'Connect' }}</span>
              <span data-slot="sr-only">{{ ' ' + i.name }}</span>
            </button>
          </li>
        }
      </ul>
      @if (state().empty) {
        <p data-slot="integrations-grid-empty">No integrations match “{{ state().query }}”.</p>
      }
    </section>
  `,
})
export class IntegrationsGrid {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly items = input.required<Integration[]>()
  readonly connect = output<{ id: string; connected: boolean }>()
  /** The class on <us-integrations-grid>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createIntegrationsGrid({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Integration[],
    onConnect: (event) => this.connect.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="integrations-grid"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'integrations-grid', controller: this.controller, agent: {'actions':{'filter':'Show one category: pass its name as on the chip.','toggle':'Connect or disconnect an integration: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
