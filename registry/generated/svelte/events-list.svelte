<script lang="ts">
  // Generated from registry/events-list/events-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Upcoming events by month with date tiles; chips filter online from in person, and RSVP turns to Going while the seats left count down.
  import { onMount, untrack } from 'svelte'
  import { createEventsList, type EventItem } from '@uispace/core/blocks/events-list'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { heading, subheading, events, button, joined, onrsvp, class: className }: {
    heading: string
    subheading?: string
    events: EventItem[]
    button?: string
    joined?: string
    onrsvp?: (event: { id: string; going: boolean }) => void
    class?: string
  } = $props()

  const controller = createEventsList({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    events: untrack(() => events),
    button: untrack(() => button),
    joined: untrack(() => joined),
    onRsvp: (event) => onrsvp?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setEvents(events))
  $effect(() => controller.setButton(button))
  $effect(() => controller.setJoined(joined))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'events-list', controller: controller, agent: {'actions':{'filter':'Show \'all\', \'online\' or \'person\' (in person) events.','rsvp':'RSVP to an event, or take it back: pass the event id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="events-list" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {#if view.filters}
    <RadioGroup data-part="events-list-chips" data-variant="chips" aria-label="Where" value={view.filterPick} onValueChange={($value: any) => controller.filter($value)}>
      {#each view.chips as c (c.id)}
        <Radio value={c.id}>{c.label}</Radio>
      {/each}
    </RadioGroup>
  {/if}
  <div data-slot="events-list-body">
    {#each view.groups as g (g.id)}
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
    {#if view.empty}
      <p data-slot="events-list-empty">Nothing here yet. Check back soon.</p>
    {/if}
  </div>
</section>
