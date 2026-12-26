<script lang="ts">
  // Generated from registry/onboarding-checklist/onboarding-checklist.spec.mjs: edit the spec, then run `pnpm generate`.
  // An onboarding checklist: a ring fills as steps are done, the open step shows its detail and action, and finishing everything swaps in a well-done note.
  import { onMount, untrack } from 'svelte'
  import { createOnboardingChecklist, type OnboardingTask } from '@uispace/core/onboarding-checklist'

  let { tasks, heading, oncomplete, class: className }: {
    tasks: OnboardingTask[]
    heading?: string
    oncomplete?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createOnboardingChecklist({
    tasks: untrack(() => tasks),
    heading: untrack(() => heading),
    onComplete: (event) => oncomplete?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTasks(tasks))
  $effect(() => controller.setHeading(heading))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'onboarding-checklist', controller: controller, agent: {'actions':{'choose':'Open a step by its id, to show its detail.','complete':'Mark a step done by its id.','reset':'Mark every step not done.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="onboarding-checklist" data-us="" bind:this={root} data-finished={view.finished ? '' : undefined} class={className}>
  <header data-slot="onboarding-checklist-head">
    <span data-slot="onboarding-checklist-ring" aria-hidden="true" style:--pct={view.pct}></span>
    <div><h3>{view.heading}</h3><small>{view.count} done</small></div>
  </header>
  {#if view.finished}
    <div data-slot="onboarding-checklist-done">
      <b>You’re all set</b>
      <p>Everything is in place. Time to build something.</p>
      <button type="button" data-slot="button" data-variant="ghost" onclick={() => controller.reset()}>Start over</button>
    </div>
  {:else}
    <ol data-slot="onboarding-checklist-tasks">
      {#each view.tasks as t (t.id)}
        <li data-slot="onboarding-checklist-task" data-done={t.done ? '' : undefined} data-open={t.open ? '' : undefined} style:--i={t.i}>
          <button type="button" data-slot="onboarding-checklist-title" aria-expanded={t.open ? 'true' : 'false'} disabled={t.done} onclick={() => controller.choose(t.id)}>
            <span data-slot="onboarding-checklist-check" aria-hidden="true"></span>
            {t.title}
          </button>
          {#if t.open}
            <div data-slot="onboarding-checklist-detail">
              <p>{t.text}</p>
              <button type="button" data-slot="button" data-variant="solid" data-size="sm" onclick={() => controller.complete(t.id)}>{t.action}</button>
            </div>
          {/if}
        </li>
      {/each}
    </ol>
  {/if}
</section>
