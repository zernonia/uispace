// Generated from registry/navbar-mega/navbar-mega.spec.mjs: edit the spec, then run `pnpm generate`.
// A navigation bar whose menus share one panel: moving between them slides the content and resizes the panel; on narrow screens it folds into a menu button.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createNavbarMega, type MegaMenu } from '@uispace/core/blocks/navbar-mega'

export interface NavbarMegaProps {
  brand: string
  menus: MegaMenu[]
  links?: string[]
  cta?: string
  onNavigate?: (event: { id: string }) => void
}

export function NavbarMega(props: NavbarMegaProps) {
  const controller = createNavbarMega({
    brand: props.brand,
    menus: props.menus,
    links: props.links,
    cta: props.cta,
    onNavigate: (event) => props.onNavigate?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.brand, (value) => controller.setBrand(value))
  createEffect(() => props.menus, (value) => controller.setMenus(value))
  createEffect(() => props.links, (value) => controller.setLinks(value))
  createEffect(() => props.cta, (value) => controller.setCta(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'navbar-mega', controller: controller, agent: {'actions':{'show':'Open a menu’s panel: pass the menu id.','toggle':'Open a menu’s panel, or close it: pass the menu id.','menu':'Open or close the whole menu (narrow screens).','navigate':'Follow a link: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="navbar-mega" data-block="" ref={root} data-open={state().open ? '' : undefined} data-mobile={state().mobile ? '' : undefined}>
      <nav data-slot="navbar-mega-bar" aria-label="Main" onPointerLeave={() => controller.leave()}>
        <button type="button" data-slot="navbar-mega-brand" onClick={() => controller.navigate('home')}><i aria-hidden="true">{state().mark}</i>{state().brand}</button>
        <ul data-slot="navbar-mega-menus">
          <For each={state().menus} keyed={(m: any) => m.id}>
            {(m$: () => any) => (
              <li>
                <button type="button" data-slot="navbar-mega-trigger" aria-expanded={m$().on ? 'true' : 'false'} onPointerEnter={() => controller.show(m$().id)} onClick={() => controller.toggle(m$().id)}>{m$().label}<i aria-hidden="true"></i></button>
              </li>
            )}
          </For>
          <For each={state().links} keyed={(l: any) => l.id}>
            {(l$: () => any) => (
              <li>
                <button type="button" data-slot="navbar-mega-trigger" onPointerEnter={() => controller.leave()} onClick={() => controller.navigate(l$().t)}>{l$().t}</button>
              </li>
            )}
          </For>
        </ul>
        <div data-slot="navbar-mega-end">
          <button type="button" data-slot="button" data-variant="ghost" data-size="sm" onClick={() => controller.navigate('sign-in')}>Sign in</button>
          <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.navigate('start')}>{state().cta}</button>
          <button type="button" data-slot="navbar-mega-burger" aria-label="Menu" aria-expanded={state().mobile ? 'true' : 'false'} onClick={() => controller.menu()}><i></i><i></i></button>
        </div>
        <div data-slot="navbar-mega-panel" role="presentation" onPointerEnter={() => controller.stay()}>
          <For each={state().panel} keyed={(p: any) => p.id}>
            {(p$: () => any) => (
              <div data-slot="navbar-mega-content" role="region" data-dir={state().dir} aria-label={p$().label}>
                <For each={p$().items} keyed={(x: any) => x.id}>
                  {(x$: () => any) => (
                    <button type="button" data-slot="navbar-mega-item" onClick={() => controller.navigate(x$().id)} style={{ '--hue': x$().hue, '--j': x$().j }}>
                      <i aria-hidden="true"></i>
                      <span><b>{x$().title}</b><small>{x$().text}</small></span>
                    </button>
                  )}
                </For>
              </div>
            )}
          </For>
        </div>
      </nav>
      <Show when={state().mobile}>
        <div data-slot="navbar-mega-sheet">
          <For each={state().menus} keyed={(m: any) => m.id}>
            {(m$: () => any) => (
              <div>
                <h3>{m$().label}</h3>
                <For each={m$().items} keyed={(x: any) => x.id}>
                  {(x$: () => any) => (
                    <button type="button" onClick={() => controller.navigate(x$().id)}>{x$().title}</button>
                  )}
                </For>
              </div>
            )}
          </For>
          <div>
            <For each={state().links} keyed={(l: any) => l.id}>
              {(l$: () => any) => (
                <button type="button" onClick={() => controller.navigate(l$().t)}>{l$().t}</button>
              )}
            </For>
          </div>
        </div>
      </Show>
      <div data-slot="navbar-mega-page" aria-hidden="true"><i></i><i></i><i></i></div>
    </section>
  )
}
