// Generated from registry/settings-developer/settings-developer.spec.mjs: edit the spec, then run `pnpm generate`.
// Developer settings: the API key (rotating it updates the example request), usage on the plan and a first request to copy.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSettingsDeveloper, type Usage } from '@uispace/core/blocks/settings-developer'
import { ApiKey } from './api-key'
import { CodeBlock } from './code-block'
import { UsageMeter } from './usage-meter'

@Component({
  selector: 'us-settings-developer',
  imports: [ApiKey, CodeBlock, UsageMeter],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="settings-developer" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="settings-developer-grid">
        <div data-slot="settings-developer-key" data-agent-secret>
          <us-api-key name="Production" [value]="state().key" (rotate)="controller.rotate($event.previous)"></us-api-key>
          <us-code-block filename="request.sh" [code]="state().code"></us-code-block>
        </div>
        <us-usage-meter [items]="state().usage" [plan]="state().plan"></us-usage-meter>
      </div>
    </section>
  `,
})
export class SettingsDeveloper {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly apiKey = input.required<string>()
  readonly usage = input.required<Usage[]>()
  readonly endpoint = input<string>()
  readonly plan = input<string>()
  readonly rotate = output<{ previous: string }>()
  /** The class on <us-settings-developer>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSettingsDeveloper({
    heading: undefined,
    subheading: undefined,
    apiKey: undefined as unknown as string,
    usage: [] as Usage[],
    endpoint: undefined,
    plan: undefined,
    onRotate: (event) => this.rotate.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setApiKey(this.apiKey()))
    effect(() => this.controller.setUsage(this.usage()))
    effect(() => this.controller.setEndpoint(this.endpoint()))
    effect(() => this.controller.setPlan(this.plan()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="settings-developer"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'settings-developer', controller: this.controller, agent: {'actions':[],'secret':['key','code']} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
