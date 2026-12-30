// Generated from registry/tool-call/tool-call.spec.mjs: edit the spec, then run `pnpm generate`.
// What an agent wants to run, with its inputs, and a clear Allow or Deny. Once it runs it folds to one line you can open for the result.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createToolCall, type ToolCallStatus } from '@uispace/core/tool-call'

@Component({
  selector: 'us-tool-call',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="tool-call" data-us [attr.data-status]="state().status" [attr.data-open]="state().open ? '' : undefined" [attr.class]="hostClass()">
      <button type="button" data-slot="tool-call-head" [attr.aria-expanded]="state().open ? 'true' : 'false'" (click)="controller.toggle()">
        <span data-slot="tool-call-mark" aria-hidden="true"></span>
        <code>{{ state().name }}</code>
        <span data-slot="tool-call-word">{{ state().word }}</span>
        @if (state().time) {
          <small>{{ state().time }}</small>
        }
        <i data-slot="tool-call-caret" aria-hidden="true"></i>
      </button>
      <div data-slot="tool-call-panel" [inert]="state().open ? undefined : true">
        <div data-slot="tool-call-body">
          @if (state().summary) {
            <p>{{ state().summary }}</p>
          }
          <dl data-slot="tool-call-input">
            @for (r of state().rows; track r.key) {
              <div><dt>{{ r.key }}</dt><dd>{{ r.value }}</dd></div>
            }
          </dl>
          @if (state().output) {
            <pre data-slot="tool-call-output" tabindex="0" aria-label="Result">{{ state().output }}</pre>
          }
        </div>
      </div>
      <div data-slot="tool-call-ask" [attr.data-show]="state().ask ? '' : undefined" [inert]="state().ask ? undefined : true">
        <div>
          <button type="button" data-slot="tool-call-allow" data-agent-confirm="Let this tool run?" (click)="controller.approve(false)">Allow once</button>
          @if (state().always) {
            <button type="button" data-slot="tool-call-always" data-agent-confirm="Let this tool run?" (click)="controller.approve(true)">Always allow</button>
          }
          <button type="button" data-slot="tool-call-deny" (click)="controller.deny()">Deny</button>
        </div>
      </div>
    </section>
  `,
})
export class ToolCall {
  readonly name = input.required<string>()
  readonly status = input.required<ToolCallStatus>()
  readonly summary = input<string>()
  readonly input = input<Record<string, unknown>>()
  readonly output = input<string>()
  readonly duration = input<number>()
  readonly allowAlways = input<boolean>()
  readonly approve = output<{ always: boolean }>()
  readonly deny = output<object>()
  /** The class on <us-tool-call>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createToolCall({
    name: undefined as unknown as string,
    status: undefined as unknown as ToolCallStatus,
    summary: undefined,
    input: undefined,
    output: undefined,
    duration: undefined,
    allowAlways: undefined,
    onApprove: (event) => this.approve.emit(event),
    onDeny: (event) => this.deny.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setName(this.name()))
    effect(() => this.controller.setStatus(this.status()))
    effect(() => this.controller.setSummary(this.summary()))
    effect(() => this.controller.setInput(this.input()))
    effect(() => this.controller.setOutput(this.output()))
    effect(() => this.controller.setDuration(this.duration()))
    effect(() => this.controller.setAllowAlways(this.allowAlways()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="tool-call"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'tool-call', controller: this.controller, agent: {'actions':{'toggle':'Open or fold the details.','approve':'Let the tool run.','deny':'Refuse to let it run.'},'confirm':{'approve':'Let this tool run?'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
