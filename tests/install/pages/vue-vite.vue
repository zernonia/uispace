<script setup lang="ts">
import { Button } from '@ui-sdk/vue/button'
import StatCard from './components/uispace/stat-card.vue'
import ThemeToggle from './components/uispace/theme-toggle.vue'
import AreaChart from './components/uispace/area-chart.vue'
import PricingSlider from './components/uispace/pricing-slider.vue'
import EmojiPicker from './components/uispace/emoji-picker.vue'
import SwipeDeck from './components/uispace/swipe-deck.vue'
import DataTable from './components/uispace/data-table.vue'
import PhotoGrid from './components/uispace/photo-grid.vue'
import TileMap from './components/uispace/tile-map.vue'
import SaasLanding from './components/uispace/templates/saas-landing/Page.vue'
import { series, data, stops, items, columns, rows, photos, img } from './data'
</script>

<template>
  <main style="display: grid; gap: 24px; padding: 24px; max-width: 900px">
    <Button>UI SDK button</Button>
    <StatCard class="install-class" label="Revenue" :value="48210" :previous="42000" format="currency" :points="[1, 3, 2, 5, 4, 6]" />
    <ThemeToggle @change="(e) => console.log(e)" />
    <AreaChart :series="series" :data="data" />
    <PricingSlider title="Pricing" unit="events" :stops="stops" />
    <EmojiPicker @pick="(e) => console.log(e)" />
    <SwipeDeck :items="items" />
    <DataTable :columns="columns" :rows="rows" />
    <PhotoGrid :cover="img('#334')" :photos="photos" />
    <div style="height: 300px"><TileMap /></div>
    <SaasLanding />
  </main>
</template>
