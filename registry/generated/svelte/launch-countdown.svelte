<script lang="ts">
  // Generated from registry/launch-countdown/launch-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
  // A launch countdown: a flip clock to the date, the people waiting, and an email form that adds you.
  import { onMount, untrack } from 'svelte'
  import { createLaunchCountdown, type Avatar } from '@uispace/core/blocks/launch-countdown'
  import FlipClock from './flip-clock.svelte'
  import AvatarStack from './avatar-stack.svelte'

  let { heading, subheading, to, days, people, count, button, onjoin, class: className }: {
    heading?: string
    subheading?: string
    to?: number
    days?: number
    people?: Avatar[]
    count?: number
    button?: string
    onjoin?: (event: { email: string }) => void
    class?: string
  } = $props()

  const controller = createLaunchCountdown({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    to: untrack(() => to),
    days: untrack(() => days),
    people: untrack(() => people),
    count: untrack(() => count),
    button: untrack(() => button),
    onJoin: (event) => onjoin?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setTo(to))
  $effect(() => controller.setDays(days))
  $effect(() => controller.setPeople(people))
  $effect(() => controller.setCount(count))
  $effect(() => controller.setButton(button))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'launch-countdown', controller: controller, agent: {'actions':{'join':'Join the waitlist: pass the email address.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="launch-countdown" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <FlipClock to={view.to} />
  {#if view.joined}
    <p data-slot="launch-countdown-thanks" role="status">{view.thanks}</p>
  {:else}
    <form data-slot="launch-countdown-form" novalidate>
      <input data-slot="input" type="email" name="email" placeholder="you@company.com" aria-label="Email" autocomplete="email" />
      <button type="submit" data-slot="button" data-variant="solid">{view.button}</button>
    </form>
  {/if}
  {#if view.error}
    <p data-slot="launch-countdown-error" role="alert">{view.error}</p>
  {/if}
  <div data-slot="launch-countdown-people">
    <AvatarStack items={view.people} max={5} />
    <small>{view.countText}</small>
  </div>
</section>
