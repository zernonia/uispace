<script lang="ts">
  // Generated from registry/habit-tracker/habit-tracker.spec.mjs: edit the spec, then run `pnpm generate`.
  // Habits for the week: tick each day, see streaks, the week’s ring and a trend per habit.
  import { onMount, untrack } from 'svelte'
  import { createHabitTracker, type Habit } from '@uispace/core/blocks/habit-tracker'
  import ProgressRing from './progress-ring.svelte'
  import Sparkline from './sparkline.svelte'

  let { heading, subheading, habits, days, ontoggle, class: className }: {
    heading?: string
    subheading?: string
    habits: Habit[]
    days?: string[]
    ontoggle?: (event: { id: string; day: number; done: boolean }) => void
    class?: string
  } = $props()

  const controller = createHabitTracker({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    habits: untrack(() => habits),
    days: untrack(() => days),
    onToggle: (event) => ontoggle?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setHabits(habits))
  $effect(() => controller.setDays(days))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'habit-tracker', controller: controller, agent: {'actions':{'toggle':'Tick or untick a habit on a day: pass \'habitId:dayIndex\', like \'read:2\' (days count from 0).'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="habit-tracker" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="habit-tracker-grid">
    <div data-slot="habit-tracker-ring">
      <ProgressRing value={view.percent} />
      <b aria-live="polite">{view.summary}</b>
    </div>
    <ul data-slot="habit-tracker-list">
      {#each view.habits as h (h.id)}
        <li>
          <div data-slot="habit-tracker-name">
            <span aria-hidden="true">{h.icon}</span>
            <b>{h.label}</b>
            <small>{h.streak}</small>
          </div>
          <div data-slot="habit-tracker-days" role="group" aria-label={h.label}>
            {#each h.cells as c (c.id)}
              <button type="button" role="checkbox" aria-checked={c.on ? 'true' : 'false'} aria-label={c.label} onclick={() => controller.toggle(c.id)}>{c.d}</button>
            {/each}
          </div>
          <Sparkline data={h.history} label={h.label} />
        </li>
      {/each}
    </ul>
  </div>
</section>
