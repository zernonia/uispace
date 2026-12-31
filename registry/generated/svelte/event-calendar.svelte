<script lang="ts">
  // Generated from registry/event-calendar/event-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
  // A month, a week or a day of events. Drag one to move it, pull its edge to stretch it, draw on the empty hours to add one, or do it all from the keyboard.
  import { onMount, untrack } from 'svelte'
  import { createEventCalendar, type CalendarItem, type CalendarView, type CalendarChange } from '@uispace/core/event-calendar'

  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'

  let { items, period, date, now, from, to, step, weekStart, onitemschange, onpick, onperiodchange, class: className }: {
    items: CalendarItem[]
    period?: CalendarView
    date?: string
    now?: string
    from?: number
    to?: number
    step?: number
    weekStart?: number
    onitemschange?: (event: { items: CalendarItem[]; item: CalendarItem; change: CalendarChange }) => void
    onpick?: (event: { item: CalendarItem }) => void
    onperiodchange?: (event: { period: CalendarView; date: string }) => void
    class?: string
  } = $props()

  const controller = createEventCalendar({
    items: untrack(() => items),
    period: untrack(() => period),
    date: untrack(() => date),
    now: untrack(() => now),
    from: untrack(() => from),
    to: untrack(() => to),
    step: untrack(() => step),
    weekStart: untrack(() => weekStart),
    onItemsChange: (event) => onitemschange?.(event),
    onPick: (event) => onpick?.(event),
    onPeriodChange: (event) => onperiodchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setPeriod(period))
  $effect(() => controller.setDate(date))
  $effect(() => controller.setNow(now))
  $effect(() => controller.setFrom(from))
  $effect(() => controller.setTo(to))
  $effect(() => controller.setStep(step))
  $effect(() => controller.setWeekStart(weekStart))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'event-calendar', controller: controller, agent: {'actions':{'show':'Change the view: pass \'day\', \'week\' or \'month\'.','go':'Forward or back by what is shown: pass 1 or -1; 0 goes to today.','openDay':'Open one day: pass its date, \'YYYY-MM-DD\'.','pick':'Pick an event: pass its id.','add':'Add an event: pass a title, a start and an end (\'YYYY-MM-DDTHH:MM\').','moveTo':'Move an event: pass its id and the new start. It keeps its length.','rename':'Rename an event: pass its id and the title.','remove':'Remove an event: pass its id.'},'confirm':{'remove':'Remove this event from the calendar?'},'live':['line']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="event-calendar" data-us="" bind:this={root} data-view={view.view} data-dragging={view.dragging ? '' : undefined} aria-label={view.title} class={className} style:--cols={view.cols} style:--weeks={view.weeks} style:--span={view.span}>
  <header data-slot="event-calendar-bar">
    <h3 data-slot="event-calendar-title" aria-live="polite">{view.title}</h3>
    <div data-slot="event-calendar-nav">
      <button type="button" data-slot="event-calendar-step" aria-label={'Previous ' + view.unit} onclick={() => controller.go(-1)}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5"></path></svg>
      </button>
      <button type="button" data-slot="event-calendar-today" onclick={() => controller.go(0)}>Today</button>
      <button type="button" data-slot="event-calendar-step" aria-label={'Next ' + view.unit} onclick={() => controller.go(1)}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5"></path></svg>
      </button>
    </div>
    <SegmentedControl data-part="event-calendar-views" aria-label="View" value={view.view} onValueChange={($value: any) => controller.show($value)}>
      <SegmentedControlIndicator></SegmentedControlIndicator>
      {#each view.views as v (v.id)}
        <SegmentedControlItem value={v.id}>{v.label}</SegmentedControlItem>
      {/each}
    </SegmentedControl>
  </header>
  <div data-slot="event-calendar-heads">
    {#each view.heads as h (h.id)}
      <div data-slot="event-calendar-head" data-today={h.today ? '' : undefined}>
        <span>{h.name}</span>
        {#if h.num}
          <button type="button" data-slot="event-calendar-num" aria-label={'Open ' + h.aria} onclick={() => controller.openDay(h.id)}>{h.num}</button>
        {/if}
      </div>
    {/each}
  </div>
  {#if view.strip}
    <div data-slot="event-calendar-strip" style:--rows={view.stripRows}>
      <span data-slot="event-calendar-strip-label">All day</span>
      <div data-slot="event-calendar-strip-lane">
        {#each view.strips as s (s.key)}
          <button type="button" data-slot="event-calendar-whole" aria-label={s.aria} data-picked={s.picked ? '' : undefined} onclick={() => controller.pick(s.id)} style:--c={s.color} style:--x={s.x} style:--w={s.w} style:--row={s.row}>{s.title}</button>
        {/each}
      </div>
    </div>
  {/if}
  <div data-slot="event-calendar-body">
    {#if view.timed}
      <div data-slot="event-calendar-hours" aria-hidden="true">
        {#each view.hours as t (t.id)}
          <span>{t.label}</span>
        {/each}
      </div>
    {/if}
    <div data-slot="event-calendar-sheet">
      <div data-slot="event-calendar-cells">
        {#each view.cells as d (d.id)}
          <div data-slot="event-calendar-cell" data-today={d.today ? '' : undefined} data-off={d.off ? '' : undefined} data-rest={d.rest ? '' : undefined}>
            {#if d.num}
              <button type="button" data-slot="event-calendar-num" aria-label={'Open ' + d.aria} onclick={() => controller.openDay(d.id)}>{d.num}</button>
            {/if}
          </div>
        {/each}
      </div>
      {#if view.line}
        <div data-slot="event-calendar-now" aria-hidden="true" style:--x={view.line?.x} style:--y={view.line?.y} style:--w={view.line?.w}><span>{view.line?.label}</span></div>
      {/if}
      {#each view.boxes as e (e.key)}
        <div data-slot="event-calendar-event" data-id={e.id} data-whole={e.whole ? '' : undefined} data-small={e.small ? '' : undefined} data-first={e.first ? '' : undefined} data-last={e.last ? '' : undefined} data-picked={e.picked ? '' : undefined} data-dragging={e.dragging ? '' : undefined} data-fixed={e.fixed ? '' : undefined} style:--c={e.color} style:--x={e.x} style:--y={e.y} style:--w={e.w} style:--h={e.h} style:--z={e.z}>
          <button type="button" data-slot="event-calendar-press" aria-label={e.aria} aria-pressed={e.picked ? 'true' : 'false'}>
            <b>{e.title}</b>
            {#if e.time}
              <small>{e.time}</small>
            {/if}
            {#if e.place}
              <small>{e.place}</small>
            {/if}
          </button>
          {#if e.naming}
            <input data-slot="event-calendar-name" type="text" placeholder="New event" aria-label="Event title" autocomplete="off" />
          {/if}
          {#if view.timed && !e.fixed}
            <span data-slot="event-calendar-edge" data-edge="start" aria-hidden="true"></span>
          {/if}
          {#if view.timed && !e.fixed}
            <span data-slot="event-calendar-edge" data-edge="end" aria-hidden="true"></span>
          {/if}
        </div>
      {/each}
      {#each view.more as m (m.id)}
        <button type="button" data-slot="event-calendar-more" aria-label={m.aria} onclick={() => controller.openDay(m.day)} style:--x={m.x} style:--y={m.y}>{m.label}</button>
      {/each}
    </div>
  </div>
  <p data-slot="sr-only" aria-live="polite">{view.said}</p>
</section>
