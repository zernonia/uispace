<script lang="ts">
  // Generated from registry/hero-typewriter/hero-typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero whose headline types its last word, with a scrambled badge and logos scrolling underneath.
  import { onMount, untrack } from 'svelte'
  import { createHeroTypewriter } from '@uispace/core/blocks/hero-typewriter'
  import ScrambleText from './scramble-text.svelte'
  import Typewriter from './typewriter.svelte'
  import Marquee from './marquee.svelte'

  let { heading, subheading, lead, words, badge, logos, primary, secondary, onaction, class: className }: {
    heading?: string
    subheading?: string
    lead: string
    words: string[]
    badge?: string
    logos?: string[]
    primary?: string
    secondary?: string
    onaction?: (event: { action: 'primary' | 'secondary' }) => void
    class?: string
  } = $props()

  const controller = createHeroTypewriter({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    lead: untrack(() => lead),
    words: untrack(() => words),
    badge: untrack(() => badge),
    logos: untrack(() => logos),
    primary: untrack(() => primary),
    secondary: untrack(() => secondary),
    onAction: (event) => onaction?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setLead(lead))
  $effect(() => controller.setWords(words))
  $effect(() => controller.setBadge(badge))
  $effect(() => controller.setLogos(logos))
  $effect(() => controller.setPrimary(primary))
  $effect(() => controller.setSecondary(secondary))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-typewriter', controller: controller, agent: {'actions':{'action':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-typewriter" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <p data-slot="hero-typewriter-badge"><ScrambleText text={view.badge} /></p>
  <h1>{view.lead} <Typewriter words={view.words} /></h1>
  {#if view.subheading}
    <p data-slot="hero-typewriter-sub">{view.subheading}</p>
  {/if}
  <div data-slot="block-actions">
    <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.action('primary')}>{view.primary}</button>
    <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.action('secondary')}>{view.secondary}</button>
  </div>
  {#if view.logos.length}
    <Marquee items={view.logos} />
  {/if}
</section>
