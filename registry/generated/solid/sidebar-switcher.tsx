// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The workspace picker: the current one of the root’s `workspaces`, and a menu of them all.
import { For, Show } from 'solid-js'
import { useSidebarContext } from './sidebar-context'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/solid/menu'

export interface SidebarSwitcherProps {
}

export function SidebarSwitcher() {
  const { controller, state } = useSidebarContext('Switcher')

  return (
    <div data-slot="sidebar-picker">
      <Menu onAction={($value: any) => controller.move($value)}>
        <MenuTrigger data-part="sidebar-switch" data-tip={state().place}>
          <span data-slot="sidebar-face" aria-hidden="true" data-tint={state().placeTint ? '' : undefined} style={{ '--sidebar-tint': state().placeTint || 'transparent' }}>
            <Show when={controller.icon(state().placeIcon).path} fallback={<>
              <Show when={controller.icon(state().placeIcon).src} fallback={<>
                {controller.icon(state().placeIcon).text}
              </>}>
                <img alt="" src={controller.icon(state().placeIcon).src} />
              </Show>
            </>}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon(state().placeIcon).path}></path></svg>
            </Show>
          </span>
          <span data-slot="sidebar-who">
            <b>{state().place}</b>
            <Show when={state().placeDetail}>
              <small>{state().placeDetail}</small>
            </Show>
          </span>
          <span data-slot="sidebar-updown" aria-hidden="true"></span>
        </MenuTrigger>
        <MenuContent data-part="sidebar-menu" aria-label="Workspaces" data-us="" side="bottom" align="start">
          <For each={state().workspaces} keyed={(w: any) => w.id}>
            {(w$: () => any) => (
              <MenuItem data-part="sidebar-choice" data-current={w$().id === state().workspace ? '' : undefined} aria-current={w$().id === state().workspace ? 'true' : undefined} value={w$().id}>
                <span data-slot="sidebar-face" aria-hidden="true" data-tint={(w$().tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (w$().tint ?? '') || 'transparent' }}>
                  <Show when={controller.icon(w$().icon ?? w$().label.slice(0, 1)).path} fallback={<>
                    <Show when={controller.icon(w$().icon ?? w$().label.slice(0, 1)).src} fallback={<>
                      {controller.icon(w$().icon ?? w$().label.slice(0, 1)).text}
                    </>}>
                      <img alt="" src={controller.icon(w$().icon ?? w$().label.slice(0, 1)).src} />
                    </Show>
                  </>}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={controller.icon(w$().icon ?? w$().label.slice(0, 1)).path}></path>
                    </svg>
                  </Show>
                </span>
                <span data-slot="sidebar-who">
                  <b>{w$().label}</b>
                  <Show when={(w$().detail ?? '')}>
                    <small>{(w$().detail ?? '')}</small>
                  </Show>
                </span>
              </MenuItem>
            )}
          </For>
        </MenuContent>
      </Menu>
    </div>
  )
}
