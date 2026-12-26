<script lang="ts">
  // Generated from registry/hero-product/hero-product.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero with the product in it: a tight headline with one phrase underlined by hand, then a window of the real app that rises and un-tilts as it scrolls in, its rows arriving one by one.
  import { onMount, untrack } from 'svelte'
  import { createHeroProduct, type HeroAction, type AppScreen } from '@uispace/core/blocks/hero-product'

  let { badge, title, highlight, subtitle, primary, secondary, note, app, onaction, class: className }: {
    badge?: string
    title: string
    highlight?: string
    subtitle?: string
    primary?: string
    secondary?: string
    note?: string
    app: AppScreen
    onaction?: (event: HeroAction) => void
    class?: string
  } = $props()

  const controller = createHeroProduct({
    badge: untrack(() => badge),
    title: untrack(() => title),
    highlight: untrack(() => highlight),
    subtitle: untrack(() => subtitle),
    primary: untrack(() => primary),
    secondary: untrack(() => secondary),
    note: untrack(() => note),
    app: untrack(() => app),
    onAction: (event) => onaction?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBadge(badge))
  $effect(() => controller.setTitle(title))
  $effect(() => controller.setHighlight(highlight))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setPrimary(primary))
  $effect(() => controller.setSecondary(secondary))
  $effect(() => controller.setNote(note))
  $effect(() => controller.setApp(app))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-product', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-product" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="hero-product-copy">
    {#if view.badge}
      <span data-slot="hero-product-badge">{view.badge}</span>
    {/if}
    <h1 data-slot="hero-product-title">
      {view.before}
      {#if view.mark}
        <mark data-slot="hero-product-mark">
          {view.mark}
          <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 14 C 60 5, 140 4, 296 9 M 30 17 C 110 11, 200 11, 270 14" pathLength="1"></path>
          </svg>
        </mark>
      {/if}
      {view.after}
    </h1>
    {#if view.subtitle}
      <p data-slot="hero-product-subtitle">{view.subtitle}</p>
    {/if}
    <div data-slot="hero-product-actions">
      <button type="button" data-slot="button" data-variant="solid" data-size="lg" onclick={() => controller.act('primary')}>{view.primary}</button>
      {#if view.secondary}
        <button type="button" data-slot="button" data-variant="outline" data-size="lg" onclick={() => controller.act('secondary')}>{view.secondary}</button>
      {/if}
    </div>
    {#if view.note}
      <p data-slot="hero-product-note">{view.note}</p>
    {/if}
  </div>
  <div data-slot="hero-product-stage">
    <div data-slot="app-window" aria-hidden="true">
      <div data-slot="app-chrome">
        <i></i>
        <i></i>
        <i></i>
        {#if view.app.url}
          <span data-slot="app-url">{view.app.url}</span>
        {/if}
      </div>
      <div data-slot="app-body">
        <div data-slot="app-side">
          <div data-slot="app-brand"><b>{view.app.mark}</b><span>{view.app.name}</span></div>
          {#each view.app.nav as nv (nv.id)}
            <span data-slot="app-nav" data-active={nv.active ? '' : undefined}>{nv.label}</span>
          {/each}
        </div>
        <div data-slot="app-main">
          <div data-slot="app-head">
            <strong>{view.app.heading}</strong>
            {#if view.app.action}
              <span data-slot="app-action">{view.app.action}</span>
            {/if}
          </div>
          {#if view.app.hasStats}
            <div data-slot="app-stats">
              {#each view.app.stats as st (st.id)}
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
              {#each view.app.columns as co (co.id)}
                <span>{co.label}</span>
              {/each}
            </div>
            {#each view.app.rows as rw (rw.id)}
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
</section>
