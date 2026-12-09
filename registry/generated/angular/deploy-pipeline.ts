// Generated from registry/deploy-pipeline/deploy-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
// A deploy pipeline whose stages run one after another, each with a spinner and a clock and the connector filling as it finishes; a failed stage can be retried.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createDeployPipeline, type Stage } from '@uiverse/core/deploy-pipeline'

@Component({
  selector: 'uv-deploy-pipeline',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="deploy-pipeline" [attr.data-running]="state().running ? '' : undefined" [attr.data-failed]="state().failed ? '' : undefined" [attr.data-done]="state().done ? '' : undefined">
      <header data-slot="deploy-pipeline-head">
        <p aria-live="polite">{{ state().summary }}</p>
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" [disabled]="state().running" (click)="controller.deploy()">{{ state().action }}</button>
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="deploy-pipeline"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
