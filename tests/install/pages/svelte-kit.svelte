<script lang="ts">
  import { Button } from '@ui-sdk/svelte/button'
  import { Button as ShadcnButton } from '$lib/components/ui/button'
  import * as Card from '$lib/components/ui/card'
  import StatCard from '$lib/components/uispace/stat-card.svelte'
  import ThemeToggle from '$lib/components/uispace/theme-toggle.svelte'
  import AreaChart from '$lib/components/uispace/area-chart.svelte'
  import PricingSlider from '$lib/components/uispace/pricing-slider.svelte'
  import EmojiPicker from '$lib/components/uispace/emoji-picker.svelte'
  import SwipeDeck from '$lib/components/uispace/swipe-deck.svelte'
  import DataTable from '$lib/components/uispace/data-table.svelte'
  import PhotoGrid from '$lib/components/uispace/photo-grid.svelte'
  import TileMap from '$lib/components/uispace/tile-map.svelte'
  import SaasLanding from '$lib/components/uispace/templates/saas-landing/Page.svelte'
  import { series, data, stops, items, columns, rows, photos, img } from '$lib/data'
</script>

<main style="display: grid; gap: 24px; padding: 24px; max-width: 900px">
  <Card.Root><Card.Header><Card.Title>shadcn-svelte card</Card.Title></Card.Header><Card.Content><ShadcnButton>shadcn-svelte button</ShadcnButton></Card.Content></Card.Root>
  <Button>UI SDK button</Button>
  <StatCard class="install-class" label="Revenue" value={48210} previous={42000} format="currency" points={[1, 3, 2, 5, 4, 6]} />
  <ThemeToggle onchange={(e) => console.log(e)} />
  <AreaChart {series} {data} />
  <PricingSlider title="Pricing" unit="events" {stops} />
  <EmojiPicker />
  <SwipeDeck {items} />
  <DataTable {columns} {rows} />
  <PhotoGrid cover={img('#334')} {photos} />
  <div style="height: 300px"><TileMap /></div>
  <SaasLanding />
</main>
