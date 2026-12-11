<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import InvoiceCard from '@registry/vue/invoice-card.vue'
import { useLog } from '../../components/vue/log'
import { invoiceLines } from '../items'

const log = useLog()

</script>

<template>
  <InvoiceCard :heading="'Invoice'" :subheading="''" :number="'INV-1042'" :client="'Northwind Ltd'" :due="'Jan 15'" :lines="invoiceLines" @paid="(e) => log(`Paid ${e.number}`)" />
</template>
