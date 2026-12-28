// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page: `value` names it, `href` makes it a link, `icon` shows when collapsed (or fill `mark` with an icon component), `badge` and `hint` sit at the end. Its children are the label.
import { Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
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

  children?: JSX.Element
  mark?: JSX.Element
}

export function SidebarItem(props: SidebarItemProps) {
  const { controller, state } = useSidebarContext('Item')

  return (
    <li data-slot="sidebar-item" data-value={props.value}>
      <Show when={props.href} fallback={<button type="button" data-slot="sidebar-link" aria-current={state().value === props.value ? 'page' : undefined} data-active={state().value === props.value ? '' : undefined} onClick={() => controller.select(props.value)}>
        <span data-slot="sidebar-icon" aria-hidden="true" data-tint={(props.tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (props.tint ?? '') || 'transparent' }}>
          {props.mark ?? (
            <>
              <Show when={controller.icon((props.icon ?? '')).path} fallback={<>
                <Show when={controller.icon((props.icon ?? '')).src} fallback={<>
                  {controller.icon((props.icon ?? '')).text}
                </>}>
                  <img alt="" src={controller.icon((props.icon ?? '')).src} />
                </Show>
              </>}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((props.icon ?? '')).path}></path></svg>
              </Show>
            </>
          )}
          <Show when={(props.status ?? '')}>
            <i data-slot="sidebar-status" data-status={(props.status ?? '')}></i>
          </Show>
        </span>
        <span data-slot="sidebar-text">{props.children}</span>
        <Show when={(props.hint ?? '')}>
          <span data-slot="sidebar-hint">{(props.hint ?? '')}</span>
        </Show>
        <Show when={(props.badge ?? '')}>
          <span data-slot="sidebar-badge">{(props.badge ?? '')}</span>
        </Show>
      </button>}>
        <a data-slot="sidebar-link" href={props.href} aria-current={state().value === props.value ? 'page' : undefined} data-active={state().value === props.value ? '' : undefined} onClick={() => controller.select(props.value)}>
          <span data-slot="sidebar-icon" aria-hidden="true" data-tint={(props.tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (props.tint ?? '') || 'transparent' }}>
            {props.mark ?? (
              <>
                <Show when={controller.icon((props.icon ?? '')).path} fallback={<>
                  <Show when={controller.icon((props.icon ?? '')).src} fallback={<>
                    {controller.icon((props.icon ?? '')).text}
                  </>}>
                    <img alt="" src={controller.icon((props.icon ?? '')).src} />
                  </Show>
                </>}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((props.icon ?? '')).path}></path></svg>
                </Show>
              </>
            )}
            <Show when={(props.status ?? '')}>
              <i data-slot="sidebar-status" data-status={(props.status ?? '')}></i>
            </Show>
          </span>
          <span data-slot="sidebar-text">{props.children}</span>
          <Show when={(props.hint ?? '')}>
            <span data-slot="sidebar-hint">{(props.hint ?? '')}</span>
          </Show>
          <Show when={(props.badge ?? '')}>
            <span data-slot="sidebar-badge">{(props.badge ?? '')}</span>
          </Show>
        </a>
      </Show>
      <Show when={props.action}>
        <button type="button" data-slot="sidebar-action" aria-label={props.action} onClick={() => controller.act(props.value)}></button>
      </Show>
    </li>
  )
}
