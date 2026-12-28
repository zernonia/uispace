// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Shown when the search finds nothing. Goes in the Nav.
import type { JSX } from '@solidjs/web'
import { useSidebarContext } from './sidebar-context'

export interface SidebarEmptyProps {

  children?: JSX.Element
}

export function SidebarEmpty(props: SidebarEmptyProps) {
  const {  } = useSidebarContext('Empty')

  return (
    <p data-slot="sidebar-empty" role="status">
      {props.children ?? (
        'Nothing found'
      )}
    </p>
  )
}
