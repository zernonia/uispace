'use client'
// Generated from registry/deploy-pipeline/deploy-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
// A deploy pipeline whose stages run one after another, each with a spinner and a clock and the connector filling as it finishes; a failed stage can be retried.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createDeployPipeline, type Stage } from '@uispace/core/deploy-pipeline'

export interface DeployPipelineProps {
  stages: Stage[]
  speed?: number
  onFinish?: (event: { ok: boolean; stage?: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function DeployPipeline(props: DeployPipelineProps) {
  const [controller] = useState(() => createDeployPipeline({ stages: props.stages, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onFinish: props.onFinish })
  })
  useEffect(() => controller.setStages(props.stages), [controller, props.stages])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'deploy-pipeline', controller: controller, agent: {'actions':{'deploy':'Run the deploy pipeline.'},'confirm':{'deploy':'Run the deploy pipeline.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="deploy-pipeline" data-us="" ref={root} data-running={state.running ? '' : undefined} data-failed={state.failed ? '' : undefined} data-done={state.done ? '' : undefined} className={props.className}>
      <header data-slot="deploy-pipeline-head">
        <p aria-live="polite">{state.summary}</p>
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" data-agent-confirm="Run the deploy pipeline." disabled={state.running} onClick={() => controller.deploy()}>{state.action}</button>
      </header>
      <ol data-slot="deploy-pipeline-stages">
        {state.stages.map((s) => (
          <li key={s.id} data-slot="deploy-pipeline-stage" data-status={s.status} aria-label={s.label} style={{ '--i': s.i } as CSSProperties}>
            <span data-slot="deploy-pipeline-dot" aria-hidden="true"></span>
            <b>{s.name}</b>
            <small>{s.time}</small>
          </li>
        ))}
      </ol>
    </section>
  )
}
