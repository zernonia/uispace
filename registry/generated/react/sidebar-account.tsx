'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Who is signed in: the root’s `user`, with a menu.
import { type CSSProperties } from 'react'
import { useSidebarContext } from './sidebar-context'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'

export interface SidebarAccountProps {
}

export function SidebarAccount() {
  const { controller, state } = useSidebarContext('Account')

  return (
    <div data-slot="sidebar-picker">
      <Menu onAction={($value: any) => controller.act($value, 'account')}>
        <MenuTrigger data-part="sidebar-switch" data-tip={state.userName}>
          <span data-slot="sidebar-face" data-round="" aria-hidden="true">
            {state.userImage ? (
              <img alt="" src={state.userImage} />
            ) : (
              <>
                {state.userName.slice(0, 1)}
              </>
            )}
          </span>
          <span data-slot="sidebar-who">
            <b>{state.userName}</b>
            {state.userDetail ? (
              <small>{state.userDetail}</small>
            ) : null}
          </span>
          <span data-slot="sidebar-updown" aria-hidden="true"></span>
        </MenuTrigger>
        <MenuContent data-part="sidebar-menu" aria-label="Account" data-us="" side="top" align="start">
          {state.userMenu.map((m) => (
            <MenuItem key={m.id} data-part="sidebar-choice" value={m.id}>
              {m.icon ? (
                <span data-slot="sidebar-face" aria-hidden="true" data-tint={(m.tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (m.tint ?? '') || 'transparent' } as CSSProperties}>
                  {controller.icon((m.icon ?? '')).path ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((m.icon ?? '')).path}></path></svg>
                  ) : (
                    <>
                      {controller.icon((m.icon ?? '')).src ? (
                        <img alt="" src={controller.icon((m.icon ?? '')).src} />
                      ) : (
                        <>
                          {controller.icon((m.icon ?? '')).text}
                        </>
                      )}
                    </>
                  )}
                </span>
              ) : null}
              <span data-slot="sidebar-who">
                <b>{m.label}</b>
                {(m.detail ?? '') ? (
                  <small>{(m.detail ?? '')}</small>
                ) : null}
              </span>
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
    </div>
  )
}
