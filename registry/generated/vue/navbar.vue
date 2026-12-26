<script setup lang="ts">
// Generated from registry/navbar/navbar.spec.mjs: edit the spec, then run `pnpm generate`.
// Brand, links and a call to action; a soft pill follows the pointer across the links, and on narrow screens a menu button opens them.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createNavbar, type NavLink } from '@uispace/core/blocks/navbar'

import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@ui-sdk/vue/navigation-menu'

const props = defineProps<{ brand: string; links: NavLink[]; cta?: string; value?: string }>()
const emit = defineEmits<{ navigate: [event: { id: string }] }>()

const controller = createNavbar({
  brand: props.brand,
  links: props.links,
  cta: props.cta,
  value: props.value,
  onNavigate: (event) => emit('navigate', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.brand, (value) => controller.setBrand(value))
watch(() => props.links, (value) => controller.setLinks(value))
watch(() => props.cta, (value) => controller.setCta(value))
watch(() => props.value, (value) => controller.setValue(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'navbar', controller: controller, agent: {'actions':{'go':'Follow a link: pass its id.','toggleMenu':'Open or close the menu (narrow screens).'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <header data-slot="navbar" data-block="" data-us="" ref="root" :data-open="state.open ? '' : undefined">
    <div data-slot="navbar-bar">
      <span data-slot="navbar-brand"><i aria-hidden="true"></i>{{ state.brand }}</span>
      <NavigationMenu data-part="navbar-nav" aria-label="Main">
        <NavigationMenuList data-part="navbar-links">
          <li data-slot="navbar-hover" aria-hidden="true"></li>
          <NavigationMenuItem v-for="l in state.links" :key="l.id" :value="l.id">
            <NavigationMenuLink data-part="navbar-link" :href="'#' + l.id" :data-id="l.id" :current="l.active">{{ l.label }}</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <div data-slot="navbar-end">
        <button type="button" data-slot="button" data-variant="solid" data-size="sm">{{ state.cta }}</button>
        <button type="button" data-slot="navbar-burger" aria-label="Menu" :aria-expanded="state.open ? 'true' : 'false'" @click="controller.toggleMenu()"><i></i><i></i></button>
      </div>
    </div>
  </header>
</template>
