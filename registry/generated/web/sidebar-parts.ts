// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Sidebar as parts: one import for the root and every part.
import { SidebarRootElement, defineSidebarRoot } from './sidebar-root'
import { SidebarHeaderElement, defineSidebarHeader } from './sidebar-header'
import { SidebarTriggerElement, defineSidebarTrigger } from './sidebar-trigger'
import { SidebarSwitcherElement, defineSidebarSwitcher } from './sidebar-switcher'
import { SidebarSearchElement, defineSidebarSearch } from './sidebar-search'
import { SidebarNavElement, defineSidebarNav } from './sidebar-nav'
import { SidebarGroupElement, defineSidebarGroup } from './sidebar-group'
import { SidebarItemElement, defineSidebarItem } from './sidebar-item'
import { SidebarSubElement, defineSidebarSub } from './sidebar-sub'
import { SidebarSubItemElement, defineSidebarSubItem } from './sidebar-sub-item'
import { SidebarEmptyElement, defineSidebarEmpty } from './sidebar-empty'
import { SidebarFooterElement, defineSidebarFooter } from './sidebar-footer'
import { SidebarAccountElement, defineSidebarAccount } from './sidebar-account'
import { SidebarRailElement, defineSidebarRail } from './sidebar-rail'

export { SidebarRootElement, defineSidebarRoot, SidebarHeaderElement, defineSidebarHeader, SidebarTriggerElement, defineSidebarTrigger, SidebarSwitcherElement, defineSidebarSwitcher, SidebarSearchElement, defineSidebarSearch, SidebarNavElement, defineSidebarNav, SidebarGroupElement, defineSidebarGroup, SidebarItemElement, defineSidebarItem, SidebarSubElement, defineSidebarSub, SidebarSubItemElement, defineSidebarSubItem, SidebarEmptyElement, defineSidebarEmpty, SidebarFooterElement, defineSidebarFooter, SidebarAccountElement, defineSidebarAccount, SidebarRailElement, defineSidebarRail }
/** Registers <us-sidebar-root> and its parts, the root first. */
export function defineSidebarParts() {
  defineSidebarRoot()
  defineSidebarHeader()
  defineSidebarTrigger()
  defineSidebarSwitcher()
  defineSidebarSearch()
  defineSidebarNav()
  defineSidebarGroup()
  defineSidebarItem()
  defineSidebarSub()
  defineSidebarSubItem()
  defineSidebarEmpty()
  defineSidebarFooter()
  defineSidebarAccount()
  defineSidebarRail()
}
