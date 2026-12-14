// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFeedbackForm, type FeedbackFormElement } from '@registry/web/feedback-form'
import { log } from '../../components/web/log'
import { feedbackTopics } from '../items'

export function mount(root: HTMLElement) {
  defineFeedbackForm()

  const el = document.createElement('us-feedback-form') as FeedbackFormElement
  const apply = () => {
    el.heading = 'How are we doing?'
    el.subheading = 'Thirty seconds, tops.'
    el.topics = feedbackTopics
  }
  apply()

  el.addEventListener('send', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Mood ${e.mood}, ${e.topics.length} topics`)
  })
  root.append(el)
}
