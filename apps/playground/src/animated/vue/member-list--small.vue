<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import MemberList from '@registry/vue/member-list.vue'
import { useLog } from '../../components/vue/log'
import { members } from '../items'

const log = useLog()

</script>

<template>
  <MemberList :members="members.slice(0, 2)" @role-change="(e) => log(`${e.id} is now ${e.role}`)" @remove="(e) => log(`Removed ${e.id}`)" />
</template>
