<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Sidebar from '@registry/vue/sidebar.vue'
import { useLog } from '../../components/vue/log'
import { appGroups, appSpaces, appUser } from '../items'

const log = useLog()
const page = ref('Inbox')
</script>

<template>
  <div class="demo-scene scene-app" data-slot="sidebar-layout">
    <Sidebar :groups="appGroups" :value="page" :workspaces="appSpaces" :user="appUser" :search="'Search'" :resizable="true" :collapse-below="480" :phone="'drawer'" :width="230" :min-width="180" :max-width="340" @value-change="(e) => { page = e.value; log(`Opened ${e.value}`) }" @workspace-change="(e) => log(`Moved to ${e.value}`)" @action="(e) => log(`Chose ${e.value}`)" @width-change="(e) => log(`Now ${e.width}px wide`)" />
    <div data-slot="sidebar-main" class="app-main"><header class="app-top"><button data-slot="sidebar-open" type="button"></button><b>{{ page }}</b><span class="app-who"><img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><img src="https://images.unsplash.com/photo-1627161683077-e34782c24d81?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /></span></header>
    <div class="app-text"><img src="https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=720&amp;h=260&amp;q=75" alt="" width="720" height="260" /><p>The road ends at the water, and the ferry leaves on the hour until six. Bring a coat even in July: the wind comes straight down the fjord.</p><p>Of the three walks, take the middle one first. It is the shortest, and the only one with a café at the top.</p></div></div>
  </div>
</template>
