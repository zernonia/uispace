// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A labelled group of items. `collapsible` lets people fold it away by its label; `closed` starts it folded.
import { Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useSidebarContext } from './sidebar-context'

export interface SidebarGroupProps {
  label?: string
  collapsible?: boolean
  closed?: boolean

  children?: JSX.Element
}

export function SidebarGroup(props: SidebarGroupProps) {
  const { controller, state } = useSidebarContext('Group')

  return (
    <div data-slot="sidebar-group" data-closed={(!state().query && (state().closed[props.label ?? ''] ?? !!props.closed)) ? '' : undefined}>
      <Show when={props.collapsible} fallback={<>
        <Show when={(props.label ?? '')}>
          <p data-slot="sidebar-label">{(props.label ?? '')}</p>
        </Show>
      </>}>
        <button type="button" data-slot="sidebar-label" aria-expanded={(!state().query && (state().closed[props.label ?? ''] ?? !!props.closed)) ? 'false' : 'true'} onClick={() => controller.fold(props.label ?? '', state().closed[props.label ?? ''] ?? !!props.closed)}>
          {(props.label ?? '')}
          <span data-slot="sidebar-caret" aria-hidden="true"></span>
        </button>
      </Show>
      <div data-slot="sidebar-list" inert={(!state().query && (state().closed[props.label ?? ''] ?? !!props.closed))}><ul>{props.children}</ul></div>
    </div>
  )
}
