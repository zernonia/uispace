<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Sidebar from '@registry/vue/sidebar.vue'
import { useLog } from '../../components/vue/log'
import { appGroups, appSpaces, appUser, deepGroups } from '../items'

const log = useLog()
const page = ref('Plan and billing')
</script>

<template>
  <div class="demo-scene scene-app" data-slot="sidebar-layout">
    <Sidebar :groups="deepGroups" :value="page" :collapse-below="480" :submenu="'drill'" :brand="'Settings'" :collapse="'none'" @value-change="(e) => { page = e.value; log(`Opened ${e.value}`) }" @workspace-change="(e) => log(`Moved to ${e.value}`)" @action="(e) => log(`Chose ${e.value}`)" />
    <div data-slot="sidebar-main" class="app-main"><header class="app-top"><b>{{ page }}</b></header>
    <div class="app-rows">
    <p><b>Show my name</b><span>To everyone in the workspace</span><i data-on=""></i></p>
    <p><b>Weekly summary</b><span>Every Monday, at nine</span><i data-on=""></i></p>
    <p><b>Quiet hours</b><span>From 22:00 to 07:00</span><i></i></p>
    </div></div>
  </div>
</template>
