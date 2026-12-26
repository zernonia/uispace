<script lang="ts">
  // Generated from registry/hero-waitlist/hero-waitlist.spec.mjs: edit the spec, then run `pnpm generate`.
  // A waitlist hero: the email field shakes on a bad address and turns into your place in the queue, counted up, beside the people who joined before you.
  import { onMount, untrack } from 'svelte'
  import { createHeroWaitlist } from '@uispace/core/blocks/hero-waitlist'

  let { heading, subheading, badge, count, avatars, button, onjoin, class: className }: {
    heading: string
    subheading?: string
    badge?: string
    count?: number
    avatars?: string[]
    button?: string
    onjoin?: (event: { email: string; position: number }) => void
    class?: string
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
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setBadge(badge))
  $effect(() => controller.setCount(count))
  $effect(() => controller.setAvatars(avatars))
  $effect(() => controller.setButton(button))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-waitlist', controller: controller, agent: {'actions':{'reset':'Clear the form to enter another address.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-waitlist" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} data-joined={view.joined ? '' : undefined} class={className}>
  <div data-slot="hero-waitlist-inner">
    {#if view.badge}
      <p data-slot="hero-waitlist-badge"><i aria-hidden="true"></i>{view.badge}</p>
    {/if}
    <h1>{view.heading}</h1>
    <p data-slot="hero-waitlist-sub">{view.subheading}</p>
    {#if !view.joined}
      <form data-slot="hero-waitlist-form" novalidate>
        <input type="email" name="email" autocomplete="email" placeholder="you@company.com" aria-label="Email address" aria-invalid={view.error ? 'true' : undefined} />
        <button type="submit" data-slot="button" data-variant="solid">{view.button}</button>
      </form>
    {:else}
      <div data-slot="hero-waitlist-place" role="status">
        <span>You’re in. Your place in line</span>
        <b>{view.position}</b>
        <small>We’ll write to {view.email} when it’s your turn.</small>
        <button type="button" data-slot="hero-waitlist-undo" onclick={() => controller.reset()}>Use another email</button>
      </div>
    {/if}
    <p data-slot="hero-waitlist-error" aria-live="polite">{view.error}</p>
    <div data-slot="hero-waitlist-people">
      <span data-slot="hero-waitlist-avatars" aria-hidden="true">
        {#each view.avatars as a (a.id)}
          <i style:--i={a.i} style:--hue={a.hue}>
            {#if a.img}
              <img data-slot="hero-waitlist-image" alt="" draggable="false" decoding="async" src={a.img} />
            {/if}
            {a.text}
          </i>
        {/each}
      </span>
      <small>{view.people}</small>
    </div>
  </div>
</section>
