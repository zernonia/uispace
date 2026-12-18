import { StatCard } from '@/components/uispace/stat-card'
import { ThemeToggle } from '@/components/uispace/theme-toggle'
import { AreaChart } from '@/components/uispace/area-chart'
import { PricingSlider } from '@/components/uispace/pricing-slider'
import { EmojiPicker } from '@/components/uispace/emoji-picker'
import { SwipeDeck } from '@/components/uispace/swipe-deck'
import { DataTable } from '@/components/uispace/data-table'
import { PhotoGrid } from '@/components/uispace/photo-grid'
import { TileMap } from '@/components/uispace/tile-map'
import { SaasLandingPage } from '@/components/uispace/templates/saas-landing/Page'
import { Button } from '@ui-sdk/react/button'
import { series, data, stops, items, columns, rows, photos, img } from '@/lib/data'

// A server component page: every uispace file it renders is a client component ('use client').
export default function Page() {
  return (
    <main style={{ display: 'grid', gap: 24, padding: 24, maxWidth: 900 }}>
      <Button>UI SDK button</Button>
      <StatCard className="install-class" label="Revenue" value={48210} previous={42000} format="currency" points={[1, 3, 2, 5, 4, 6]} />
      <ThemeToggle />
      <AreaChart series={series} data={data} />
      <PricingSlider title="Pricing" unit="events" stops={stops} />
      <EmojiPicker />
      <SwipeDeck items={items} />
      <DataTable columns={columns} rows={rows} />
      <PhotoGrid cover={img('#334')} photos={photos} />
      <div style={{ height: 300 }}><TileMap /></div>
      <SaasLandingPage />
    </main>
  )
}
