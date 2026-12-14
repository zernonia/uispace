// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// A key hint at the end of an item: ⌘C.
import type { JSX } from '@solidjs/web'
import { useContextMenuContext } from './context-menu-context'

export interface ContextMenuShortcutProps {

  children?: JSX.Element
}

export function ContextMenuShortcut(props: ContextMenuShortcutProps) {
  const {  } = useContextMenuContext('Shortcut')

  return (
    <kbd data-slot="context-menu-shortcut">{props.children}</kbd>
  )
}
