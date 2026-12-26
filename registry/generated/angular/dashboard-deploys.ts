// Generated from registry/dashboard-deploys/dashboard-deploys.spec.mjs: edit the spec, then run `pnpm generate`.
// Deploys: run the pipeline, see the commits going out, and watch the result land in the build log.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDashboardDeploys, type Stage, type Commit, type LogLine } from '@uispace/core/blocks/dashboard-deploys'
import { DeployPipeline } from './deploy-pipeline'
import { CommitList } from './commit-list'
import { LogViewer } from './log-viewer'

@Component({
  selector: 'us-dashboard-deploys',
  imports: [DeployPipeline, CommitList, LogViewer],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dashboard-deploys" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <p data-slot="block-note" data-bar aria-live="polite" [attr.data-tone]="state().result">{{ state().resultText }}</p>
      <div data-slot="dashboard-deploys-grid">
        <us-deploy-pipeline [stages]="state().stages" (finish)="controller.finish($event.ok, $event.stage)"></us-deploy-pipeline>
        <us-commit-list [commits]="state().commits" [branch]="state().branch"></us-commit-list>
        <us-log-viewer heading="production" [lines]="state().lines"></us-log-viewer>
      </div>
    </section>
  `,
})
export class DashboardDeploys {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly stages = input.required<Stage[]>()
  readonly commits = input.required<Commit[]>()
  readonly lines = input.required<LogLine[]>()
  readonly branch = input<string>()
  readonly finish = output<{ ok: boolean; stage?: string }>()
  /** The class on <us-dashboard-deploys>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDashboardDeploys({
    heading: undefined,
    subheading: undefined,
    stages: [] as Stage[],
    commits: [] as Commit[],
    lines: [] as LogLine[],
    branch: undefined,
    onFinish: (event) => this.finish.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setStages(this.stages()))
    effect(() => this.controller.setCommits(this.commits()))
    effect(() => this.controller.setLines(this.lines()))
    effect(() => this.controller.setBranch(this.branch()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dashboard-deploys"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dashboard-deploys', controller: this.controller, agent: {'actions':[]} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
