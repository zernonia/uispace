// Generated from registry/integration-hub/integration-hub.spec.mjs: edit the spec, then run `pnpm generate`.
// An integration hub: switch integrations on and beams draw from them into your app.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createIntegrationHub, type Integration, type BeamNode } from '@uispace/core/blocks/integration-hub'
import { AnimatedBeam } from './animated-beam'

@Component({
  selector: 'us-integration-hub',
  imports: [AnimatedBeam],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="integration-hub" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="integration-hub-grid">
        <ul data-slot="integration-hub-list">
          @for (x of state().list; track x.id) {
            <li>
              <span data-slot="integration-hub-icon" aria-hidden="true">{{ x.icon }}</span>
              <div><b>{{ x.label }}</b><small>{{ x.text }}</small></div>
              <button type="button" role="switch" data-slot="integration-hub-switch" [attr.aria-checked]="x.on ? 'true' : 'false'" [attr.aria-label]="x.label2" (click)="controller.toggle(x.id)"><i></i></button>
            </li>
          }
        </ul>
        <article data-slot="block-panel" data-panel="flow">
          <header data-slot="block-panel-head">
            <h3>Data flow</h3>
            <span data-slot="block-note" aria-live="polite">{{ state().count }}</span>
          </header>
          <us-animated-beam [from]="state().from" [to]="state().to" [hub]="state().hub"></us-animated-beam>
        </article>
      </div>
    </section>
  `,
})
export class IntegrationHub {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly integrations = input.required<Integration[]>()
  readonly hub = input<string>()
  readonly outputs = input<BeamNode[]>()
  readonly toggle = output<{ id: string; on: boolean }>()
  /** The class on <us-integration-hub>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createIntegrationHub({
    heading: undefined,
    subheading: undefined,
    integrations: [] as Integration[],
    hub: undefined,
    outputs: undefined,
    onToggle: (event) => this.toggle.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setIntegrations(this.integrations()))
    effect(() => this.controller.setHub(this.hub()))
    effect(() => this.controller.setOutputs(this.outputs()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="integration-hub"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'integration-hub', controller: this.controller, agent: {'actions':{'toggle':'Switch an integration on or off: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
