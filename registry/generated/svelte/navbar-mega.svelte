<script lang="ts">
  // Generated from registry/navbar-mega/navbar-mega.spec.mjs: edit the spec, then run `pnpm generate`.
  // A navigation bar whose menus share one panel: moving between them slides the content and resizes the panel; on narrow screens it folds into a menu button.
  import { onMount, untrack } from 'svelte'
  import { createNavbarMega, type MegaMenu } from '@uispace/core/blocks/navbar-mega'

  import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport } from '@ui-sdk/svelte/navigation-menu'

  let { brand, menus, links, cta, onnavigate, class: className }: {
    brand: string
    menus: MegaMenu[]
    links?: string[]
    cta?: string
    onnavigate?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createNavbarMega({
    brand: untrack(() => brand),
    menus: untrack(() => menus),
    links: untrack(() => links),
    cta: untrack(() => cta),
    onNavigate: (event) => onnavigate?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setBrand(brand))
  $effect(() => controller.setMenus(menus))
  $effect(() => controller.setLinks(links))
  $effect(() => controller.setCta(cta))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'navbar-mega', controller: controller, agent: {'actions':{'show':'Open a menu’s panel: pass the menu id.','toggle':'Open a menu’s panel, or close it: pass the menu id.','menu':'Open or close the whole menu (narrow screens).','navigate':'Follow a link: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="navbar-mega" data-block="" data-us="" bind:this={root} data-open={view.open ? '' : undefined} data-mobile={view.mobile ? '' : undefined} class={className}>
  <NavigationMenu data-part="navbar-mega-bar" aria-label="Main" value={view.openId} onValueChange={($value: any) => controller.setOpen($value)}>
    <button type="button" data-slot="navbar-mega-brand" onclick={() => controller.navigate('home')}><i aria-hidden="true">{view.mark}</i>{view.brand}</button>
    <NavigationMenuList data-part="navbar-mega-menus">
      {#each view.menus as m (m.id)}
        <NavigationMenuItem value={m.id}>
          <NavigationMenuTrigger data-part="navbar-mega-trigger">{m.label}</NavigationMenuTrigger>
          <NavigationMenuContent data-part="navbar-mega-content">
            {#each m.items as x (x.id)}
              <NavigationMenuLink data-part="navbar-mega-item" href={'#' + x.id} data-id={x.id} style={`--hue: ${x.hue}; --j: ${x.j}`}>
                <i aria-hidden="true"></i>
                <span><b>{x.title}</b><small>{x.text}</small></span>
              </NavigationMenuLink>
            {/each}
          </NavigationMenuContent>
        </NavigationMenuItem>
      {/each}
      {#each view.links as l (l.id)}
        <NavigationMenuItem value={'link-' + l.id}>
          <NavigationMenuLink data-part="navbar-mega-link" href={'#' + l.id} data-id={l.t}>{l.t}</NavigationMenuLink>
        </NavigationMenuItem>
      {/each}
    </NavigationMenuList>
    <div data-slot="navbar-mega-end">
      <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onclick={() => controller.navigate('sign-in')}>Sign in</button>
      <button type="button" data-slot="button" data-variant="solid" data-size="sm" onclick={() => controller.navigate('start')}>{view.cta}</button>
      <button type="button" data-slot="navbar-mega-burger" aria-label="Menu" aria-expanded={view.mobile ? 'true' : 'false'} onclick={() => controller.menu()}><i></i><i></i></button>
    </div>
    <NavigationMenuViewport data-part="navbar-mega-panel" sideOffset={12}></NavigationMenuViewport>
  </NavigationMenu>
  {#if view.mobile}
    <div data-slot="navbar-mega-sheet">
      {#each view.menus as m (m.id)}
        <div>
          <h3>{m.label}</h3>
          {#each m.items as x (x.id)}
            <button type="button" onclick={() => controller.navigate(x.id)}>{x.title}</button>
          {/each}
        </div>
      {/each}
      <div>
        {#each view.links as l (l.id)}
          <button type="button" onclick={() => controller.navigate(l.t)}>{l.t}</button>
        {/each}
      </div>
    </div>
  {/if}
  <div data-slot="navbar-mega-page" aria-hidden="true"><i></i><i></i><i></i></div>
</section>
