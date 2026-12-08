<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ContactForm from '@registry/vue/contact-form.vue'
import { useLog } from '../../components/vue/log'
import { contactDetails } from '../items'

const log = useLog()

</script>

<template>
  <ContactForm :title="'Talk to us'" :subtitle="'Questions about Pro, licences or a custom component? We’re happy to help.'" :details="contactDetails" @send="(e) => log(`Sent by ${e.name}`)" />
</template>
