<script lang="ts">
  // Generated from registry/features-showcase/features-showcase.spec.mjs: edit the spec, then run `pnpm generate`.
  // Features beside the product: pick one and the app’s screen for it slides in. It moves on by itself, a bar filling under the current feature, and pauses while you look.
  import { onMount, untrack } from 'svelte'
  import { createFeaturesShowcase, type ShowcaseItem } from '@uispace/core/blocks/features-showcase'

  let { eyebrow, title, subtitle, items, interval, class: className }: {
    eyebrow?: string
    title: string
    subtitle?: string
    items: ShowcaseItem[]
    interval?: number
    class?: string
  } = $props()

  const controller = createFeaturesShowcase({
    eyebrow: untrack(() => eyebrow),
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    items: untrack(() => items),
    interval: untrack(() => interval),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setEyebrow(eyebrow))
  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setInterval(interval))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-showcase', controller: controller, agent: {'actions':{'select':'Show one feature: pass its id. This stops the rotation.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="features-showcase" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} data-paused={view.paused ? '' : undefined} data-auto={view.auto ? '' : undefined} class={className} style:--duration={view.duration}>
  <header data-slot="features-showcase-head">
    {#if view.eyebrow}
      <p data-slot="block-eyebrow">{view.eyebrow}</p>
    {/if}
    <h2>{view.title}</h2>
    {#if view.subtitle}
      <p>{view.subtitle}</p>
    {/if}
  </header>
  <div data-slot="features-showcase-layout">
    <div data-slot="features-showcase-list" role="tablist" aria-label="Features" aria-orientation="vertical">
      {#each view.tabs as t (t.id)}
        <button type="button" role="tab" data-slot="features-showcase-tab" data-id={t.id} aria-selected={t.active ? 'true' : 'false'} tabindex={t.active ? 0 : -1} onclick={() => controller.select(t.id)}>
          <strong>{t.title}</strong>
          <span>{t.text}</span>
          <i data-slot="features-showcase-progress" aria-hidden="true"></i>
        </button>
      {/each}
    </div>
    <div data-slot="features-showcase-stage" role="tabpanel" aria-label="Preview">
      {#each view.screens as sc (sc.id)}
        <div data-slot="features-showcase-screen" data-side={sc.side}>
          <div data-slot="app-window" aria-hidden="true">
            <div data-slot="app-chrome">
              <i></i>
              <i></i>
              <i></i>
              {#if sc.app.url}
                <span data-slot="app-url">{sc.app.url}</span>
              {/if}
            </div>
            <div data-slot="app-body">
              <div data-slot="app-side">
                <div data-slot="app-brand"><b>{sc.app.mark}</b><span>{sc.app.name}</span></div>
                {#each sc.app.nav as nv (nv.id)}
                  <span data-slot="app-nav" data-active={nv.active ? '' : undefined}>{nv.label}</span>
                {/each}
              </div>
              <div data-slot="app-main">
                <div data-slot="app-head">
                  <strong>{sc.app.heading}</strong>
                  {#if sc.app.action}
                    <span data-slot="app-action">{sc.app.action}</span>
                  {/if}
                </div>
                {#if sc.app.hasStats}
                  <div data-slot="app-stats">
                    {#each sc.app.stats as st (st.id)}
                      <div data-slot="app-stat" style:--i={st.index}>
                        <small>{st.label}</small>
                        <b>{st.value}</b>
                        {#if st.delta}
                          <em>{st.delta}</em>
                        {/if}
                      </div>
                    {/each}
                  </div>
                {/if}
                <div data-slot="app-table">
                  <div data-slot="app-row" data-head="">
                    {#each sc.app.columns as co (co.id)}
                      <span>{co.label}</span>
                    {/each}
                  </div>
                  {#each sc.app.rows as rw (rw.id)}
                    <div data-slot="app-row" style:--i={rw.index}>
                      <span data-slot="app-lead"><i>{rw.avatar}</i>{rw.lead}</span>
                      {#each rw.cells as ce (ce.id)}
                        <span>{ce.text}</span>
                      {/each}
                      {#if rw.status}
                        <span>
                          <em data-slot="app-status" data-tone={rw.tone}>{rw.status}</em>
                        </span>
                      {/if}
                    </div>
                  {/each}
                </div>
              </div>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
