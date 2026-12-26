<script lang="ts">
  // Generated from registry/features-tabs/features-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
  // Features as tabs with a preview beside them; it moves on by itself, a bar filling under the current tab, and pauses while you look.
  import { onMount, untrack } from 'svelte'
  import { createFeaturesTabs, type FeatureTab } from '@uispace/core/blocks/features-tabs'

  let { title, subtitle, items, interval, class: className }: {
    title: string
    subtitle?: string
    items: FeatureTab[]
    interval?: number
    class?: string
  } = $props()

  const controller = createFeaturesTabs({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    items: untrack(() => items),
    interval: untrack(() => interval),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setInterval(interval))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-tabs', controller: controller, agent: {'actions':{'select':'Show one tab: pass its id. This stops the rotation.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="features-tabs" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} data-paused={view.paused ? '' : undefined} data-auto={view.auto ? '' : undefined} class={className} style:--duration={view.duration}>
  <header data-slot="block-head"><h2>{view.title}</h2><p>{view.subtitle}</p></header>
  <div data-slot="features-tabs-layout">
    <div data-slot="features-tabs-list" role="tablist" aria-label="Features" aria-orientation="vertical">
      {#each view.items as t (t.id)}
        <button type="button" role="tab" data-slot="features-tabs-tab" data-id={t.id} aria-selected={t.active ? 'true' : 'false'} tabindex={t.active ? 0 : -1} onclick={() => controller.select(t.id)}>
          <span data-slot="features-tabs-icon" aria-hidden="true">{t.icon}</span>
          <span data-slot="features-tabs-copy"><strong>{t.title}</strong><span>{t.text}</span></span>
          <i data-slot="features-tabs-progress" aria-hidden="true"></i>
        </button>
      {/each}
    </div>
    <div data-slot="features-tabs-stage">
      {#each view.items as t (t.id)}
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <div role="tabpanel" data-slot="features-tabs-panel" tabindex="0" data-active={t.active ? '' : undefined} aria-label={t.title}>
          {#if t.image}
            <img data-slot="features-tabs-image" alt="" draggable="false" decoding="async" src={t.image} />
          {:else}
            <div data-slot="features-tabs-art" aria-hidden="true"><span>{t.icon}</span><i></i><i></i><i></i></div>
          {/if}
          <h3>{t.title}</h3>
          <ul>
            {#each t.points as p (p.id)}
              <li>{p.text}</li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>
