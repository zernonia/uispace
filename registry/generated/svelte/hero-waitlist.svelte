<script lang="ts">
  // Generated from registry/hero-waitlist/hero-waitlist.spec.mjs: edit the spec, then run `pnpm generate`.
  // A waitlist hero: the email field shakes on a bad address and turns into your place in the queue, counted up, beside the people who joined before you.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createHeroWaitlist } from '@uiverse/core/blocks/hero-waitlist'

  let { heading, subheading, badge, count, avatars, button, onjoin }: {
    heading: string
    subheading?: string
    badge?: string
    count?: number
    avatars?: string[]
    button?: string
    onjoin?: (event: { email: string; position: number }) => void
  } = $props()

  const controller = createHeroWaitlist({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    badge: untrack(() => badge),
    count: untrack(() => count),
    avatars: untrack(() => avatars),
    button: untrack(() => button),
    onJoin: (event) => onjoin?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setBadge(badge))
  $effect(() => controller.setCount(count))
  $effect(() => controller.setAvatars(avatars))
  $effect(() => controller.setButton(button))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-waitlist" data-block bind:this={root} data-visible={state.visible ? '' : undefined} data-joined={state.joined ? '' : undefined}>
  <div data-slot="hero-waitlist-inner">
    {#if state.badge}
      <p data-slot="hero-waitlist-badge"><i aria-hidden="true"></i>{state.badge}</p>
    {/if}
    <h1>{state.heading}</h1>
    <p data-slot="hero-waitlist-sub">{state.subheading}</p>
    {#if !state.joined}
      <form data-slot="hero-waitlist-form" novalidate>
        <input type="email" name="email" autocomplete="email" placeholder="you@company.com" aria-label="Email address" aria-invalid={state.error ? 'true' : undefined} />
        <button type="submit" data-slot="button" data-variant="solid">{state.button}</button>
      </form>
    {:else}
      <div data-slot="hero-waitlist-place" role="status">
        <span>You’re in. Your place in line</span>
        <b>{state.position}</b>
        <small>We’ll write to {state.email} when it’s your turn.</small>
        <button type="button" data-slot="hero-waitlist-undo" onclick={() => controller.reset()}>Use another email</button>
      </div>
    {/if}
    <p data-slot="hero-waitlist-error" aria-live="polite">{state.error}</p>
    <div data-slot="hero-waitlist-people">
      <span data-slot="hero-waitlist-avatars" aria-hidden="true">
        {#each state.avatars as a (a.id)}
          <i style:--i={a.i} style:--hue={a.hue}>{a.text}</i>
        {/each}
      </span>
      <small>{state.people}</small>
    </div>
  </div>
</section>
