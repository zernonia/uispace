'use client'
// Generated from registry/navbar-mega/navbar-mega.spec.mjs: edit the spec, then run `pnpm generate`.
// A navigation bar whose menus share one panel: moving between them slides the content and resizes the panel; on narrow screens it folds into a menu button.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createNavbarMega, type MegaMenu } from '@uispace/core/blocks/navbar-mega'

import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport } from '@ui-sdk/react/navigation-menu'

export interface NavbarMegaProps {
  brand: string
  menus: MegaMenu[]
  links?: string[]
  cta?: string
  onNavigate?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function NavbarMega(props: NavbarMegaProps) {
  const [controller] = useState(() => createNavbarMega({ brand: props.brand, menus: props.menus, links: props.links, cta: props.cta }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onNavigate: props.onNavigate })
  })
  useEffect(() => controller.setBrand(props.brand), [controller, props.brand])
  useEffect(() => controller.setMenus(props.menus), [controller, props.menus])
  useEffect(() => controller.setLinks(props.links), [controller, props.links])
  useEffect(() => controller.setCta(props.cta), [controller, props.cta])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'navbar-mega', controller: controller, agent: {'actions':{'show':'Open a menu’s panel: pass the menu id.','toggle':'Open a menu’s panel, or close it: pass the menu id.','menu':'Open or close the whole menu (narrow screens).','navigate':'Follow a link: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="navbar-mega" data-block="" data-us="" ref={root} data-open={state.open ? '' : undefined} data-mobile={state.mobile ? '' : undefined} className={props.className}>
      <NavigationMenu data-part="navbar-mega-bar" aria-label="Main" value={state.openId} onValueChange={($value: any) => controller.setOpen($value)}>
        <button type="button" data-slot="navbar-mega-brand" onClick={() => controller.navigate('home')}><i aria-hidden="true">{state.mark}</i>{state.brand}</button>
        <NavigationMenuList data-part="navbar-mega-menus">
          {state.menus.map((m) => (
            <NavigationMenuItem key={m.id} value={m.id}>
              <NavigationMenuTrigger data-part="navbar-mega-trigger">{m.label}</NavigationMenuTrigger>
              <NavigationMenuContent data-part="navbar-mega-content">
                {m.items.map((x) => (
                  <NavigationMenuLink key={x.id} data-part="navbar-mega-item" href={'#' + x.id} data-id={x.id} style={{ '--hue': x.hue, '--j': x.j } as CSSProperties}>
                    <i aria-hidden="true"></i>
                    <span><b>{x.title}</b><small>{x.text}</small></span>
                  </NavigationMenuLink>
                ))}
              </NavigationMenuContent>
            </NavigationMenuItem>
          ))}
          {state.links.map((l) => (
            <NavigationMenuItem key={l.id} value={'link-' + l.id}>
              <NavigationMenuLink data-part="navbar-mega-link" href={'#' + l.id} data-id={l.t}>{l.t}</NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
        <div data-slot="navbar-mega-end">
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onClick={() => controller.navigate('sign-in')}>Sign in</button>
          <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.navigate('start')}>{state.cta}</button>
          <button type="button" data-slot="navbar-mega-burger" aria-label="Menu" aria-expanded={state.mobile ? 'true' : 'false'} onClick={() => controller.menu()}><i></i><i></i></button>
        </div>
        <NavigationMenuViewport data-part="navbar-mega-panel" sideOffset={12}></NavigationMenuViewport>
      </NavigationMenu>
      {state.mobile ? (
        <div data-slot="navbar-mega-sheet">
          {state.menus.map((m) => (
            <div key={m.id}>
              <h3>{m.label}</h3>
              {m.items.map((x) => (
                <button key={x.id} type="button" onClick={() => controller.navigate(x.id)}>{x.title}</button>
              ))}
            </div>
          ))}
          <div>
            {state.links.map((l) => (
              <button key={l.id} type="button" onClick={() => controller.navigate(l.t)}>{l.t}</button>
            ))}
          </div>
        </div>
      ) : null}
      <div data-slot="navbar-mega-page" aria-hidden="true"><i></i><i></i><i></i></div>
    </section>
  )
}
