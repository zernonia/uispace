<script lang="ts">
  // Generated from registry/event-ticket/event-ticket.spec.mjs: edit the spec, then run `pnpm generate`.
  // An event ticket with a perforated stub that tears off and swings away, a scannable-looking pattern from its code and a gentle tilt under the pointer.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createEventTicket } from '@uiverse/core/event-ticket'

  let { event, date, venue, seat, holder, code, hue, ontear }: {
    event: string
    date: string
    venue: string
    seat?: string
    holder?: string
    code: string
    hue?: number
    ontear?: (event: { code: string }) => void
  } = $props()

  const controller = createEventTicket({
    event: untrack(() => event),
    date: untrack(() => date),
    venue: untrack(() => venue),
    seat: untrack(() => seat),
    holder: untrack(() => holder),
    code: untrack(() => code),
    hue: untrack(() => hue),
    onTear: (event) => ontear?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setEvent(event))
  $effect(() => controller.setDate(date))
  $effect(() => controller.setVenue(venue))
  $effect(() => controller.setSeat(seat))
  $effect(() => controller.setHolder(holder))
  $effect(() => controller.setCode(code))
  $effect(() => controller.setHue(hue))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="event-ticket" bind:this={root} data-torn={state.torn ? '' : undefined} style:--hue={state.hue}>
  <div data-slot="event-ticket-card">
    <div data-slot="event-ticket-main">
      <small data-slot="event-ticket-kicker">Admit one</small>
      <h3>{state.event}</h3>
      <dl>
        <div><dt>Date</dt><dd>{state.date}</dd></div>
        <div><dt>Venue</dt><dd>{state.venue}</dd></div>
        {#if state.seat}
          <div><dt>Seat</dt><dd>{state.seat}</dd></div>
        {/if}
        {#if state.holder}
          <div><dt>Name</dt><dd>{state.holder}</dd></div>
        {/if}
      </dl>
    </div>
    <div data-slot="event-ticket-stub">
      <span data-slot="event-ticket-code" aria-hidden="true">
        {#each state.cells as c (c.id)}
          <i data-on={c.on ? '' : undefined}></i>
        {/each}
      </span>
      <small>{state.code}</small>
    </div>
  </div>
  <button type="button" data-slot="button" data-variant="outline" data-size="sm" onclick={() => controller.tear()}>{state.action}</button>
</div>
