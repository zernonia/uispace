import { Component } from '@angular/core'
import { Sidebar } from './components/uiverse/sidebar'
import { DashboardKpis } from './components/uiverse/dashboard-kpis'
import { DashboardRevenue } from './components/uiverse/dashboard-revenue'
import { DashboardTraffic } from './components/uiverse/dashboard-traffic'
import { days, devices, kpis, lists, menu, ranges, streams, themeStyle } from './content'

// Analytics dashboard: Northstar, product analytics: a dark app shell with a sidebar, a row of KPIs that count up, a revenue panel whose range morphs both charts and a traffic panel with ranked lists.
@Component({
  selector: 'app-analytics-dashboard',
  imports: [Sidebar, DashboardKpis, DashboardRevenue, DashboardTraffic],
  template: `
    <main data-template="analytics-dashboard" data-uv-scheme="dark" data-template-layout="app" [attr.style]="themeStyle">
      <aside data-slot="template-aside"><uv-sidebar [groups]="menu" [value]="'overview'"></uv-sidebar></aside>
      <div data-slot="template-main">
        <div data-slot="template-section"><uv-dashboard-kpis [items]="kpis" [heading]="'Good morning, Ada. Here’s the last 30 days.'"></uv-dashboard-kpis></div>
        <div data-slot="template-section"><uv-dashboard-revenue [heading]="'Revenue'" [series]="streams" [ranges]="ranges" [range]="'30d'"></uv-dashboard-revenue></div>
        <div data-slot="template-section"><uv-dashboard-traffic [heading]="'Visitors'" [subtitle]="'last 7 days'" [series]="devices" [days]="days" [lists]="lists"></uv-dashboard-traffic></div>
      </div>
    </main>
  `,
})
export class AnalyticsDashboardPage {
  protected readonly days = days
  protected readonly devices = devices
  protected readonly kpis = kpis
  protected readonly lists = lists
  protected readonly menu = menu
  protected readonly ranges = ranges
  protected readonly streams = streams
  protected readonly themeStyle = themeStyle
}
