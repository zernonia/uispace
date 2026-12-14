// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page inside a Sub. Its children are the label.
import type { JSX } from '@solidjs/web'
import { useSidebarContext } from './sidebar-context'

export interface SidebarSubItemProps {
  value: string

  children?: JSX.Element
}

export function SidebarSubItem(props: SidebarSubItemProps) {
  const { controller, state } = useSidebarContext('SubItem')

  return (
    <li>
      <button type="button" data-slot="sidebar-sublink" aria-current={state().value === props.value ? 'page' : undefined} onClick={() => controller.select(props.value)}>{props.children}</button>
    </li>
  )
}
