// Generated from registry/deploy-pipeline/deploy-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
// A deploy pipeline whose stages run one after another, each with a spinner and a clock and the connector filling as it finishes; a failed stage can be retried.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDeployPipeline, type Stage } from '@uispace/core/deploy-pipeline'

@Component({
  selector: 'us-deploy-pipeline',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="deploy-pipeline" data-us [attr.data-running]="state().running ? '' : undefined" [attr.data-failed]="state().failed ? '' : undefined" [attr.data-done]="state().done ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="deploy-pipeline-head">
        <p aria-live="polite">{{ state().summary }}</p>
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" data-agent-confirm="Run the deploy pipeline." [disabled]="state().running" (click)="controller.deploy()">{{ state().action }}</button>
      </header>
      <ol data-slot="deploy-pipeline-stages">
        @for (s of state().stages; track s.id) {
          <li data-slot="deploy-pipeline-stage" [attr.data-status]="s.status" [attr.aria-label]="s.label" [style.--i]="s.i">
            <span data-slot="deploy-pipeline-dot" aria-hidden="true"></span>
            <b>{{ s.name }}</b>
            <small>{{ s.time }}</small>
          </li>
        }
      </ol>
    </section>
  `,
})
export class DeployPipeline {
  readonly stages = input.required<Stage[]>()
  readonly speed = input<number>()
  readonly finish = output<{ ok: boolean; stage?: string }>()
  /** The class on <us-deploy-pipeline>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDeployPipeline({
    stages: [] as Stage[],
    speed: undefined,
    onFinish: (event) => this.finish.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setStages(this.stages()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="deploy-pipeline"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'deploy-pipeline', controller: this.controller, agent: {'actions':{'deploy':'Run the deploy pipeline.'},'confirm':{'deploy':'Run the deploy pipeline.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
