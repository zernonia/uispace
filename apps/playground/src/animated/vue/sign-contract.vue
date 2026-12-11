<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SignContract from '@registry/vue/sign-contract.vue'
import { useLog } from '../../components/vue/log'
import { contractTerms } from '../items'

const log = useLog()

</script>

<template>
  <SignContract :heading="'One signature away'" :subheading="''" :title="'Contractor agreement — Northwind'" :terms="contractTerms" @sign="(e) => log(`Signed by ${e.name}`)" />
</template>
