// Generated from registry/dashboard-deploys/dashboard-deploys.spec.mjs: edit the spec, then run `pnpm generate`.
// Deploys: run the pipeline, see the commits going out, and watch the result land in the build log.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createDashboardDeploys, type Stage, type Commit, type LogLine } from '@uispace/core/blocks/dashboard-deploys'
import { DeployPipeline } from './deploy-pipeline'
import { CommitList } from './commit-list'
import { LogViewer } from './log-viewer'

export interface DashboardDeploysProps {
  heading?: string
  subheading?: string
  stages: Stage[]
  commits: Commit[]
  lines: LogLine[]
  branch?: string
  onFinish?: (event: { ok: boolean; stage?: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function DashboardDeploys(props: DashboardDeploysProps) {
  const controller = createDashboardDeploys({
    heading: props.heading,
    subheading: props.subheading,
    stages: props.stages,
    commits: props.commits,
    lines: props.lines,
    branch: props.branch,
    onFinish: (event) => props.onFinish?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.stages, (value) => controller.setStages(value))
  createEffect(() => props.commits, (value) => controller.setCommits(value))
  createEffect(() => props.lines, (value) => controller.setLines(value))
  createEffect(() => props.branch, (value) => controller.setBranch(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-deploys', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dashboard-deploys" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <p data-slot="block-note" data-bar="" aria-live="polite" data-tone={state().result}>{state().resultText}</p>
      <div data-slot="dashboard-deploys-grid">
        <DeployPipeline stages={state().stages} onFinish={($event) => controller.finish($event.ok, $event.stage)} />
        <CommitList commits={state().commits} branch={state().branch} />
        <LogViewer heading="production" lines={state().lines} />
      </div>
    </section>
  )
}
