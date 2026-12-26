<script lang="ts">
  // Generated from registry/onboarding-setup/onboarding-setup.spec.mjs: edit the spec, then run `pnpm generate`.
  // Onboarding: a ring of how far setup has got and what comes next, beside the checklist.
  import { onMount, untrack } from 'svelte'
  import { createOnboardingSetup, type OnboardingTask } from '@uispace/core/blocks/onboarding-setup'
  import ProgressRing from './progress-ring.svelte'
  import OnboardingChecklist from './onboarding-checklist.svelte'

  let { heading, subheading, tasks, listHeading, oncomplete, class: className }: {
    heading?: string
    subheading?: string
    tasks: OnboardingTask[]
    listHeading?: string
    oncomplete?: (event: { id: string; done: number; total: number }) => void
    class?: string
  } = $props()

  const controller = createOnboardingSetup({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    tasks: untrack(() => tasks),
    listHeading: untrack(() => listHeading),
    onComplete: (event) => oncomplete?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setTasks(tasks))
  $effect(() => controller.setListHeading(listHeading))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'onboarding-setup', controller: controller, agent: {'actions':{'complete':'Mark a setup step done: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="onboarding-setup" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="onboarding-setup-grid" data-complete={view.complete ? '' : undefined}>
    <div data-slot="onboarding-setup-progress">
      <ProgressRing value={view.percent} />
      <b aria-live="polite">{view.progressText}</b>
      <small>{view.nextText}</small>
    </div>
    <OnboardingChecklist tasks={view.tasks} heading={view.listHeading} oncomplete={($event) => controller.complete($event.id)} />
  </div>
</section>
