<script lang="ts">
  // Generated from registry/deploy-pipeline/deploy-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
  // A deploy pipeline whose stages run one after another, each with a spinner and a clock and the connector filling as it finishes; a failed stage can be retried.
  import { onMount, untrack } from 'svelte'
  import { createDeployPipeline, type Stage } from '@uispace/core/deploy-pipeline'

  let { stages, speed, onfinish, class: className }: {
    stages: Stage[]
    speed?: number
    onfinish?: (event: { ok: boolean; stage?: string }) => void
    class?: string
  } = $props()

  const controller = createDeployPipeline({
    stages: untrack(() => stages),
    speed: untrack(() => speed),
    onFinish: (event) => onfinish?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setStages(stages))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'deploy-pipeline', controller: controller, agent: {'actions':{'deploy':'Run the deploy pipeline.'},'confirm':{'deploy':'Run the deploy pipeline.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="deploy-pipeline" data-us="" bind:this={root} data-running={view.running ? '' : undefined} data-failed={view.failed ? '' : undefined} data-done={view.done ? '' : undefined} class={className}>
  <header data-slot="deploy-pipeline-head">
    <p aria-live="polite">{view.summary}</p>
    <button type="button" data-slot="button" data-variant="solid" data-size="sm" data-agent-confirm="Run the deploy pipeline." disabled={view.running} onclick={() => controller.deploy()}>{view.action}</button>
  </header>
  <ol data-slot="deploy-pipeline-stages">
    {#each view.stages as s (s.id)}
      <li data-slot="deploy-pipeline-stage" data-status={s.status} aria-label={s.label} style:--i={s.i}>
        <span data-slot="deploy-pipeline-dot" aria-hidden="true"></span>
        <b>{s.name}</b>
        <small>{s.time}</small>
      </li>
    {/each}
  </ol>
</section>
