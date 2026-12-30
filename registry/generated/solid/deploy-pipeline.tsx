// Generated from registry/deploy-pipeline/deploy-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
// A deploy pipeline whose stages run one after another, each with a spinner and a clock and the connector filling as it finishes; a failed stage can be retried.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createDeployPipeline, type Stage } from '@uispace/core/deploy-pipeline'

export interface DeployPipelineProps {
  stages: Stage[]
  speed?: number
  onFinish?: (event: { ok: boolean; stage?: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function DeployPipeline(props: DeployPipelineProps) {
  const controller = createDeployPipeline({
    stages: props.stages,
    speed: props.speed,
    onFinish: (event) => props.onFinish?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.stages, (value) => controller.setStages(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'deploy-pipeline', controller: controller, agent: {'actions':{'deploy':'Run the deploy pipeline.'},'confirm':{'deploy':'Run the deploy pipeline.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="deploy-pipeline" data-us="" ref={root} data-running={state().running ? '' : undefined} data-failed={state().failed ? '' : undefined} data-done={state().done ? '' : undefined} class={props.class}>
      <header data-slot="deploy-pipeline-head">
        <p aria-live="polite">{state().summary}</p>
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" data-agent-confirm="Run the deploy pipeline." disabled={state().running} onClick={() => controller.deploy()}>{state().action}</button>
      </header>
      <ol data-slot="deploy-pipeline-stages">
        <For each={state().stages} keyed={(s: any) => s.id}>
          {(s$: () => any) => (
            <li data-slot="deploy-pipeline-stage" data-status={s$().status} aria-label={s$().label} style={{ '--i': s$().i }}>
              <span data-slot="deploy-pipeline-dot" aria-hidden="true"></span>
              <b>{s$().name}</b>
              <small>{s$().time}</small>
            </li>
          )}
        </For>
      </ol>
    </section>
  )
}
