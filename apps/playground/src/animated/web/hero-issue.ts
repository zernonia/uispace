// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroIssue, type HeroIssueElement } from '@registry/web/hero-issue'
import { log } from '../../components/web/log'
import { issuePages } from '../items'

export function mount(root: HTMLElement) {
  defineHeroIssue()

  const el = document.createElement('us-hero-issue') as HeroIssueElement
  const apply = () => {
    el.heading = 'Cities, told by the people awake in them'
    el.subheading = 'A printed quarterly of long stories and photographs. Pull a page and look inside.'
    el.primary = 'Subscribe'
    el.note = 'Four issues a year. No adverts.'
    el.masthead = 'Inkwell'
    el.issue = 'Issue 24: Night shifts'
    el.pages = issuePages
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Clicked ${e.action}`)
  })
  el.addEventListener('turn', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Page ${e.page}`)
  })
  root.append(el)
}
