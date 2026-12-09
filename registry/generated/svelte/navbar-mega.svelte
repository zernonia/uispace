<script lang="ts">
  // Generated from registry/navbar-mega/navbar-mega.spec.mjs: edit the spec, then run `pnpm generate`.
  // A navigation bar whose menus share one panel: moving between them slides the content and resizes the panel; on narrow screens it folds into a menu button.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createNavbarMega, type MegaMenu } from '@uiverse/core/blocks/navbar-mega'

  let { brand, menus, links, cta, onnavigate }: {
    brand: string
    menus: MegaMenu[]
    links?: string[]
    cta?: string
    onnavigate?: (event: { id: string }) => void
  } = $props()

  const controller = createNavbarMega({
    brand: untrack(() => brand),
    menus: untrack(() => menus),
    links: untrack(() => links),
    cta: untrack(() => cta),
    onNavigate: (event) => onnavigate?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBrand(brand))
  $effect(() => controller.setMenus(menus))
  $effect(() => controller.setLinks(links))
  $effect(() => controller.setCta(cta))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="navbar-mega" data-block bind:this={root} data-open={state.open ? '' : undefined} data-mobile={state.mobile ? '' : undefined}>
  <nav data-slot="navbar-mega-bar" aria-label="Main" onpointerleave={() => controller.leave()}>
    <button type="button" data-slot="navbar-mega-brand" onclick={() => controller.navigate('home')}><i aria-hidden="true">{state.mark}</i>{state.brand}</button>
    <ul data-slot="navbar-mega-menus">
      {#each state.menus as m (m.id)}
        <li>
          <button type="button" data-slot="navbar-mega-trigger" aria-expanded={m.on ? 'true' : 'false'} onpointerenter={() => controller.show(m.id)} onclick={() => controller.toggle(m.id)}>{m.label}<i aria-hidden="true"></i></button>
        </li>
      {/each}
      {#each state.links as l (l.id)}
        <li>
          <button type="button" data-slot="navbar-mega-trigger" onpointerenter={() => controller.leave()} onclick={() => controller.navigate(l.t)}>{l.t}</button>
        </li>
      {/each}
    </ul>
    <div data-slot="navbar-mega-end">
      <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onclick={() => controller.navigate('sign-in')}>Sign in</button>
      <button type="button" data-slot="button" data-variant="solid" data-size="sm" onclick={() => controller.navigate('start')}>{state.cta}</button>
      <button type="button" data-slot="navbar-mega-burger" aria-label="Menu" aria-expanded={state.mobile ? 'true' : 'false'} onclick={() => controller.menu()}><i></i><i></i></button>
    </div>
    <div data-slot="navbar-mega-panel" onpointerenter={() => controller.stay()}>
      {#each state.panel as p (p.id)}
        <div data-slot="navbar-mega-content" role="region" data-dir={state.dir} aria-label={p.label}>
          {#each p.items as x (x.id)}
            <button type="button" data-slot="navbar-mega-item" onclick={() => controller.navigate(x.id)} style:--hue={x.hue} style:--j={x.j}>
              <i aria-hidden="true"></i>
              <span><b>{x.title}</b><small>{x.text}</small></span>
            </button>
          {/each}
        </div>
      {/each}
    </div>
  </nav>
  {#if state.mobile}
    <div data-slot="navbar-mega-sheet">
      {#each state.menus as m (m.id)}
        <div>
          <h3>{m.label}</h3>
          {#each m.items as x (x.id)}
            <button type="button" onclick={() => controller.navigate(x.id)}>{x.title}</button>
          {/each}
        </div>
      {/each}
      <div>
        {#each state.links as l (l.id)}
          <button type="button" onclick={() => controller.navigate(l.t)}>{l.t}</button>
        {/each}
      </div>
    </div>
  {/if}
  <div data-slot="navbar-mega-page" aria-hidden="true"><i></i><i></i><i></i></div>
</section>
