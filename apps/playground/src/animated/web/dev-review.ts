// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDevReview, type DevReviewElement } from '@registry/web/dev-review'
import { log } from '../../components/web/log'
import { diffBefore, diffAfter, commits } from '../items'

export function mount(root: HTMLElement) {
  defineDevReview()

  const el = document.createElement('us-dev-review') as DevReviewElement
  const apply = () => {
    el.heading = 'Review: spring tuning'
    el.subheading = 'Three commits from Maya, waiting on you.'
    el.original = diffBefore
    el.changed = diffAfter
    el.file = 'core/src/physics.ts'
    el.commits = commits
  }
  apply()

  el.addEventListener('review', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Review: ${e.verdict}`)
  })
  root.append(el)
}
