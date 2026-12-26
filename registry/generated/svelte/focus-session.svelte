<script lang="ts">
  // Generated from registry/focus-session/focus-session.spec.mjs: edit the spec, then run `pnpm generate`.
  // A focus session: a timer beside today’s tasks; finished sessions are counted and ticked tasks fill the ring.
  import { onMount, untrack } from 'svelte'
  import { createFocusSession, type Todo } from '@uispace/core/blocks/focus-session'
  import Timer from './timer.svelte'
  import ProgressRing from './progress-ring.svelte'
  import TodoCheck from './todo-check.svelte'

  let { heading, subheading, tasks, minutes, onsession, class: className }: {
    heading?: string
    subheading?: string
    tasks: Todo[]
    minutes?: number
    onsession?: (event: { sessions: number }) => void
    class?: string
  } = $props()

  const controller = createFocusSession({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    tasks: untrack(() => tasks),
    minutes: untrack(() => minutes),
    onSession: (event) => onsession?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setTasks(tasks))
  $effect(() => controller.setMinutes(minutes))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'focus-session', controller: controller, agent: {'actions':{'complete':'Count one finished focus session.','toggle':'Tick or untick a task: pass its id and true or false.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="focus-session" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="focus-session-grid">
    <article data-slot="block-panel" data-panel="timer">
      <header data-slot="block-panel-head"><h3>Focus</h3></header>
      <Timer duration={view.duration} oncomplete={() => controller.complete()} />
      <div data-slot="focus-session-dots" aria-hidden="true">
        {#each view.dots as d (d.id)}
          <i data-on={d.on ? '' : undefined}></i>
        {/each}
      </div>
      <p data-slot="block-note" aria-live="polite">{view.sessionText}</p>
    </article>
    <article data-slot="block-panel" data-panel="tasks">
      <header data-slot="block-panel-head"><h3>Today</h3></header>
      <div data-slot="focus-session-progress">
        <ProgressRing value={view.percent} />
        <b>{view.doneText}</b>
      </div>
      <TodoCheck items={view.tasks} ontoggle={($event) => controller.toggle($event.item.id, $event.done)} />
    </article>
  </div>
</section>
