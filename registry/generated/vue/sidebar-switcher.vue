<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The workspace picker: the current one of the root’s `workspaces`, and a menu of them all.
import { useSidebarContext } from './sidebar-context'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/vue/menu'

const { controller, state } = useSidebarContext('Switcher')
</script>

<template>
  <div data-slot="sidebar-picker">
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
  </div>
</template>
