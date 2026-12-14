// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// A line between groups of items.
import type { JSX } from '@solidjs/web'
import { useContextMenuContext } from './context-menu-context'

export interface ContextMenuSeparatorProps {
}

export function ContextMenuSeparator() {
  const {  } = useContextMenuContext('Separator')

  return (
    <div role="separator" data-slot="context-menu-separator"></div>
  )
}
