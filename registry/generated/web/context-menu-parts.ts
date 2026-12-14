// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// ContextMenu as parts: one import for the root and every part.
import { ContextMenuRootElement, defineContextMenuRoot } from './context-menu-root'
import { ContextMenuTargetElement, defineContextMenuTarget } from './context-menu-target'
import { ContextMenuContentElement, defineContextMenuContent } from './context-menu-content'
import { ContextMenuItemElement, defineContextMenuItem } from './context-menu-item'
import { ContextMenuSeparatorElement, defineContextMenuSeparator } from './context-menu-separator'
import { ContextMenuShortcutElement, defineContextMenuShortcut } from './context-menu-shortcut'

export { ContextMenuRootElement, defineContextMenuRoot, ContextMenuTargetElement, defineContextMenuTarget, ContextMenuContentElement, defineContextMenuContent, ContextMenuItemElement, defineContextMenuItem, ContextMenuSeparatorElement, defineContextMenuSeparator, ContextMenuShortcutElement, defineContextMenuShortcut }
/** Registers <us-context-menu-root> and its parts, the root first. */
export function defineContextMenuParts() {
  defineContextMenuRoot()
  defineContextMenuTarget()
  defineContextMenuContent()
  defineContextMenuItem()
  defineContextMenuSeparator()
  defineContextMenuShortcut()
}
