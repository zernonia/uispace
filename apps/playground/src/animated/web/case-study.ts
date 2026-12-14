// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCaseStudy, type CaseStudyElement } from '@registry/web/case-study'
import { log } from '../../components/web/log'
import { caseMetrics } from '../items'

export function mount(root: HTMLElement) {
  defineCaseStudy()

  const el = document.createElement('us-case-study') as CaseStudyElement
  const apply = () => {
    el.company = 'Northwind'
    el.quote = 'We rebuilt our onboarding with uispace in a sprint. The motion is what people mention first, and it shipped to our React app and our Vue admin from the same code.'
    el.author = 'Ada Lovelace'
    el.byline = 'Head of Product, Northwind'
    el.metrics = caseMetrics
    el.hue = 160
  }
  apply()

  el.addEventListener('read', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Read the story')
  })
  root.append(el)
}
