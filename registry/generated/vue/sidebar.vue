<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// App navigation: groups, sub-menus that unfold or slide in, a pill that glides to the current page. Collapses to icons or hides and peeks back, resizes by its edge, filters as you type.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSidebar, type SidebarGroup, type SidebarChoice, type SidebarUser, type SidebarVariant, type SidebarChange } from '@uispace/core/sidebar'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/vue/menu'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ groups?: SidebarGroup[]; value?: string; variant?: SidebarVariant; side?: 'left' | 'right'; collapsed?: boolean; collapse?: 'icons' | 'hidden' | 'none'; submenu?: 'unfold' | 'drill'; resizable?: boolean; width?: number; minWidth?: number; maxWidth?: number; shortcut?: string; brand?: string; logo?: string; search?: string; workspaces?: SidebarChoice[]; workspace?: string; user?: SidebarUser; collapseBelow?: number; phone?: 'bar' | 'drawer' }>(), { collapsed: undefined, resizable: undefined })
const emit = defineEmits<{ valueChange: [event: SidebarChange]; collapsedChange: [event: { collapsed: boolean }]; widthChange: [event: { width: number }]; workspaceChange: [event: { value: string }]; action: [event: { value: string; from: 'item' | 'account' }] }>()

const controller = createSidebar({
  groups: props.groups,
  value: props.value,
  variant: props.variant,
  side: props.side,
  collapsed: props.collapsed,
  collapse: props.collapse,
  submenu: props.submenu,
  resizable: props.resizable,
  width: props.width,
  minWidth: props.minWidth,
  maxWidth: props.maxWidth,
  shortcut: props.shortcut,
  brand: props.brand,
  logo: props.logo,
  search: props.search,
  workspaces: props.workspaces,
  workspace: props.workspace,
  user: props.user,
  collapseBelow: props.collapseBelow,
  phone: props.phone,
  onValueChange: (event) => emit('valueChange', event),
  onCollapsedChange: (event) => emit('collapsedChange', event),
  onWidthChange: (event) => emit('widthChange', event),
  onWorkspaceChange: (event) => emit('workspaceChange', event),
  onAction: (event) => emit('action', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.groups, (value) => controller.setGroups(value))
watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.variant, (value) => controller.setVariant(value))
watch(() => props.side, (value) => controller.setSide(value))
watch(() => props.collapsed, (value) => controller.setCollapsed(value))
watch(() => props.collapse, (value) => controller.setCollapse(value))
watch(() => props.submenu, (value) => controller.setSubmenu(value))
watch(() => props.resizable, (value) => controller.setResizable(value))
watch(() => props.width, (value) => controller.setWidth(value))
watch(() => props.minWidth, (value) => controller.setMinWidth(value))
watch(() => props.maxWidth, (value) => controller.setMaxWidth(value))
watch(() => props.shortcut, (value) => controller.setShortcut(value))
watch(() => props.brand, (value) => controller.setBrand(value))
watch(() => props.logo, (value) => controller.setLogo(value))
watch(() => props.search, (value) => controller.setSearch(value))
watch(() => props.workspaces, (value) => controller.setWorkspaces(value))
watch(() => props.workspace, (value) => controller.setWorkspace(value))
watch(() => props.user, (value) => controller.setUser(value))
watch(() => props.collapseBelow, (value) => controller.setCollapseBelow(value))
watch(() => props.phone, (value) => controller.setPhone(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar, or bring it back.','filter':'Show only the items whose name holds these words; pass an empty string for all.','move':'Switch to another workspace: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <aside data-slot="sidebar" data-us="" ref="root" :data-variant="state.variant" :data-side="state.side" :data-submenu="state.submenu" :data-collapsed="state.collapsed ? '' : undefined" :data-hidden="state.hidden" :data-narrow="state.narrow" :data-drawer="state.drawer">
    <div data-slot="sidebar-head">
      <template v-if="state.workspaces.length">
        <Menu @action="($value: any) => controller.move($value)">
          <MenuTrigger data-part="sidebar-switch" :data-tip="state.place">
            <span data-slot="sidebar-face" aria-hidden="true" :data-tint="state.placeTint ? '' : undefined" :style="{ '--sidebar-tint': state.placeTint || 'transparent' }">
              <template v-if="controller.icon(state.placeIcon).path">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="controller.icon(state.placeIcon).path"></path></svg>
              </template>
              <template v-else>
                <template v-if="controller.icon(state.placeIcon).src">
                  <img alt="" :src="controller.icon(state.placeIcon).src" />
                </template>
                <template v-else>
                  {{ controller.icon(state.placeIcon).text }}
                </template>
              </template>
            </span>
            <span data-slot="sidebar-who">
              <b>{{ state.place }}</b>
              <small v-if="state.placeDetail">{{ state.placeDetail }}</small>
            </span>
            <span data-slot="sidebar-updown" aria-hidden="true"></span>
          </MenuTrigger>
          <MenuContent data-part="sidebar-menu" aria-label="Workspaces" data-us="" side="bottom" align="start">
            <MenuItem v-for="w in state.workspaces" :key="w.id" data-part="sidebar-choice" :data-current="w.id === state.workspace ? '' : undefined" :aria-current="w.id === state.workspace ? 'true' : undefined" :value="w.id">
              <span data-slot="sidebar-face" aria-hidden="true" :data-tint="(w.tint ?? '') ? '' : undefined" :style="{ '--sidebar-tint': (w.tint ?? '') || 'transparent' }">
                <template v-if="controller.icon(w.icon ?? w.label.slice(0, 1)).path">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path :d="controller.icon(w.icon ?? w.label.slice(0, 1)).path"></path>
                  </svg>
                </template>
                <template v-else>
                  <template v-if="controller.icon(w.icon ?? w.label.slice(0, 1)).src">
                    <img alt="" :src="controller.icon(w.icon ?? w.label.slice(0, 1)).src" />
                  </template>
                  <template v-else>
                    {{ controller.icon(w.icon ?? w.label.slice(0, 1)).text }}
                  </template>
                </template>
              </span>
              <span data-slot="sidebar-who">
                <b>{{ w.label }}</b>
                <small v-if="(w.detail ?? '')">{{ (w.detail ?? '') }}</small>
              </span>
            </MenuItem>
          </MenuContent>
        </Menu>
      </template>
      <template v-else>
        <span v-if="state.brand" data-slot="sidebar-brand">
          <span data-slot="sidebar-face" aria-hidden="true">
            <template v-if="controller.icon((state.logo || state.brand.slice(0, 1))).path">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path :d="controller.icon((state.logo || state.brand.slice(0, 1))).path"></path>
              </svg>
            </template>
            <template v-else>
              <template v-if="controller.icon((state.logo || state.brand.slice(0, 1))).src">
                <img alt="" :src="controller.icon((state.logo || state.brand.slice(0, 1))).src" />
              </template>
              <template v-else>
                {{ controller.icon((state.logo || state.brand.slice(0, 1))).text }}
              </template>
            </template>
          </span>
          <b>{{ state.brand }}</b>
        </span>
      </template>
      <button v-if="state.canToggle" type="button" data-slot="sidebar-toggle" :aria-label="state.toggleLabel" :data-tip="state.toggleLabel" :aria-expanded="state.expanded ? 'true' : 'false'" @click="controller.toggle()"></button>
    </div>
    <label v-if="state.search" data-slot="sidebar-search" :data-tip="state.search">
      <input type="text" autocomplete="off" :placeholder="state.search" :aria-label="state.search" />
    </label>
    <nav data-slot="sidebar-nav" aria-label="Main">
      <span data-slot="sidebar-pill" aria-hidden="true"></span>
      <div v-for="group in state.groups" :key="group.id" data-slot="sidebar-group" :data-closed="group.closed ? '' : undefined">
        <template v-if="group.collapsible">
          <button type="button" data-slot="sidebar-label" :aria-expanded="group.closed ? 'false' : 'true'" @click="controller.fold(group.id, group.closed)">
            {{ group.label }}
            <span data-slot="sidebar-caret" aria-hidden="true"></span>
          </button>
        </template>
        <template v-else>
          <p v-if="group.label" data-slot="sidebar-label">{{ group.label }}</p>
        </template>
        <div data-slot="sidebar-list" :inert="group.closed">
          <ul>
            <li v-for="row in group.rows" :key="row.id" data-slot="sidebar-item" :data-value="row.id" :data-open="row.open ? '' : undefined">
              <template v-if="row.href">
                <a data-slot="sidebar-link" :href="row.href" :aria-current="row.active && !row.hasChildren ? 'page' : undefined" :aria-expanded="row.hasChildren ? (row.open ? 'true' : 'false') : undefined" :data-active="row.active ? '' : undefined" @click="controller.select(row.id)">
                  <span data-slot="sidebar-icon" aria-hidden="true" :data-tint="row.tint ? '' : undefined" :style="{ '--sidebar-tint': row.tint || 'transparent' }">
                    <template v-if="controller.icon(row.icon).path">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="controller.icon(row.icon).path"></path></svg>
                    </template>
                    <template v-else>
                      <template v-if="controller.icon(row.icon).src">
                        <img alt="" :src="controller.icon(row.icon).src" />
                      </template>
                      <template v-else>
                        {{ controller.icon(row.icon).text }}
                      </template>
                    </template>
                    <i v-if="row.status" data-slot="sidebar-status" :data-status="row.status"></i>
                  </span>
                  <span data-slot="sidebar-text">{{ row.label }}</span>
                  <span v-if="row.hint" data-slot="sidebar-hint">{{ row.hint }}</span>
                  <span v-if="row.badge" data-slot="sidebar-badge">{{ row.badge }}</span>
                  <span v-if="row.hasChildren" data-slot="sidebar-caret" aria-hidden="true"></span>
                </a>
              </template>
              <template v-else>
                <button type="button" data-slot="sidebar-link" :aria-current="row.active && !row.hasChildren ? 'page' : undefined" :aria-expanded="row.hasChildren ? (row.open ? 'true' : 'false') : undefined" :data-active="row.active ? '' : undefined" @click="controller.select(row.id)">
                  <span data-slot="sidebar-icon" aria-hidden="true" :data-tint="row.tint ? '' : undefined" :style="{ '--sidebar-tint': row.tint || 'transparent' }">
                    <template v-if="controller.icon(row.icon).path">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="controller.icon(row.icon).path"></path></svg>
                    </template>
                    <template v-else>
                      <template v-if="controller.icon(row.icon).src">
                        <img alt="" :src="controller.icon(row.icon).src" />
                      </template>
                      <template v-else>
                        {{ controller.icon(row.icon).text }}
                      </template>
                    </template>
                    <i v-if="row.status" data-slot="sidebar-status" :data-status="row.status"></i>
                  </span>
                  <span data-slot="sidebar-text">{{ row.label }}</span>
                  <span v-if="row.hint" data-slot="sidebar-hint">{{ row.hint }}</span>
                  <span v-if="row.badge" data-slot="sidebar-badge">{{ row.badge }}</span>
                  <span v-if="row.hasChildren" data-slot="sidebar-caret" aria-hidden="true"></span>
                </button>
              </template>
              <button v-if="row.action" type="button" data-slot="sidebar-action" :aria-label="row.action + ': ' + row.label" @click="controller.act(row.id)"></button>
              <div v-if="row.hasChildren" data-slot="sidebar-sub" :inert="!(row.open)">
                <button type="button" data-slot="sidebar-back" @click="controller.expand(row.id)">{{ row.label }}</button>
                <ul>
                  <li v-for="child in row.children" :key="child.id">
                    <template v-if="child.href">
                      <a data-slot="sidebar-sublink" :href="child.href" :aria-current="child.active ? 'page' : undefined" @click="controller.select(child.id)">
                        <span data-slot="sidebar-text">{{ child.label }}</span>
                        <span v-if="child.badge" data-slot="sidebar-badge">{{ child.badge }}</span>
                      </a>
                    </template>
                    <template v-else>
                      <button type="button" data-slot="sidebar-sublink" :aria-current="child.active ? 'page' : undefined" @click="controller.select(child.id)">
                        <span data-slot="sidebar-text">{{ child.label }}</span>
                        <span v-if="child.badge" data-slot="sidebar-badge">{{ child.badge }}</span>
                      </button>
                    </template>
                  </li>
                </ul>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <p data-slot="sidebar-empty" role="status">Nothing found</p>
    </nav>
    <div v-if="state.userName" data-slot="sidebar-foot">
      <Menu @action="($value: any) => controller.act($value, 'account')">
        <MenuTrigger data-part="sidebar-switch" :data-tip="state.userName">
          <span data-slot="sidebar-face" data-round="" aria-hidden="true">
            <template v-if="state.userImage">
              <img alt="" :src="state.userImage" />
            </template>
            <template v-else>
              {{ state.userName.slice(0, 1) }}
            </template>
          </span>
          <span data-slot="sidebar-who">
            <b>{{ state.userName }}</b>
            <small v-if="state.userDetail">{{ state.userDetail }}</small>
          </span>
          <span data-slot="sidebar-updown" aria-hidden="true"></span>
        </MenuTrigger>
        <MenuContent data-part="sidebar-menu" aria-label="Account" data-us="" side="top" align="start">
          <MenuItem v-for="m in state.userMenu" :key="m.id" data-part="sidebar-choice" :value="m.id">
            <span v-if="m.icon" data-slot="sidebar-face" aria-hidden="true" :data-tint="(m.tint ?? '') ? '' : undefined" :style="{ '--sidebar-tint': (m.tint ?? '') || 'transparent' }">
              <template v-if="controller.icon((m.icon ?? '')).path">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="controller.icon((m.icon ?? '')).path"></path></svg>
              </template>
              <template v-else>
                <template v-if="controller.icon((m.icon ?? '')).src">
                  <img alt="" :src="controller.icon((m.icon ?? '')).src" />
                </template>
                <template v-else>
                  {{ controller.icon((m.icon ?? '')).text }}
                </template>
              </template>
            </span>
            <span data-slot="sidebar-who">
              <b>{{ m.label }}</b>
              <small v-if="(m.detail ?? '')">{{ (m.detail ?? '') }}</small>
            </span>
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
    <div v-if="state.resizable" data-slot="sidebar-rail" role="separator" tabindex="0" aria-orientation="vertical" aria-label="Sidebar width" :aria-valuenow="state.width" :aria-valuemin="state.minWidth" :aria-valuemax="state.maxWidth"></div>
    <span data-slot="sidebar-tip" aria-hidden="true"></span>
  </aside>
</template>
