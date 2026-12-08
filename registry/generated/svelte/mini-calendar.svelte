<script lang="ts">
  // Generated from registry/mini-calendar/mini-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
  // A week strip: step a week at a time with the days sliding across, pick a day; today is marked.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createMiniCalendar } from '@uiverse/core/mini-calendar'

  let { value, locale, onvaluechange }: {
    value?: string
    locale?: string
    onvaluechange?: (event: { value: string }) => void
  } = $props()

  const controller = createMiniCalendar({
    value: untrack(() => value),
    locale: untrack(() => locale),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setLocale(locale))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="mini-calendar" bind:this={root}>
  <div data-slot="mini-calendar-head">
    <span data-slot="mini-calendar-month" aria-live="polite">{state.month}</span>
    <div data-slot="mini-calendar-nav">
      <button type="button" data-slot="mini-calendar-prev" aria-label="Previous week" onclick={() => controller.previous()}>‹</button>
      <button type="button" data-slot="mini-calendar-today" onclick={() => controller.today()}>Today</button>
      <button type="button" data-slot="mini-calendar-next" aria-label="Next week" onclick={() => controller.next()}>›</button>
    </div>
  </div>
  <div data-slot="mini-calendar-days">
    {#each state.days as day (day.iso)}
      <button type="button" data-slot="mini-calendar-day" data-iso={day.iso} aria-label={day.label} aria-pressed={day.selected ? 'true' : 'false'} data-today={day.today ? '' : undefined} onclick={() => controller.select(day.iso)}>
        <span data-slot="mini-calendar-weekday">{day.weekday}</span>
        <span data-slot="mini-calendar-date">{day.day}</span>
      </button>
    {/each}
  </div>
</div>
