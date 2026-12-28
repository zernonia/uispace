// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The top row: your brand or the Switcher, and usually the Trigger.
import type { JSX } from '@solidjs/web'
import { useSidebarContext } from './sidebar-context'

export interface SidebarHeaderProps {

  children?: JSX.Element
}

export function SidebarHeader(props: SidebarHeaderProps) {
  const {  } = useSidebarContext('Header')

  return (
    <div data-slot="sidebar-head">{props.children}</div>
  )
}
