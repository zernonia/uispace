<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import BannerAnnouncement from '@registry/vue/banner-announcement.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <BannerAnnouncement :tag="'New'" :text="'Twenty new blocks just landed, from pricing sliders to cookie notices.'" :link="'See what’s new'" @action="(e) => log('Opened the announcement')" @dismiss="(e) => log('Dismissed')" />
</template>
