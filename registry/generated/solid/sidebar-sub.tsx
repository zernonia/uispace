// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// An item with pages under it, which unfold or slide in: `value` names it, `label` and `icon` show on its row.
import { Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useSidebarContext } from './sidebar-context'

export interface SidebarSubProps {
  value: string
  label: string
  icon?: string
  tint?: string

  children?: JSX.Element
}

export function SidebarSub(props: SidebarSubProps) {
  const { controller, state } = useSidebarContext('Sub')

  return (
    <li data-slot="sidebar-item" data-value={props.value} data-open={state().openIds.includes(props.value) ? '' : undefined}>
      <button type="button" data-slot="sidebar-link" aria-expanded={state().openIds.includes(props.value) ? 'true' : 'false'} onClick={() => controller.expand(props.value)}>
        <span data-slot="sidebar-icon" aria-hidden="true" data-tint={(props.tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (props.tint ?? '') || 'transparent' }}>
          <Show when={controller.icon((props.icon ?? '')).path} fallback={<>
            <Show when={controller.icon((props.icon ?? '')).src} fallback={<>
              {controller.icon((props.icon ?? '')).text}
            </>}>
              <img alt="" src={controller.icon((props.icon ?? '')).src} />
            </Show>
          </>}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((props.icon ?? '')).path}></path></svg>
          </Show>
        </span>
        <span data-slot="sidebar-text">{props.label}</span>
        <span data-slot="sidebar-caret" aria-hidden="true"></span>
      </button>
      <div data-slot="sidebar-sub" inert={!(state().openIds.includes(props.value))}>
        <button type="button" data-slot="sidebar-back" onClick={() => controller.expand(props.value)}>{props.label}</button>
        <ul>{props.children}</ul>
      </div>
    </li>
  )
}
