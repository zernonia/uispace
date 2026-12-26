'use client'
// Generated from registry/dashboard-deploys/dashboard-deploys.spec.mjs: edit the spec, then run `pnpm generate`.
// Deploys: run the pipeline, see the commits going out, and watch the result land in the build log.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function DashboardDeploys(props: DashboardDeploysProps) {
  const [controller] = useState(() => createDashboardDeploys({ heading: props.heading, subheading: props.subheading, stages: props.stages, commits: props.commits, lines: props.lines, branch: props.branch }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onFinish: props.onFinish })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setStages(props.stages), [controller, props.stages])
  useEffect(() => controller.setCommits(props.commits), [controller, props.commits])
  useEffect(() => controller.setLines(props.lines), [controller, props.lines])
  useEffect(() => controller.setBranch(props.branch), [controller, props.branch])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dashboard-deploys', controller: controller, agent: {'actions':[]} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dashboard-deploys" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <p data-slot="block-note" data-bar="" aria-live="polite" data-tone={state.result}>{state.resultText}</p>
      <div data-slot="dashboard-deploys-grid">
        <DeployPipeline stages={state.stages} onFinish={($event) => controller.finish($event.ok, $event.stage)} />
        <CommitList commits={state.commits} branch={state.branch} />
        <LogViewer heading="production" lines={state.lines} />
      </div>
    </section>
  )
}
