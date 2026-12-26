<script lang="ts">
  // Generated from registry/event-ticket/event-ticket.spec.mjs: edit the spec, then run `pnpm generate`.
  // An event ticket with a perforated stub that tears off and swings away, a scannable-looking pattern from its code and a gentle tilt under the pointer.
  import { onMount, untrack } from 'svelte'
  import { createEventTicket } from '@uispace/core/event-ticket'

  let { event, date, venue, seat, holder, code, hue, ontear, class: className }: {
    event: string
    date: string
    venue: string
    seat?: string
    holder?: string
    code: string
    hue?: number
    ontear?: (event: { code: string }) => void
    class?: string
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
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setEvent(event))
  $effect(() => controller.setDate(date))
  $effect(() => controller.setVenue(venue))
  $effect(() => controller.setSeat(seat))
  $effect(() => controller.setHolder(holder))
  $effect(() => controller.setCode(code))
  $effect(() => controller.setHue(hue))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'event-ticket', controller: controller, agent: {'actions':{'tear':'Tear the stub off the ticket.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="event-ticket" data-us="" bind:this={root} data-torn={view.torn ? '' : undefined} class={className} style:--hue={view.hue}>
  <div data-slot="event-ticket-card">
    <div data-slot="event-ticket-main">
      <small data-slot="event-ticket-kicker">Admit one</small>
      <h3>{view.event}</h3>
      <dl>
        <div><dt>Date</dt><dd>{view.date}</dd></div>
        <div><dt>Venue</dt><dd>{view.venue}</dd></div>
        {#if view.seat}
          <div><dt>Seat</dt><dd>{view.seat}</dd></div>
        {/if}
        {#if view.holder}
          <div><dt>Name</dt><dd>{view.holder}</dd></div>
        {/if}
      </dl>
    </div>
    <div data-slot="event-ticket-stub">
      <span data-slot="event-ticket-code" aria-hidden="true">
        {#each view.cells as c (c.id)}
          <i data-on={c.on ? '' : undefined}></i>
        {/each}
      </span>
      <small>{view.code}</small>
    </div>
  </div>
  <button type="button" data-slot="button" data-variant="outline" data-size="sm" onclick={() => controller.tear()}>{view.action}</button>
</div>
