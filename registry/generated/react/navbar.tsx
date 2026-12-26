'use client'
// Generated from registry/navbar/navbar.spec.mjs: edit the spec, then run `pnpm generate`.
// Brand, links and a call to action; a soft pill follows the pointer across the links, and on narrow screens a menu button opens them.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createNavbar, type NavLink } from '@uispace/core/blocks/navbar'

import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@ui-sdk/react/navigation-menu'

export interface NavbarProps {
  brand: string
  links: NavLink[]
  cta?: string
  value?: string
  onNavigate?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function Navbar(props: NavbarProps) {
  const [controller] = useState(() => createNavbar({ brand: props.brand, links: props.links, cta: props.cta, value: props.value }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['header']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onNavigate: props.onNavigate })
  })
  useEffect(() => controller.setBrand(props.brand), [controller, props.brand])
  useEffect(() => controller.setLinks(props.links), [controller, props.links])
  useEffect(() => controller.setCta(props.cta), [controller, props.cta])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'navbar', controller: controller, agent: {'actions':{'go':'Follow a link: pass its id.','toggleMenu':'Open or close the menu (narrow screens).'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <header data-slot="navbar" data-block="" data-us="" ref={root} data-open={state.open ? '' : undefined} className={props.className}>
      <div data-slot="navbar-bar">
        <span data-slot="navbar-brand"><i aria-hidden="true"></i>{state.brand}</span>
        <NavigationMenu data-part="navbar-nav" aria-label="Main">
          <NavigationMenuList data-part="navbar-links">
            <li data-slot="navbar-hover" aria-hidden="true"></li>
            {state.links.map((l) => (
              <NavigationMenuItem key={l.id} value={l.id}>
                <NavigationMenuLink data-part="navbar-link" href={'#' + l.id} data-id={l.id} current={l.active}>{l.label}</NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div data-slot="navbar-end">
          <button type="button" data-slot="button" data-variant="solid" data-size="sm">{state.cta}</button>
          <button type="button" data-slot="navbar-burger" aria-label="Menu" aria-expanded={state.open ? 'true' : 'false'} onClick={() => controller.toggleMenu()}><i></i><i></i></button>
        </div>
      </div>
    </header>
  )
}
