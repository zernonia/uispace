<script lang="ts">
  // Generated from registry/calendar-planner/calendar-planner.spec.mjs: edit the spec, then run `pnpm generate`.
  // A planner: a week calendar beside the day’s agenda; picking a day shows its events.
  import { onMount, untrack } from 'svelte'
  import { createCalendarPlanner, type AgendaEvent } from '@uispace/core/blocks/calendar-planner'
  import MiniCalendar from './mini-calendar.svelte'
  import Agenda from './agenda.svelte'

  let { heading, subheading, days, value, from, to, onselect, class: className }: {
    heading?: string
    subheading?: string
    days: Record<string, AgendaEvent[]>
    value?: string
    from?: number
    to?: number
    onselect?: (event: { date: string }) => void
    class?: string
  } = $props()

  const controller = createCalendarPlanner({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    days: untrack(() => days),
    value: untrack(() => value),
    from: untrack(() => from),
    to: untrack(() => to),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setDays(days))
  $effect(() => controller.setValue(value))
  $effect(() => controller.setFrom(from))
  $effect(() => controller.setTo(to))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'calendar-planner', controller: controller, agent: {'actions':{'pick':'Show a day’s events: pass the date as YYYY-MM-DD.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="calendar-planner" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="calendar-planner-grid">
    <article data-slot="block-panel" data-panel="calendar">
      <header data-slot="block-panel-head"><h3>This week</h3></header>
      <MiniCalendar value={view.value} onvaluechange={($event) => controller.pick($event.value)} />
      <ul data-slot="calendar-planner-busy">
        {#each view.busy as d (d.id)}
          <li>
            <button type="button" aria-current={d.on ? 'date' : undefined} onclick={() => controller.pick(d.id)}>{d.label}<b>{d.count}</b></button>
          </li>
        {/each}
      </ul>
    </article>
    <Agenda events={view.events} day={view.day} from={view.from} to={view.to} />
  </div>
</section>
