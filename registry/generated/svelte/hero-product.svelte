<script lang="ts">
  // Generated from registry/hero-product/hero-product.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero with the product in it: a tight headline with one phrase underlined by hand, then a window of the real app that rises and un-tilts as it scrolls in, its rows arriving one by one.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createHeroProduct, type HeroAction, type AppScreen } from '@uiverse/core/blocks/hero-product'

  let { badge, title, highlight, subtitle, primary, secondary, note, app, onaction }: {
    badge?: string
    title: string
    highlight?: string
    subtitle?: string
    primary?: string
    secondary?: string
    note?: string
    app: AppScreen
    onaction?: (event: HeroAction) => void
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
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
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
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-product" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <div data-slot="hero-product-copy">
    {#if state.badge}
      <span data-slot="hero-product-badge">{state.badge}</span>
    {/if}
    <h1 data-slot="hero-product-title">
      {state.before}
      {#if state.mark}
        <mark data-slot="hero-product-mark">
          {state.mark}
          <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 14 C 60 5, 140 4, 296 9 M 30 17 C 110 11, 200 11, 270 14" pathLength="1"></path>
          </svg>
        </mark>
      {/if}
      {state.after}
    </h1>
    {#if state.subtitle}
      <p data-slot="hero-product-subtitle">{state.subtitle}</p>
    {/if}
    <div data-slot="hero-product-actions">
      <button type="button" data-slot="button" data-variant="solid" data-size="lg" onclick={() => controller.act('primary')}>{state.primary}</button>
      {#if state.secondary}
        <button type="button" data-slot="button" data-variant="outline" data-size="lg" onclick={() => controller.act('secondary')}>{state.secondary}</button>
      {/if}
    </div>
    {#if state.note}
      <p data-slot="hero-product-note">{state.note}</p>
    {/if}
  </div>
  <div data-slot="hero-product-stage">
    <div data-slot="app-window" aria-hidden="true">
      <div data-slot="app-chrome">
        <i></i>
        <i></i>
        <i></i>
        {#if state.app.url}
          <span data-slot="app-url">{state.app.url}</span>
        {/if}
      </div>
      <div data-slot="app-body">
        <div data-slot="app-side">
          <div data-slot="app-brand"><b>{state.app.mark}</b><span>{state.app.name}</span></div>
          {#each state.app.nav as nv (nv.id)}
            <span data-slot="app-nav" data-active={nv.active ? '' : undefined}>{nv.label}</span>
          {/each}
        </div>
        <div data-slot="app-main">
          <div data-slot="app-head">
            <strong>{state.app.heading}</strong>
            {#if state.app.action}
              <span data-slot="app-action">{state.app.action}</span>
            {/if}
          </div>
          {#if state.app.hasStats}
            <div data-slot="app-stats">
              {#each state.app.stats as st (st.id)}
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
            <div data-slot="app-row" data-head>
              {#each state.app.columns as co (co.id)}
                <span>{co.label}</span>
              {/each}
            </div>
            {#each state.app.rows as rw (rw.id)}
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
