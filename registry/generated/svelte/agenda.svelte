<script lang="ts">
  // Generated from registry/agenda/agenda.spec.mjs: edit the spec, then run `pnpm generate`.
  // A day agenda: events placed on an hour grid by their times, a line for now, and the chosen event lifted with its details.
  import { onMount, untrack } from 'svelte'
  import { createAgenda, type AgendaEvent } from '@uispace/core/agenda'

  let { events, day, from, to, now, onselect, class: className }: {
    events: AgendaEvent[]
    day?: string
    from?: number
    to?: number
    now?: string
    onselect?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createAgenda({
    events: untrack(() => events),
    day: untrack(() => day),
    from: untrack(() => from),
    to: untrack(() => to),
    now: untrack(() => now),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setEvents(events))
  $effect(() => controller.setDay(day))
  $effect(() => controller.setFrom(from))
  $effect(() => controller.setTo(to))
  $effect(() => controller.setNow(now))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'agenda', controller: controller, agent: {'actions':{'select':'Lift an event to show its details: pass the event id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="agenda" data-us="" bind:this={root} class={className}>
  <header data-slot="agenda-head"><h3>{view.day}</h3><small>{view.count}</small></header>
  <div data-slot="agenda-grid">
    {#each view.hours as h (h.id)}
      <span data-slot="agenda-hour" style:--top={h.top}>{h.label}</span>
    {/each}
    {#if view.hasNow}
      <span data-slot="agenda-now" aria-hidden="true" style:--top={view.now}><i>{view.nowLabel}</i></span>
    {/if}
    {#each view.events as e (e.id)}
      <button type="button" data-slot="agenda-event" data-tone={e.tone} aria-pressed={e.on ? 'true' : 'false'} onclick={() => controller.select(e.id)} style:--top={e.top} style:--h={e.height} style:--i={e.i}>
        <b>{e.title}</b>
        <small>
          {e.time}
          {#if e.where}
             · 
            {e.where}
          {/if}
        </small>
      </button>
    {/each}
  </div>
</section>
