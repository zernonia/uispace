<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Who is signed in: the root’s `user`, with a menu.
import { useSidebarContext } from './sidebar-context'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/vue/menu'

const { controller, state } = useSidebarContext('Account')
</script>

<template>
  <div data-slot="sidebar-picker">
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
</template>
