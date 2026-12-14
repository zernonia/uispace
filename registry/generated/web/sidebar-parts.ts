// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Sidebar as parts: one import for the root and every part.
import { SidebarRootElement, defineSidebarRoot } from './sidebar-root'
import { SidebarHeaderElement, defineSidebarHeader } from './sidebar-header'
import { SidebarTriggerElement, defineSidebarTrigger } from './sidebar-trigger'
import { SidebarNavElement, defineSidebarNav } from './sidebar-nav'
import { SidebarGroupElement, defineSidebarGroup } from './sidebar-group'
import { SidebarItemElement, defineSidebarItem } from './sidebar-item'
import { SidebarSubElement, defineSidebarSub } from './sidebar-sub'
import { SidebarSubItemElement, defineSidebarSubItem } from './sidebar-sub-item'

export { SidebarRootElement, defineSidebarRoot, SidebarHeaderElement, defineSidebarHeader, SidebarTriggerElement, defineSidebarTrigger, SidebarNavElement, defineSidebarNav, SidebarGroupElement, defineSidebarGroup, SidebarItemElement, defineSidebarItem, SidebarSubElement, defineSidebarSub, SidebarSubItemElement, defineSidebarSubItem }
/** Registers <us-sidebar-root> and its parts, the root first. */
export function defineSidebarParts() {
  defineSidebarRoot()
  defineSidebarHeader()
  defineSidebarTrigger()
  defineSidebarNav()
  defineSidebarGroup()
  defineSidebarItem()
  defineSidebarSub()
  defineSidebarSubItem()
}
