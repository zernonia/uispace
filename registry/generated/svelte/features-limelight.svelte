<script lang="ts">
  // Generated from registry/features-limelight/features-limelight.spec.mjs: edit the spec, then run `pnpm generate`.
  // Features under a limelight nav: pick one and its card swaps in, its line revealed word by word.
  import { onMount, untrack } from 'svelte'
  import { createFeaturesLimelight, type LimelightFeature } from '@uispace/core/blocks/features-limelight'
  import LimelightNav from './limelight-nav.svelte'
  import TextReveal from './text-reveal.svelte'

  let { heading, subheading, features, value, onchange, class: className }: {
    heading?: string
    subheading?: string
    features: LimelightFeature[]
    value?: string
    onchange?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createFeaturesLimelight({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    features: untrack(() => features),
    value: untrack(() => value),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setFeatures(features))
  $effect(() => controller.setValue(value))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-limelight', controller: controller, agent: {'actions':{'pick':'Show one feature: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="features-limelight" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <LimelightNav items={view.items} value={view.value} onvaluechange={($event) => controller.pick($event.value)} />
  <article data-slot="features-limelight-card" aria-live="polite">
    <div>
      <h3>{view.title}</h3>
      <TextReveal by="word" text={view.text} />
      <ul>
        {#each view.points as x (x.id)}
          <li>{x.t}</li>
        {/each}
      </ul>
    </div>
    {#if view.image}
      <img alt="" decoding="async" src={view.image} />
    {/if}
  </article>
</section>
