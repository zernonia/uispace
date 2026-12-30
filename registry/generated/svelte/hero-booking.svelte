<script lang="ts">
  // Generated from registry/hero-booking/hero-booking.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero that books: a full-width photo with the promise on it and, across its foot, what, when and a button that says exactly what you are booking and for how much.
  import { onMount, untrack } from 'svelte'
  import { createHeroBooking, type BookingChoice, type BookingDay } from '@uispace/core/blocks/hero-booking'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { heading, subheading, image, alt, ink, note, choices, choicesLabel, days, daysLabel, cta, currency, done, onbook, class: className }: {
    heading: string
    subheading?: string
    image: string
    alt?: string
    ink?: 'light' | 'dark'
    note?: string
    choices: BookingChoice[]
    choicesLabel?: string
    days: BookingDay[]
    daysLabel?: string
    cta?: string
    currency?: string
    done?: string
    onbook?: (event: { choice: string; day: string; price: number }) => void
    class?: string
  } = $props()

  const controller = createHeroBooking({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    image: untrack(() => image),
    alt: untrack(() => alt),
    ink: untrack(() => ink),
    note: untrack(() => note),
    choices: untrack(() => choices),
    choicesLabel: untrack(() => choicesLabel),
    days: untrack(() => days),
    daysLabel: untrack(() => daysLabel),
    cta: untrack(() => cta),
    currency: untrack(() => currency),
    done: untrack(() => done),
    onBook: (event) => onbook?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setImage(image))
  $effect(() => controller.setAlt(alt))
  $effect(() => controller.setInk(ink))
  $effect(() => controller.setNote(note))
  $effect(() => controller.setChoices(choices))
  $effect(() => controller.setChoicesLabel(choicesLabel))
  $effect(() => controller.setDays(days))
  $effect(() => controller.setDaysLabel(daysLabel))
  $effect(() => controller.setCta(cta))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setDone(done))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-booking', controller: controller, agent: {'actions':{'choose':'Choose what to book: pass the choice’s id.','pick':'Choose the day: pass its id.','book':'Book what is chosen.'},'confirm':{'book':'Book this?'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-booking" data-block="" data-us="" bind:this={root} data-ink={view.ink} data-visible={view.visible ? '' : undefined} class={className}>
  <img data-slot="hero-booking-image" draggable="false" decoding="async" src={view.image} alt={view.alt} />
  <div data-slot="hero-booking-layout">
    <div data-slot="hero-booking-copy">
      <h1>{view.heading}</h1>
      {#if view.subheading}
        <p>{view.subheading}</p>
      {/if}
      {#if view.note}
        <p data-slot="hero-booking-note">{view.note}</p>
      {/if}
    </div>
    <div data-slot="hero-booking-bar">
      <div data-slot="hero-booking-field">
        <b>{view.choicesLabel}</b>
        <RadioGroup data-variant="tiles" data-part="hero-booking-choices" aria-label={view.choicesLabel} value={view.choice} onValueChange={($value: any) => controller.choose($value)}>
          {#each view.choices as c (c.id)}
            <Radio value={c.id}>
              <span>
                <strong>{c.label}</strong>
                {#if c.text}
                  <small>{c.text}</small>
                {/if}
              </span>
            </Radio>
          {/each}
        </RadioGroup>
      </div>
      <div data-slot="hero-booking-field">
        <b>{view.daysLabel}</b>
        <RadioGroup data-variant="tiles" data-part="hero-booking-days" aria-label={view.daysLabel} value={view.day} onValueChange={($value: any) => controller.pick($value)}>
          {#each view.days as d (d.id)}
            <Radio value={d.id} disabled={d.full}>
              <span>
                <strong>{d.label}</strong>
                {#if d.detail}
                  <small>{d.detail}</small>
                {/if}
                {#if d.left}
                  <small data-low={d.low ? '' : undefined}>{d.left}</small>
                {/if}
              </span>
            </Radio>
          {/each}
        </RadioGroup>
      </div>
      <div data-slot="hero-booking-go">
        <button type="button" data-slot="button" data-variant="solid" data-size="lg" data-agent-confirm="Book this?" disabled={view.none} onclick={() => controller.book()}>
          <span>{view.action}</span>
          {#if view.price}
            <span data-slot="hero-booking-price">{view.price}</span>
          {/if}
        </button>
        <p role="status">{view.thanks}</p>
      </div>
    </div>
  </div>
</section>
