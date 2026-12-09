import { defineSidebar } from './components/uiverse/sidebar'
import { defineDashboardKpis } from './components/uiverse/dashboard-kpis'
import { defineDashboardRevenue } from './components/uiverse/dashboard-revenue'
import { defineDashboardTraffic } from './components/uiverse/dashboard-traffic'
import { days, devices, kpis, lists, menu, ranges, streams, themeStyle } from './content'

// Analytics dashboard: Northstar, product analytics: a dark app shell with a sidebar, a row of KPIs that count up, a revenue panel whose range morphs both charts and a traffic panel with ranked lists.
const section = (el: HTMLElement, scene?: HTMLElement, name?: string) => {
  const wrap = document.createElement('div')
  wrap.dataset.slot = 'template-section'
  if (scene && name) {
    wrap.dataset.backdrop = name
    wrap.append(scene)
  }
  wrap.append(el)
  return wrap
}

export function mountAnalyticsDashboardPage(root: HTMLElement) {
  const main = document.createElement('main')
  main.dataset.template = 'analytics-dashboard'
  main.dataset.uvScheme = 'dark'
  main.dataset.templateLayout = 'app'
  main.setAttribute('style', themeStyle)
  defineSidebar()
  defineDashboardKpis()
  defineDashboardRevenue()
  defineDashboardTraffic()
  const b0 = document.createElement('uv-sidebar')
  Object.assign(b0, { groups: menu })
  Object.assign(b0, { value: 'overview' })
  const b1 = document.createElement('uv-dashboard-kpis')
  Object.assign(b1, { items: kpis })
  Object.assign(b1, { heading: 'Good morning, Ada. Here’s the last 30 days.' })
  const b2 = document.createElement('uv-dashboard-revenue')
  Object.assign(b2, { heading: 'Revenue' })
  Object.assign(b2, { series: streams })
  Object.assign(b2, { ranges: ranges })
  Object.assign(b2, { range: '30d' })
  const b3 = document.createElement('uv-dashboard-traffic')
  Object.assign(b3, { heading: 'Visitors' })
  Object.assign(b3, { subtitle: 'last 7 days' })
  Object.assign(b3, { series: devices })
  Object.assign(b3, { days: days })
  Object.assign(b3, { lists: lists })
  const aside = document.createElement('aside')
  aside.dataset.slot = 'template-aside'
  aside.append(b0)
  const body = document.createElement('div')
  body.dataset.slot = 'template-main'
  body.append(section(b1), section(b2), section(b3))
  main.append(aside, body)
  root.append(main)
}
