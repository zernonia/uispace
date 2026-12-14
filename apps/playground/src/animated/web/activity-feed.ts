// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineActivityFeed, type ActivityFeedElement } from '@registry/web/activity-feed'
import { log } from '../../components/web/log'
import { feedItems } from '../items'

export function mount(root: HTMLElement) {
  defineActivityFeed()

  const el = document.createElement('us-activity-feed') as ActivityFeedElement
  const apply = () => {
    el.heading = 'What’s happening'
    el.subheading = 'Across your workspace.'
    el.items = feedItems
  }
  apply()

  el.addEventListener('more', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Showing ${e.shown}`)
  })
  root.append(el)
}
