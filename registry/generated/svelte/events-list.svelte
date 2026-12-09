<script lang="ts">
  // Generated from registry/events-list/events-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Upcoming events by month with date tiles; chips filter online from in person, and RSVP turns to Going while the seats left count down.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createEventsList, type EventItem } from '@uiverse/core/blocks/events-list'

  let { heading, subheading, events, onrsvp }: {
    heading: string
    subheading?: string
    events: EventItem[]
    onrsvp?: (event: { id: string; going: boolean }) => void
  } = $props()

  const controller = createEventsList({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    events: untrack(() => events),
    onRsvp: (event) => onrsvp?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setEvents(events))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="events-list" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
  <div data-slot="events-list-chips" role="radiogroup" aria-label="Where">
    {#each state.chips as c (c.id)}
      <button type="button" role="radio" aria-checked={c.on ? 'true' : 'false'} onclick={() => controller.filter(c.id)}>{c.label}</button>
    {/each}
  </div>
  <div data-slot="events-list-body">
    {#each state.groups as g (g.id)}
      <section data-slot="events-list-month">
        <h3>{g.label}</h3>
        <ul>
          {#each g.items as e (e.id)}
            <li data-slot="events-list-event" style:--hue={e.hue} style:--i={e.i}>
              <div data-slot="events-list-date" aria-hidden="true"><small>{e.month}</small><b>{e.day}</b></div>
              <div data-slot="events-list-what">
                <b>{e.title}</b>
                <small>
                  {e.month}

                  {e.day}
                   · 
                  {e.time}
                   · 
                  <span data-online={e.online ? '' : undefined}>{e.where}</span>
                </small>
              </div>
              {#if e.seats}
                <span data-slot="events-list-seats" data-low={e.low ? '' : undefined}>{e.seats}</span>
              {/if}
              <button type="button" data-slot="events-list-rsvp" aria-pressed={e.going ? 'true' : 'false'} disabled={e.full} onclick={() => controller.rsvp(e.id)}>{e.label}</button>
            </li>
          {/each}
        </ul>
      </section>
    {/each}
    {#if state.empty}
      <p data-slot="events-list-empty">Nothing here yet. Check back soon.</p>
    {/if}
  </div>
</section>
