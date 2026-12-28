'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The workspace picker: the current one of the root’s `workspaces`, and a menu of them all.
import { type CSSProperties } from 'react'
import { useSidebarContext } from './sidebar-context'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'

export interface SidebarSwitcherProps {
}

export function SidebarSwitcher() {
  const { controller, state } = useSidebarContext('Switcher')

  return (
    <div data-slot="sidebar-picker">
      <Menu onAction={($value: any) => controller.move($value)}>
        <MenuTrigger data-part="sidebar-switch" data-tip={state.place}>
          <span data-slot="sidebar-face" aria-hidden="true" data-tint={state.placeTint ? '' : undefined} style={{ '--sidebar-tint': state.placeTint || 'transparent' } as CSSProperties}>
            {controller.icon(state.placeIcon).path ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon(state.placeIcon).path}></path></svg>
            ) : (
              <>
                {controller.icon(state.placeIcon).src ? (
                  <img alt="" src={controller.icon(state.placeIcon).src} />
                ) : (
                  <>
                    {controller.icon(state.placeIcon).text}
                  </>
                )}
              </>
            )}
          </span>
          <span data-slot="sidebar-who">
            <b>{state.place}</b>
            {state.placeDetail ? (
              <small>{state.placeDetail}</small>
            ) : null}
          </span>
          <span data-slot="sidebar-updown" aria-hidden="true"></span>
        </MenuTrigger>
        <MenuContent data-part="sidebar-menu" aria-label="Workspaces" data-us="" side="bottom" align="start">
          {state.workspaces.map((w) => (
            <MenuItem key={w.id} data-part="sidebar-choice" data-current={w.id === state.workspace ? '' : undefined} aria-current={w.id === state.workspace ? 'true' : undefined} value={w.id}>
              <span data-slot="sidebar-face" aria-hidden="true" data-tint={(w.tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (w.tint ?? '') || 'transparent' } as CSSProperties}>
                {controller.icon(w.icon ?? w.label.slice(0, 1)).path ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={controller.icon(w.icon ?? w.label.slice(0, 1)).path}></path>
                  </svg>
                ) : (
                  <>
                    {controller.icon(w.icon ?? w.label.slice(0, 1)).src ? (
                      <img alt="" src={controller.icon(w.icon ?? w.label.slice(0, 1)).src} />
                    ) : (
                      <>
                        {controller.icon(w.icon ?? w.label.slice(0, 1)).text}
                      </>
                    )}
                  </>
                )}
              </span>
              <span data-slot="sidebar-who">
                <b>{w.label}</b>
                {(w.detail ?? '') ? (
                  <small>{(w.detail ?? '')}</small>
                ) : null}
              </span>
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
    </div>
  )
}
