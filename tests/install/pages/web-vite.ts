import './style.css'
import '@ui-sdk/web/button'
import { defineStatCard } from './components/uispace/stat-card'
import { defineThemeToggle } from './components/uispace/theme-toggle'
import { defineAreaChart } from './components/uispace/area-chart'
import { definePricingSlider } from './components/uispace/pricing-slider'
import { defineEmojiPicker } from './components/uispace/emoji-picker'
import { defineSwipeDeck } from './components/uispace/swipe-deck'
import { defineDataTable } from './components/uispace/data-table'
import { definePhotoGrid } from './components/uispace/photo-grid'
import { defineTileMap } from './components/uispace/tile-map'
import { mountSaasLandingPage } from './components/uispace/templates/saas-landing/page'
import { series, data, stops, items, columns, rows, photos, img } from './data'

for (const d of [defineStatCard, defineThemeToggle, defineAreaChart, definePricingSlider, defineEmojiPicker, defineSwipeDeck, defineDataTable, definePhotoGrid, defineTileMap]) d()
const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = ''
app.style.cssText = 'display: grid; gap: 24px; padding: 24px; max-width: 900px'
const add = (tag: string, props: Record<string, unknown> = {}, style = '') => {
  const el = document.createElement(tag) as HTMLElement & Record<string, unknown>
  Object.assign(el, props)
  if (style) el.style.cssText = style
  app.append(el)
  return el
}
add('ui-button').textContent = 'UI SDK button'
add('us-stat-card', { className: 'install-class', label: 'Revenue', value: 48210, previous: 42000, format: 'currency', points: [1, 3, 2, 5, 4, 6] })
add('us-theme-toggle')
add('us-area-chart', { series, data })
add('us-pricing-slider', { title: 'Pricing', unit: 'events', stops })
add('us-emoji-picker')
add('us-swipe-deck', { items })
add('us-data-table', { columns, rows })
add('us-photo-grid', { cover: img('#334'), photos })
add('us-tile-map', {}, 'display: block; height: 300px')
const page = document.createElement('div')
app.append(page)
mountSaasLandingPage(page)
