// Generated from registry/navbar/navbar.spec.mjs: edit the spec, then run `pnpm generate`.
// Brand, links and a call to action; a soft pill follows the pointer across the links, and on narrow screens a menu button opens them.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createNavbar, type NavLink } from '@uispace/core/blocks/navbar'

import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@ui-sdk/solid/navigation-menu'

export interface NavbarProps {
  brand: string
  links: NavLink[]
  cta?: string
  value?: string
  onNavigate?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function Navbar(props: NavbarProps) {
  const controller = createNavbar({
    brand: props.brand,
    links: props.links,
    cta: props.cta,
    value: props.value,
    onNavigate: (event) => props.onNavigate?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['header']

  createEffect(() => props.brand, (value) => controller.setBrand(value))
  createEffect(() => props.links, (value) => controller.setLinks(value))
  createEffect(() => props.cta, (value) => controller.setCta(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'navbar', controller: controller, agent: {'actions':{'go':'Follow a link: pass its id.','toggleMenu':'Open or close the menu (narrow screens).'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <header data-slot="navbar" data-block="" data-us="" ref={root} data-open={state().open ? '' : undefined} class={props.class}>
      <div data-slot="navbar-bar">
        <span data-slot="navbar-brand"><i aria-hidden="true"></i>{state().brand}</span>
        <NavigationMenu data-part="navbar-nav" aria-label="Main">
          <NavigationMenuList data-part="navbar-links">
            <li data-slot="navbar-hover" aria-hidden="true"></li>
            <For each={state().links} keyed={(l: any) => l.id}>
              {(l$: () => any) => (
                <NavigationMenuItem value={l$().id}>
                  <NavigationMenuLink data-part="navbar-link" href={'#' + l$().id} data-id={l$().id} current={l$().active}>{l$().label}</NavigationMenuLink>
                </NavigationMenuItem>
              )}
            </For>
          </NavigationMenuList>
        </NavigationMenu>
        <div data-slot="navbar-end">
          <button type="button" data-slot="button" data-variant="solid" data-size="sm">{state().cta}</button>
          <button type="button" data-slot="navbar-burger" aria-label="Menu" aria-expanded={state().open ? 'true' : 'false'} onClick={() => controller.toggleMenu()}><i></i><i></i></button>
        </div>
      </div>
    </header>
  )
}
