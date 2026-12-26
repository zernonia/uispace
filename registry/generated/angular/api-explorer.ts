// Generated from registry/api-explorer/api-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
// An API explorer: pick an endpoint, Send, and see the request and the JSON that comes back.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createApiExplorer, type Endpoint } from '@uispace/core/blocks/api-explorer'
import { NativeSelect } from './native-select'
import { Spinner } from './spinner'
import { CodeBlock } from './code-block'
import { JsonViewer } from './json-viewer'

@Component({
  selector: 'us-api-explorer',
  imports: [NativeSelect, Spinner, CodeBlock, JsonViewer],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="api-explorer" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="api-explorer-bar">
        <us-native-select [options]="state().options" [value]="state().id" (valueChange)="controller.pick($event.value)"></us-native-select>
        <button type="button" data-slot="button" data-variant="solid" [disabled]="state().loading" (click)="controller.send()">
          @if (state().loading) {
            <us-spinner size="sm" label="Sending"></us-spinner>
          }
          Send
        </button>
        <span data-slot="block-note" aria-live="polite">{{ state().status }}</span>
      </div>
      <div data-slot="api-explorer-grid">
        <us-code-block filename="request.sh" [code]="state().code"></us-code-block>
        @if (state().sent) {
          <us-json-viewer label="response" [data]="state().response" [expand]="2"></us-json-viewer>
        } @else {
          <p data-slot="api-explorer-empty">{{ state().label }} — press Send to see the response.</p>
        }
      </div>
    </section>
  `,
})
export class ApiExplorer {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly endpoints = input.required<Endpoint[]>()
  readonly base = input<string>()
  readonly send = output<{ id: string }>()
  /** The class on <us-api-explorer>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createApiExplorer({
    heading: undefined,
    subheading: undefined,
    endpoints: [] as Endpoint[],
    base: undefined,
    onSend: (event) => this.send.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setEndpoints(this.endpoints()))
    effect(() => this.controller.setBase(this.base()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="api-explorer"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'api-explorer', controller: this.controller, agent: {'actions':{'pick':'Choose an endpoint: pass its id.','send':'Send the request for the chosen endpoint and show the response.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
