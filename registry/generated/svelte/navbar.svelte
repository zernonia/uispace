<script lang="ts">
  // Generated from registry/navbar/navbar.spec.mjs: edit the spec, then run `pnpm generate`.
  // Brand, links and a call to action; a soft pill follows the pointer across the links, and on narrow screens a menu button opens them.
  import { onMount, untrack } from 'svelte'
  import { createNavbar, type NavLink } from '@uispace/core/blocks/navbar'

  let { brand, links, cta, value, onnavigate }: {
    brand: string
    links: NavLink[]
    cta?: string
    value?: string
    onnavigate?: (event: { id: string }) => void
  } = $props()

  const controller = createNavbar({
    brand: untrack(() => brand),
    links: untrack(() => links),
    cta: untrack(() => cta),
    value: untrack(() => value),
    onNavigate: (event) => onnavigate?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBrand(brand))
  $effect(() => controller.setLinks(links))
  $effect(() => controller.setCta(cta))
  $effect(() => controller.setValue(value))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'navbar', controller: controller, agent: {'actions':{'go':'Follow a link: pass its id.','toggleMenu':'Open or close the menu (narrow screens).'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<header data-slot="navbar" data-block="" bind:this={root} data-open={view.open ? '' : undefined}>
  <div data-slot="navbar-bar">
    <span data-slot="navbar-brand"><i aria-hidden="true"></i>{view.brand}</span>
    <nav data-slot="navbar-nav" aria-label="Main">
      <ul data-slot="navbar-links">
        <li data-slot="navbar-hover" aria-hidden="true"></li>
        {#each view.links as l (l.id)}
          <li>
            <button type="button" data-slot="navbar-link" aria-current={l.active ? 'page' : undefined} onclick={() => controller.go(l.id)}>{l.label}</button>
          </li>
        {/each}
      </ul>
    </nav>
    <div data-slot="navbar-end">
      <button type="button" data-slot="button" data-variant="solid" data-size="sm">{view.cta}</button>
      <button type="button" data-slot="navbar-burger" aria-label="Menu" aria-expanded={view.open ? 'true' : 'false'} onclick={() => controller.toggleMenu()}><i></i><i></i></button>
    </div>
  </div>
</header>
