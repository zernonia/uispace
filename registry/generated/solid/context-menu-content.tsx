// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The menu, drawn at the pointer while open. Holds items and separators; arrows move between them.
import { Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useContextMenuContext } from './context-menu-context'

export interface ContextMenuContentProps {

  children?: JSX.Element
}

export function ContextMenuContent(props: ContextMenuContentProps) {
  const { state } = useContextMenuContext('Content')

  return (
    <Show when={state().open}>
      <div role="menu" tabindex="-1" data-slot="context-menu-content" style={{ '--menu-x': state().x + 'px', '--menu-y': state().y + 'px' }}>{props.children}</div>
    </Show>
  )
}
