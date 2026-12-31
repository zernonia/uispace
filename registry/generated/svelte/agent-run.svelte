<script lang="ts">
  // Generated from registry/agent-run/agent-run.spec.mjs: edit the spec, then run `pnpm generate`.
  // An agent’s plan as it happens: steps tick off, sub-agents nest under the step that started them, and your next messages wait in a queue.
  import { onMount, untrack } from 'svelte'
  import { createAgentRun, type AgentStep, type AgentQueued } from '@uispace/core/agent-run'

  let { steps, heading, queue, onstop, onunqueue, class: className }: {
    steps: AgentStep[]
    heading?: string
    queue?: AgentQueued[]
    onstop?: (event: object) => void
    onunqueue?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createAgentRun({
    steps: untrack(() => steps),
    heading: untrack(() => heading),
    queue: untrack(() => queue),
    onStop: (event) => onstop?.(event),
    onUnqueue: (event) => onunqueue?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSteps(steps))
  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setQueue(queue))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'agent-run', controller: controller, agent: {'actions':{'toggle':'Show or fold the steps inside a step: pass its id.','stop':'Ask the run to stop.','unqueue':'Take a waiting message out of the queue: pass its id.'},'confirm':{'stop':'Stop this run?'},'live':['rows','part','summary','queue','queued']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="agent-run" data-us="" bind:this={root} data-running={view.running ? '' : undefined} class={className}>
  <header data-slot="agent-run-head">
    <svg data-slot="agent-run-ring" viewBox="0 0 20 20" aria-hidden="true" style:--part={view.part}>
      <circle cx="10" cy="10" r="7.5"></circle>
      <circle cx="10" cy="10" r="7.5" pathLength="1"></circle>
    </svg>
    <h3>{view.heading}</h3>
    <span data-slot="agent-run-count" aria-live="polite">{view.summary}</span>
    {#if view.running}
      <button type="button" data-slot="agent-run-stop" data-agent-confirm="Stop this run?" onclick={() => controller.stop()}>Stop</button>
    {/if}
  </header>
  <ol data-slot="agent-run-steps">
    {#each view.rows as r (r.id)}
      <li data-slot="agent-run-step" data-status={r.status} data-shut={r.shut ? '' : undefined} inert={r.shut ? true : undefined} style:--depth={r.depth}>
        <div>
          <span data-slot="agent-run-mark" aria-hidden="true"></span>
          <span data-slot="agent-run-body">
            <b>{r.title}</b>
            <span data-slot="sr-only">{r.word}</span>
            {#if r.detail}
              <small>{r.detail}</small>
            {/if}
          </span>
          {#if r.parent}
            <button type="button" data-slot="agent-run-fold" aria-expanded={r.open ? 'true' : 'false'} onclick={() => controller.toggle(r.id)}>
              {r.count}
              <span data-slot="sr-only"> steps inside</span>
              <i aria-hidden="true"></i>
            </button>
          {/if}
          {#if r.time}
            <time>{r.time}</time>
          {/if}
        </div>
      </li>
    {/each}
  </ol>
  {#if view.queue.length}
    <footer data-slot="agent-run-queue">
      <small>{view.queued}</small>
      <ul>
        {#each view.queue as q (q.id)}
          <li style:--i={q.i}>
            <span>{q.text}</span>
            <button type="button" aria-label="Remove from the queue" onclick={() => controller.unqueue(q.id)}></button>
          </li>
        {/each}
      </ul>
    </footer>
  {/if}
</section>
