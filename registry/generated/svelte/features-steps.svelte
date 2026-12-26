<script lang="ts">
  // Generated from registry/features-steps/features-steps.spec.mjs: edit the spec, then run `pnpm generate`.
  // How it works, in numbered steps joined by a line that draws from one to the next as the section comes into view.
  import { onMount, untrack } from 'svelte'
  import { createFeaturesSteps, type Step } from '@uispace/core/blocks/features-steps'

  let { title, subtitle, items, class: className }: {
    title: string
    subtitle?: string
    items: Step[]
    class?: string
  } = $props()

  const controller = createFeaturesSteps({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    items: untrack(() => items),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-steps', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="features-steps" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className} style:--count={view.count}>
  <header data-slot="block-head"><h2>{view.title}</h2><p>{view.subtitle}</p></header>
  <ol data-slot="features-steps-list">
    {#each view.items as s (s.id)}
      <li data-slot="features-steps-item" style:--i={s.index}>
        <span data-slot="features-steps-number" aria-hidden="true">{s.number}</span>
        <h3>{s.title}</h3>
        <p>{s.text}</p>
      </li>
    {/each}
  </ol>
</section>
