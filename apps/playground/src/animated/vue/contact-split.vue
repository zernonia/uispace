<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ContactSplit from '@registry/vue/contact-split.vue'
import { useLog } from '../../components/vue/log'
import { contactWays } from '../items'

const log = useLog()

</script>

<template>
  <ContactSplit :heading="'Talk to a human'" :subheading="'Questions about licences, a bug in a block, or a talk invitation: we read everything.'" :ways="contactWays" :city="'Kuala Lumpur'" @send="(e) => log(`Sent (${e.topic}) from ${e.email}`)" />
</template>
