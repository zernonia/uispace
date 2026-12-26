<script setup lang="ts">
// Generated from registry/navbar-mega/navbar-mega.spec.mjs: edit the spec, then run `pnpm generate`.
// A navigation bar whose menus share one panel: moving between them slides the content and resizes the panel; on narrow screens it folds into a menu button.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createNavbarMega, type MegaMenu } from '@uispace/core/blocks/navbar-mega'

import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport } from '@ui-sdk/vue/navigation-menu'

const props = defineProps<{ brand: string; menus: MegaMenu[]; links?: string[]; cta?: string }>()
const emit = defineEmits<{ navigate: [event: { id: string }] }>()

const controller = createNavbarMega({
  brand: props.brand,
  menus: props.menus,
  links: props.links,
  cta: props.cta,
  onNavigate: (event) => emit('navigate', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.brand, (value) => controller.setBrand(value))
watch(() => props.menus, (value) => controller.setMenus(value))
watch(() => props.links, (value) => controller.setLinks(value))
watch(() => props.cta, (value) => controller.setCta(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'navbar-mega', controller: controller, agent: {'actions':{'show':'Open a menu’s panel: pass the menu id.','toggle':'Open a menu’s panel, or close it: pass the menu id.','menu':'Open or close the whole menu (narrow screens).','navigate':'Follow a link: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="navbar-mega" data-block="" data-us="" ref="root" :data-open="state.open ? '' : undefined" :data-mobile="state.mobile ? '' : undefined">
    <NavigationMenu data-part="navbar-mega-bar" aria-label="Main" :value="state.openId" @value-change="($value: any) => controller.setOpen($value)">
      <button type="button" data-slot="navbar-mega-brand" @click="controller.navigate('home')"><i aria-hidden="true">{{ state.mark }}</i>{{ state.brand }}</button>
      <NavigationMenuList data-part="navbar-mega-menus">
        <NavigationMenuItem v-for="m in state.menus" :key="m.id" :value="m.id">
          <NavigationMenuTrigger data-part="navbar-mega-trigger">{{ m.label }}</NavigationMenuTrigger>
          <NavigationMenuContent data-part="navbar-mega-content">
            <NavigationMenuLink v-for="x in m.items" :key="x.id" data-part="navbar-mega-item" :href="'#' + x.id" :data-id="x.id" :style="{ '--hue': x.hue, '--j': x.j }">
              <i aria-hidden="true"></i>
              <span><b>{{ x.title }}</b><small>{{ x.text }}</small></span>
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem v-for="l in state.links" :key="l.id" :value="'link-' + l.id">
          <NavigationMenuLink data-part="navbar-mega-link" :href="'#' + l.id" :data-id="l.t">{{ l.t }}</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
      <div data-slot="navbar-mega-end">
        <button type="button" data-slot="button" data-variant="ghost" data-size="sm" @click="controller.navigate('sign-in')">Sign in</button>
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" @click="controller.navigate('start')">{{ state.cta }}</button>
        <button type="button" data-slot="navbar-mega-burger" aria-label="Menu" :aria-expanded="state.mobile ? 'true' : 'false'" @click="controller.menu()"><i></i><i></i></button>
      </div>
      <NavigationMenuViewport data-part="navbar-mega-panel" :side-offset="12"></NavigationMenuViewport>
    </NavigationMenu>
    <div v-if="state.mobile" data-slot="navbar-mega-sheet">
      <div v-for="m in state.menus" :key="m.id">
        <h3>{{ m.label }}</h3>
        <button v-for="x in m.items" :key="x.id" type="button" @click="controller.navigate(x.id)">{{ x.title }}</button>
      </div>
      <div>
        <button v-for="l in state.links" :key="l.id" type="button" @click="controller.navigate(l.t)">{{ l.t }}</button>
      </div>
    </div>
    <div data-slot="navbar-mega-page" aria-hidden="true"><i></i><i></i><i></i></div>
  </section>
</template>
