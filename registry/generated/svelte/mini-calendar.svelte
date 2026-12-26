<script lang="ts">
  // Generated from registry/mini-calendar/mini-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
  // A week strip: step a week at a time with the days sliding across, pick a day; today is marked.
  import { onMount, untrack } from 'svelte'
  import { createMiniCalendar } from '@uispace/core/mini-calendar'

  let { value, locale, onvaluechange, class: className }: {
    value?: string
    locale?: string
    onvaluechange?: (event: { value: string }) => void
    class?: string
  } = $props()

  const controller = createMiniCalendar({
    value: untrack(() => value),
    locale: untrack(() => locale),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setLocale(locale))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'mini-calendar', controller: controller, agent: {'actions':{'previous':'Go back a week.','next':'Go forward a week.','today':'Jump to today.','select':'Pick a day: pass the date as YYYY-MM-DD.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="mini-calendar" data-us="" bind:this={root} class={className}>
  <div data-slot="mini-calendar-head">
    <span data-slot="mini-calendar-month" aria-live="polite">{view.month}</span>
    <div data-slot="mini-calendar-nav">
      <button type="button" data-slot="mini-calendar-prev" aria-label="Previous week" onclick={() => controller.previous()}>‹</button>
      <button type="button" data-slot="mini-calendar-today" onclick={() => controller.today()}>Today</button>
      <button type="button" data-slot="mini-calendar-next" aria-label="Next week" onclick={() => controller.next()}>›</button>
    </div>
  </div>
  <div data-slot="mini-calendar-days">
    {#each view.days as day (day.iso)}
      <button type="button" data-slot="mini-calendar-day" data-iso={day.iso} aria-pressed={day.selected ? 'true' : 'false'} data-today={day.today ? '' : undefined} onclick={() => controller.select(day.iso)}>
        <span data-slot="mini-calendar-weekday" aria-hidden="true">{day.weekday}</span>
        <span data-slot="mini-calendar-date" aria-hidden="true">{day.day}</span>
        <span data-slot="sr-only">{day.label}</span>
      </button>
    {/each}
  </div>
</div>
