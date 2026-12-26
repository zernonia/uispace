<script lang="ts">
  // Generated from registry/hero-calendar/hero-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero with a week that defends itself: send it a meeting, or drag one onto a focus block, and the meeting springs to the nearest free time. One email field sits beside the promise.
  import { onMount, untrack } from 'svelte'
  import { createHeroCalendar, type CalendarEvent, type CalendarInvite } from '@uispace/core/blocks/hero-calendar'

  let { heading, subheading, placeholder, button, note, done, days, from, to, events, invites, invite, hint, moved, onsubscribe, onmove, class: className }: {
    heading: string
    subheading?: string
    placeholder?: string
    button?: string
    note?: string
    done?: string
    days: string[]
    from?: number
    to?: number
    events: CalendarEvent[]
    invites?: CalendarInvite[]
    invite?: string
    hint?: string
    moved?: string
    onsubscribe?: (event: { email: string }) => void
    onmove?: (event: { id: string; day: number; start: number }) => void
    class?: string
  } = $props()

  const controller = createHeroCalendar({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    placeholder: untrack(() => placeholder),
    button: untrack(() => button),
    note: untrack(() => note),
    done: untrack(() => done),
    days: untrack(() => days),
    from: untrack(() => from),
    to: untrack(() => to),
    events: untrack(() => events),
    invites: untrack(() => invites),
    invite: untrack(() => invite),
    hint: untrack(() => hint),
    moved: untrack(() => moved),
    onSubscribe: (event) => onsubscribe?.(event),
    onMove: (event) => onmove?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPlaceholder(placeholder))
  $effect(() => controller.setButton(button))
  $effect(() => controller.setNote(note))
  $effect(() => controller.setDone(done))
  $effect(() => controller.setDays(days))
  $effect(() => controller.setFrom(from))
  $effect(() => controller.setTo(to))
  $effect(() => controller.setEvents(events))
  $effect(() => controller.setInvites(invites))
  $effect(() => controller.setInvite(invite))
  $effect(() => controller.setHint(hint))
  $effect(() => controller.setMoved(moved))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-calendar', controller: controller, agent: {'actions':{'receive':'Send the calendar a meeting and watch where it puts it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-calendar" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="hero-calendar-copy">
    <h1>{view.heading}</h1>
    <div data-slot="hero-calendar-side">
      {#if view.subheading}
        <p>{view.subheading}</p>
      {/if}
      {#if !view.joined}
        <form data-slot="hero-calendar-form" novalidate>
          <input data-slot="hero-calendar-input" type="email" name="email" autocomplete="email" aria-label="Email address" placeholder={view.placeholder} aria-invalid={view.error ? 'true' : undefined} />
          <button type="submit" data-slot="button" data-variant="solid" data-size="lg">{view.button}</button>
        </form>
      {:else}
        <p data-slot="hero-calendar-done" role="status">{view.thanks}</p>
      {/if}
      <p data-slot="hero-calendar-note" aria-live="polite" data-error={view.error ? '' : undefined}>{view.error || view.note}</p>
    </div>
  </div>
  <div data-slot="hero-calendar-week">
    <div data-slot="hero-calendar-bar">
      <p role="status">{view.news || view.hint}</p>
      {#if view.invite}
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={view.busy} onclick={() => controller.receive()}>{view.invite}</button>
      {/if}
    </div>
    <div data-slot="hero-calendar-days" aria-hidden="true" style:--cols={view.cols}>
      {#each view.days as d (d.id)}
        <span>{d.label}</span>
      {/each}
    </div>
    <div data-slot="hero-calendar-body" style:--cols={view.cols} style:--rows={view.rows}>
      <div data-slot="hero-calendar-hours" aria-hidden="true">
        {#each view.hours as h (h.id)}
          <span>{h.label}</span>
        {/each}
      </div>
      <ul data-slot="hero-calendar-list" aria-label="This week">
        {#each view.events as e (e.id)}
          <li data-slot="hero-calendar-event" data-id={e.id} data-kind={e.kind} data-guard={e.guard ? '' : undefined} data-dragging={e.dragging ? '' : undefined} data-guest={e.guest ? '' : undefined} data-short={e.short ? '' : undefined} style:--d={e.d} style:--s={e.s} style:--l={e.l}>
            <div>
              <b>{e.title}</b>
              <small aria-hidden="true">{e.when}</small>
              <span data-slot="sr-only">{e.spoken}</span>
              {#if e.who}
                <small data-slot="hero-calendar-who">{e.who}</small>
              {/if}
            </div>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>
