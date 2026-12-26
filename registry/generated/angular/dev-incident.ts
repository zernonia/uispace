// Generated from registry/dev-incident/dev-incident.spec.mjs: edit the spec, then run `pnpm generate`.
// An incident in progress: status and stage, responders, and a timeline; Post update moves it on until it is resolved.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDevIncident, type Step, type LogLine, type Avatar } from '@uispace/core/blocks/dev-incident'
import { Status } from './status'
import { AvatarStack } from './avatar-stack'
import { Steps } from './steps'
import { LogViewer } from './log-viewer'

@Component({
  selector: 'us-dev-incident',
  imports: [Status, AvatarStack, Steps, LogViewer],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dev-incident" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="dev-incident-head">
        <div>
          <h3>{{ state().title }}</h3>
          <us-status [status]="state().status" [label]="state().statusLabel"></us-status>
        </div>
        <us-avatar-stack [items]="state().responders" [max]="4"></us-avatar-stack>
      </div>
      <us-steps [items]="state().steps" [current]="state().current"></us-steps>
      <div data-slot="block-actions">
        <small>Timeline</small>
        <button type="button" data-slot="button" [disabled]="state().resolved" (click)="controller.next()">{{ state().nextLabel }}</button>
      </div>
      <us-log-viewer heading="incident" [lines]="state().lines"></us-log-viewer>
    </section>
  `,
})
export class DevIncident {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly title = input.required<string>()
  readonly steps = input.required<Step[]>()
  readonly current = input<number>()
  readonly lines = input.required<LogLine[]>()
  readonly responders = input.required<Avatar[]>()
  readonly updates = input<string[]>()
  readonly resolve = output<{ title: string }>()
  /** The class on <us-dev-incident>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDevIncident({
    heading: undefined,
    subheading: undefined,
    title: undefined as unknown as string,
    steps: [] as Step[],
    current: undefined,
    lines: [] as LogLine[],
    responders: [] as Avatar[],
    updates: undefined,
    onResolve: (event) => this.resolve.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSteps(this.steps()))
    effect(() => this.controller.setCurrent(this.current()))
    effect(() => this.controller.setLines(this.lines()))
    effect(() => this.controller.setResponders(this.responders()))
    effect(() => this.controller.setUpdates(this.updates()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dev-incident"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dev-incident', controller: this.controller, agent: {'actions':{'next':'Post the next update, moving the incident on a stage.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
