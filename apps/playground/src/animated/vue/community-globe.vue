<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CommunityGlobe from '@registry/vue/community-globe.vue'
import { useLog } from '../../components/vue/log'
import { worldAtlas, communityMembers } from '../items'

const log = useLog()

</script>

<template>
  <CommunityGlobe :heading="'Our community'" :subheading="'Members everywhere, and who is up right now.'" :geo="worldAtlas" :members="communityMembers" @select="(e) => log(`Facing ${e.id}`)" />
</template>
