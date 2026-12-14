// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// One choice. `value` is what `select` reports; `disabled` skips it, `danger` colours it.
import type { JSX } from '@solidjs/web'
import { useContextMenuContext } from './context-menu-context'

export interface ContextMenuItemProps {
  value: string
  disabled?: boolean
  danger?: boolean

  children?: JSX.Element
}

export function ContextMenuItem(props: ContextMenuItemProps) {
  const { controller, state } = useContextMenuContext('Item')

  return (
    <button type="button" role="menuitem" tabindex="-1" data-slot="context-menu-item" data-value={props.value} data-highlighted={state().highlight === props.value ? '' : undefined} data-danger={props.danger ? '' : undefined} disabled={props.disabled} onClick={() => controller.select(props.value)} onPointerEnter={() => controller.hover(props.value)}>{props.children}</button>
  )
}
