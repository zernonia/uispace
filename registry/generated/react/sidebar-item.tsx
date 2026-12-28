'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page: `value` names it, `href` makes it a link, `icon` shows when collapsed (or fill `mark` with an icon component), `badge` and `hint` sit at the end. Its children are the label.
import { type CSSProperties, type ReactNode } from 'react'
import { useSidebarContext } from './sidebar-context'

export interface SidebarItemProps {
  value: string
  icon?: string
  badge?: string
  hint?: string
  href?: string
  tint?: string
  status?: string
  action?: string

  children?: ReactNode
  mark?: ReactNode
}

export function SidebarItem(props: SidebarItemProps) {
  const { controller, state } = useSidebarContext('Item')

  return (
    <li data-slot="sidebar-item" data-value={props.value}>
      {props.href ? (
        <a data-slot="sidebar-link" href={props.href} aria-current={state.value === props.value ? 'page' : undefined} data-active={state.value === props.value ? '' : undefined} onClick={() => controller.select(props.value)}>
          <span data-slot="sidebar-icon" aria-hidden="true" data-tint={(props.tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (props.tint ?? '') || 'transparent' } as CSSProperties}>
            {props.mark ?? (
              <>
                {controller.icon((props.icon ?? '')).path ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((props.icon ?? '')).path}></path></svg>
                ) : (
                  <>
                    {controller.icon((props.icon ?? '')).src ? (
                      <img alt="" src={controller.icon((props.icon ?? '')).src} />
                    ) : (
                      <>
                        {controller.icon((props.icon ?? '')).text}
                      </>
                    )}
                  </>
                )}
              </>
            )}
            {(props.status ?? '') ? (
              <i data-slot="sidebar-status" data-status={(props.status ?? '')}></i>
            ) : null}
          </span>
          <span data-slot="sidebar-text">{props.children}</span>
          {(props.hint ?? '') ? (
            <span data-slot="sidebar-hint">{(props.hint ?? '')}</span>
          ) : null}
          {(props.badge ?? '') ? (
            <span data-slot="sidebar-badge">{(props.badge ?? '')}</span>
          ) : null}
        </a>
      ) : (
        <button type="button" data-slot="sidebar-link" aria-current={state.value === props.value ? 'page' : undefined} data-active={state.value === props.value ? '' : undefined} onClick={() => controller.select(props.value)}>
          <span data-slot="sidebar-icon" aria-hidden="true" data-tint={(props.tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (props.tint ?? '') || 'transparent' } as CSSProperties}>
            {props.mark ?? (
              <>
                {controller.icon((props.icon ?? '')).path ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((props.icon ?? '')).path}></path></svg>
                ) : (
                  <>
                    {controller.icon((props.icon ?? '')).src ? (
                      <img alt="" src={controller.icon((props.icon ?? '')).src} />
                    ) : (
                      <>
                        {controller.icon((props.icon ?? '')).text}
                      </>
                    )}
                  </>
                )}
              </>
            )}
            {(props.status ?? '') ? (
              <i data-slot="sidebar-status" data-status={(props.status ?? '')}></i>
            ) : null}
          </span>
          <span data-slot="sidebar-text">{props.children}</span>
          {(props.hint ?? '') ? (
            <span data-slot="sidebar-hint">{(props.hint ?? '')}</span>
          ) : null}
          {(props.badge ?? '') ? (
            <span data-slot="sidebar-badge">{(props.badge ?? '')}</span>
          ) : null}
        </button>
      )}
      {props.action ? (
        <button type="button" data-slot="sidebar-action" aria-label={props.action} onClick={() => controller.act(props.value)}></button>
      ) : null}
    </li>
  )
}
