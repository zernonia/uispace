// Generated from registry/api-explorer/api-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
// An API explorer: pick an endpoint, Send, and see the request and the JSON that comes back.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createApiExplorer, type Endpoint } from '@uiverse/core/blocks/api-explorer'
import { NativeSelect } from './native-select'
import { Spinner } from './spinner'
import { CodeBlock } from './code-block'
import { JsonViewer } from './json-viewer'

@Component({
  selector: 'uv-api-explorer',
  imports: [NgTemplateOutlet, NativeSelect, Spinner, CodeBlock, JsonViewer],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="api-explorer" data-block [attr.data-visible]="state().visible ? '' : undefined">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="api-explorer-bar">
        <uv-native-select [options]="state().options" [value]="state().id" (valueChange)="controller.pick($event.value)"></uv-native-select>
        <button type="button" data-slot="button" [disabled]="state().loading" (click)="controller.send()">
          @if (state().loading) {
            <uv-spinner size="sm" label="Sending"></uv-spinner>
          }
          Send
        </button>
        <span data-slot="block-note" aria-live="polite">{{ state().status }}</span>
      </div>
      <div data-slot="api-explorer-grid">
        <uv-code-block filename="request.sh" [code]="state().code"></uv-code-block>
        @if (state().sent) {
          <uv-json-viewer label="response" [data]="state().response" [expand]="2"></uv-json-viewer>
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="api-explorer"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
