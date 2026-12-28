// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Who is signed in: the root’s `user`, with a menu.
import { For, Show } from 'solid-js'
import { useSidebarContext } from './sidebar-context'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/solid/menu'

export interface SidebarAccountProps {
}

export function SidebarAccount() {
  const { controller, state } = useSidebarContext('Account')

  return (
    <div data-slot="sidebar-picker">
      <Menu onAction={($value: any) => controller.act($value, 'account')}>
        <MenuTrigger data-part="sidebar-switch" data-tip={state().userName}>
          <span data-slot="sidebar-face" data-round="" aria-hidden="true">
            <Show when={state().userImage} fallback={<>
              {state().userName.slice(0, 1)}
            </>}>
              <img alt="" src={state().userImage} />
            </Show>
          </span>
          <span data-slot="sidebar-who">
            <b>{state().userName}</b>
            <Show when={state().userDetail}>
              <small>{state().userDetail}</small>
            </Show>
          </span>
          <span data-slot="sidebar-updown" aria-hidden="true"></span>
        </MenuTrigger>
        <MenuContent data-part="sidebar-menu" aria-label="Account" data-us="" side="top" align="start">
          <For each={state().userMenu} keyed={(m: any) => m.id}>
            {(m$: () => any) => (
              <MenuItem data-part="sidebar-choice" value={m$().id}>
                <Show when={m$().icon}>
                  <span data-slot="sidebar-face" aria-hidden="true" data-tint={(m$().tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (m$().tint ?? '') || 'transparent' }}>
                    <Show when={controller.icon((m$().icon ?? '')).path} fallback={<>
                      <Show when={controller.icon((m$().icon ?? '')).src} fallback={<>
                        {controller.icon((m$().icon ?? '')).text}
                      </>}>
                        <img alt="" src={controller.icon((m$().icon ?? '')).src} />
                      </Show>
                    </>}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((m$().icon ?? '')).path}></path></svg>
                    </Show>
                  </span>
                </Show>
                <span data-slot="sidebar-who">
                  <b>{m$().label}</b>
                  <Show when={(m$().detail ?? '')}>
                    <small>{(m$().detail ?? '')}</small>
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
