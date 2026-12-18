import { Component } from '@angular/core'
import { Button } from '@ui-sdk/angular/button'
import { StatCard } from './components/uispace/stat-card'
import { ThemeToggle } from './components/uispace/theme-toggle'
import { AreaChart } from './components/uispace/area-chart'
import { PricingSlider } from './components/uispace/pricing-slider'
import { EmojiPicker } from './components/uispace/emoji-picker'
import { SwipeDeck } from './components/uispace/swipe-deck'
import { DataTable } from './components/uispace/data-table'
import { PhotoGrid } from './components/uispace/photo-grid'
import { TileMap } from './components/uispace/tile-map'
import { SaasLandingPage } from './components/uispace/templates/saas-landing/page.component'
import { series, data, stops, items, columns, rows, photos, img } from './data'

@Component({
  selector: 'app-root',
  imports: [Button, StatCard, ThemeToggle, AreaChart, PricingSlider, EmojiPicker, SwipeDeck, DataTable, PhotoGrid, TileMap, SaasLandingPage],
  template: `
    <main style="display: grid; gap: 24px; padding: 24px; max-width: 900px">
      <button uiButton>UI SDK button</button>
      <us-stat-card class="install-class" [label]="'Revenue'" [value]="48210" [previous]="42000" [format]="'currency'" [points]="[1, 3, 2, 5, 4, 6]"></us-stat-card>
      <us-theme-toggle></us-theme-toggle>
      <us-area-chart [series]="series" [data]="data"></us-area-chart>
      <us-pricing-slider [title]="'Pricing'" [unit]="'events'" [stops]="stops"></us-pricing-slider>
      <us-emoji-picker></us-emoji-picker>
      <us-swipe-deck [items]="items"></us-swipe-deck>
      <us-data-table [columns]="columns" [rows]="rows"></us-data-table>
      <us-photo-grid [cover]="cover" [photos]="photos"></us-photo-grid>
      <div style="height: 300px"><us-tile-map></us-tile-map></div>
      <app-saas-landing></app-saas-landing>
    </main>
  `,
})
export class App {
  series = series; data = data; stops = stops; items = items; columns = columns; rows = rows; photos = photos; cover = img('#334')
}
