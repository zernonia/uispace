<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page: `value` names it, `href` makes it a link, `icon` shows when collapsed (or fill `mark` with an icon component), `badge` and `hint` sit at the end. Its children are the label.
import { useSidebarContext } from './sidebar-context'

const props = defineProps<{ value: string; icon?: string; badge?: string; hint?: string; href?: string; tint?: string; status?: string; action?: string }>()
defineSlots<{ default?(props: {  }): unknown; mark?(props: {  }): unknown }>()

const { controller, state } = useSidebarContext('Item')
</script>

<template>
  <li data-slot="sidebar-item" :data-value="props.value">
    <template v-if="props.href">
      <a data-slot="sidebar-link" :href="props.href" :aria-current="state.value === props.value ? 'page' : undefined" :data-active="state.value === props.value ? '' : undefined" @click="controller.select(props.value)">
        <span data-slot="sidebar-icon" aria-hidden="true" :data-tint="(props.tint ?? '') ? '' : undefined" :style="{ '--sidebar-tint': (props.tint ?? '') || 'transparent' }">
          <slot name="mark">
            <template v-if="controller.icon((props.icon ?? '')).path">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="controller.icon((props.icon ?? '')).path"></path></svg>
            </template>
            <template v-else>
              <template v-if="controller.icon((props.icon ?? '')).src">
                <img alt="" :src="controller.icon((props.icon ?? '')).src" />
              </template>
              <template v-else>
                {{ controller.icon((props.icon ?? '')).text }}
              </template>
            </template>
          </slot>
          <i v-if="(props.status ?? '')" data-slot="sidebar-status" :data-status="(props.status ?? '')"></i>
        </span>
        <span data-slot="sidebar-text">
          <slot>

          </slot>
        </span>
        <span v-if="(props.hint ?? '')" data-slot="sidebar-hint">{{ (props.hint ?? '') }}</span>
        <span v-if="(props.badge ?? '')" data-slot="sidebar-badge">{{ (props.badge ?? '') }}</span>
      </a>
    </template>
    <template v-else>
      <button type="button" data-slot="sidebar-link" :aria-current="state.value === props.value ? 'page' : undefined" :data-active="state.value === props.value ? '' : undefined" @click="controller.select(props.value)">
        <span data-slot="sidebar-icon" aria-hidden="true" :data-tint="(props.tint ?? '') ? '' : undefined" :style="{ '--sidebar-tint': (props.tint ?? '') || 'transparent' }">
          <slot name="mark">
            <template v-if="controller.icon((props.icon ?? '')).path">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="controller.icon((props.icon ?? '')).path"></path></svg>
            </template>
            <template v-else>
              <template v-if="controller.icon((props.icon ?? '')).src">
                <img alt="" :src="controller.icon((props.icon ?? '')).src" />
              </template>
              <template v-else>
                {{ controller.icon((props.icon ?? '')).text }}
              </template>
            </template>
          </slot>
          <i v-if="(props.status ?? '')" data-slot="sidebar-status" :data-status="(props.status ?? '')"></i>
        </span>
        <span data-slot="sidebar-text">
          <slot>

          </slot>
        </span>
        <span v-if="(props.hint ?? '')" data-slot="sidebar-hint">{{ (props.hint ?? '') }}</span>
        <span v-if="(props.badge ?? '')" data-slot="sidebar-badge">{{ (props.badge ?? '') }}</span>
      </button>
    </template>
    <button v-if="props.action" type="button" data-slot="sidebar-action" :aria-label="props.action" @click="controller.act(props.value)"></button>
  </li>
</template>
