// Generated from registry/agent-run/agent-run.spec.mjs: edit the spec, then run `pnpm generate`.
// An agent’s plan as it happens: steps tick off, sub-agents nest under the step that started them, and your next messages wait in a queue.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createAgentRun, type AgentStep, type AgentQueued } from '@uispace/core/agent-run'

@Component({
  selector: 'us-agent-run',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="agent-run" data-us [attr.data-running]="state().running ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="agent-run-head">
        <svg data-slot="agent-run-ring" viewBox="0 0 20 20" aria-hidden="true" [style.--part]="state().part">
          <circle cx="10" cy="10" r="7.5"></circle>
          <circle cx="10" cy="10" r="7.5" pathLength="1"></circle>
        </svg>
        <h3>{{ state().heading }}</h3>
        <span data-slot="agent-run-count" aria-live="polite">{{ state().summary }}</span>
        @if (state().running) {
          <button type="button" data-slot="agent-run-stop" data-agent-confirm="Stop this run?" (click)="controller.stop()">Stop</button>
        }
      </header>
      <ol data-slot="agent-run-steps">
        @for (r of state().rows; track r.id) {
          <li data-slot="agent-run-step" [attr.data-status]="r.status" [attr.data-shut]="r.shut ? '' : undefined" [inert]="r.shut ? true : undefined" [style.--depth]="r.depth">
            <div>
              <span data-slot="agent-run-mark" aria-hidden="true"></span>
              <span data-slot="agent-run-body">
                <b>{{ r.title }}</b>
                <span data-slot="sr-only">{{ r.word }}</span>
                @if (r.detail) {
                  <small>{{ r.detail }}</small>
                }
              </span>
              @if (r.parent) {
                <button type="button" data-slot="agent-run-fold" [attr.aria-expanded]="r.open ? 'true' : 'false'" (click)="controller.toggle(r.id)">
                  {{ r.count }}
                  <span data-slot="sr-only"> steps inside</span>
                  <i aria-hidden="true"></i>
                </button>
              }
              @if (r.time) {
                <time>{{ r.time }}</time>
              }
            </div>
          </li>
        }
      </ol>
      @if (state().queue.length) {
        <footer data-slot="agent-run-queue">
          <small>{{ state().queued }}</small>
          <ul>
            @for (q of state().queue; track q.id) {
              <li [style.--i]="q.i">
                <span>{{ q.text }}</span>
                <button type="button" aria-label="Remove from the queue" (click)="controller.unqueue(q.id)"></button>
              </li>
            }
          </ul>
        </footer>
      }
    </section>
  `,
})
export class AgentRun {
  readonly steps = input.required<AgentStep[]>()
  readonly heading = input<string>()
  readonly queue = input<AgentQueued[]>()
  readonly stop = output<object>()
  readonly unqueue = output<{ id: string }>()
  /** The class on <us-agent-run>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAgentRun({
    steps: [] as AgentStep[],
    heading: undefined,
    queue: undefined,
    onStop: (event) => this.stop.emit(event),
    onUnqueue: (event) => this.unqueue.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSteps(this.steps()))
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setQueue(this.queue()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="agent-run"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'agent-run', controller: this.controller, agent: {'actions':{'toggle':'Show or fold the steps inside a step: pass its id.','stop':'Ask the run to stop.','unqueue':'Take a waiting message out of the queue: pass its id.'},'confirm':{'stop':'Stop this run?'},'live':['rows','part','summary','queue','queued']} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
