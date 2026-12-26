<script lang="ts">
  // Generated from registry/navbar/navbar.spec.mjs: edit the spec, then run `pnpm generate`.
  // Brand, links and a call to action; a soft pill follows the pointer across the links, and on narrow screens a menu button opens them.
  import { onMount, untrack } from 'svelte'
  import { createNavbar, type NavLink } from '@uispace/core/blocks/navbar'

  import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@ui-sdk/svelte/navigation-menu'

  let { brand, links, cta, value, onnavigate, class: className }: {
    brand: string
    links: NavLink[]
    cta?: string
    value?: string
    onnavigate?: (event: { id: string }) => void
    class?: string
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

<header data-slot="navbar" data-block="" data-us="" bind:this={root} data-open={view.open ? '' : undefined} class={className}>
  <div data-slot="navbar-bar">
    <span data-slot="navbar-brand"><i aria-hidden="true"></i>{view.brand}</span>
    <NavigationMenu data-part="navbar-nav" aria-label="Main">
      <NavigationMenuList data-part="navbar-links">
        <li data-slot="navbar-hover" aria-hidden="true"></li>
        {#each view.links as l (l.id)}
          <NavigationMenuItem value={l.id}>
            <NavigationMenuLink data-part="navbar-link" href={'#' + l.id} data-id={l.id} current={l.active}>{l.label}</NavigationMenuLink>
          </NavigationMenuItem>
        {/each}
      </NavigationMenuList>
    </NavigationMenu>
    <div data-slot="navbar-end">
      <button type="button" data-slot="button" data-variant="solid" data-size="sm">{view.cta}</button>
      <button type="button" data-slot="navbar-burger" aria-label="Menu" aria-expanded={view.open ? 'true' : 'false'} onclick={() => controller.toggleMenu()}><i></i><i></i></button>
    </div>
  </div>
</header>
