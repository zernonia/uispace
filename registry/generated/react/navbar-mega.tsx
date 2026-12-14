'use client'
// Generated from registry/navbar-mega/navbar-mega.spec.mjs: edit the spec, then run `pnpm generate`.
// A navigation bar whose menus share one panel: moving between them slides the content and resizes the panel; on narrow screens it folds into a menu button.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createNavbarMega, type MegaMenu } from '@uispace/core/blocks/navbar-mega'

export interface NavbarMegaProps {
  brand: string
  menus: MegaMenu[]
  links?: string[]
  cta?: string
  onNavigate?: (event: { id: string }) => void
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
    <section data-slot="navbar-mega" data-block="" ref={root} data-open={state.open ? '' : undefined} data-mobile={state.mobile ? '' : undefined}>
      <nav data-slot="navbar-mega-bar" aria-label="Main" onPointerLeave={() => controller.leave()}>
        <button type="button" data-slot="navbar-mega-brand" onClick={() => controller.navigate('home')}><i aria-hidden="true">{state.mark}</i>{state.brand}</button>
        <ul data-slot="navbar-mega-menus">
          {state.menus.map((m) => (
            <li key={m.id}>
              <button type="button" data-slot="navbar-mega-trigger" aria-expanded={m.on ? 'true' : 'false'} onPointerEnter={() => controller.show(m.id)} onClick={() => controller.toggle(m.id)}>{m.label}<i aria-hidden="true"></i></button>
            </li>
          ))}
          {state.links.map((l) => (
            <li key={l.id}>
              <button type="button" data-slot="navbar-mega-trigger" onPointerEnter={() => controller.leave()} onClick={() => controller.navigate(l.t)}>{l.t}</button>
            </li>
          ))}
        </ul>
        <div data-slot="navbar-mega-end">
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onClick={() => controller.navigate('sign-in')}>Sign in</button>
          <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.navigate('start')}>{state.cta}</button>
          <button type="button" data-slot="navbar-mega-burger" aria-label="Menu" aria-expanded={state.mobile ? 'true' : 'false'} onClick={() => controller.menu()}><i></i><i></i></button>
        </div>
        <div data-slot="navbar-mega-panel" role="presentation" onPointerEnter={() => controller.stay()}>
          {state.panel.map((p) => (
            <div key={p.id} data-slot="navbar-mega-content" role="region" data-dir={state.dir} aria-label={p.label}>
              {p.items.map((x) => (
                <button key={x.id} type="button" data-slot="navbar-mega-item" onClick={() => controller.navigate(x.id)} style={{ '--hue': x.hue, '--j': x.j } as CSSProperties}>
                  <i aria-hidden="true"></i>
                  <span><b>{x.title}</b><small>{x.text}</small></span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </nav>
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
