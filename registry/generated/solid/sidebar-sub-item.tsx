// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page inside a Sub. Its children are the label.
import { Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useSidebarContext } from './sidebar-context'

export interface SidebarSubItemProps {
  value: string
  href?: string

  children?: JSX.Element
}

export function SidebarSubItem(props: SidebarSubItemProps) {
  const { controller, state } = useSidebarContext('SubItem')

  return (
    <li>
      <Show when={props.href} fallback={<button type="button" data-slot="sidebar-sublink" aria-current={state().value === props.value ? 'page' : undefined} onClick={() => controller.select(props.value)}><span data-slot="sidebar-text">{props.children}</span></button>}>
        <a data-slot="sidebar-sublink" href={props.href} aria-current={state().value === props.value ? 'page' : undefined} onClick={() => controller.select(props.value)}><span data-slot="sidebar-text">{props.children}</span></a>
      </Show>
    </li>
  )
}
