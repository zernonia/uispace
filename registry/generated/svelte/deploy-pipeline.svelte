<script lang="ts">
  // Generated from registry/deploy-pipeline/deploy-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
  // A deploy pipeline whose stages run one after another, each with a spinner and a clock and the connector filling as it finishes; a failed stage can be retried.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDeployPipeline, type Stage } from '@uiverse/core/deploy-pipeline'

  let { stages, speed, onfinish }: {
    stages: Stage[]
    speed?: number
    onfinish?: (event: { ok: boolean; stage?: string }) => void
  } = $props()

  const controller = createDeployPipeline({
    stages: untrack(() => stages),
    speed: untrack(() => speed),
    onFinish: (event) => onfinish?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setStages(stages))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="deploy-pipeline" bind:this={root} data-running={state.running ? '' : undefined} data-failed={state.failed ? '' : undefined} data-done={state.done ? '' : undefined}>
  <header data-slot="deploy-pipeline-head">
    <p aria-live="polite">{state.summary}</p>
    <button type="button" data-slot="button" data-variant="solid" data-size="sm" disabled={state.running} onclick={() => controller.deploy()}>{state.action}</button>
  </header>
  <ol data-slot="deploy-pipeline-stages">
    {#each state.stages as s (s.id)}
      <li data-slot="deploy-pipeline-stage" data-status={s.status} aria-label={s.label} style:--i={s.i}>
        <span data-slot="deploy-pipeline-dot" aria-hidden="true"></span>
        <b>{s.name}</b>
        <small>{s.time}</small>
      </li>
    {/each}
  </ol>
</section>
