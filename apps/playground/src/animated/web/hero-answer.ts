// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroAnswer, type HeroAnswerElement } from '@registry/web/hero-answer'
import { log } from '../../components/web/log'
import { answerQuestions } from '../items'

export function mount(root: HTMLElement) {
  defineHeroAnswer()

  const el = document.createElement('us-hero-answer') as HeroAnswerElement
  const apply = () => {
    el.heading = 'Research that cites its sources'
    el.subheading = 'Every sentence links to the line it came from. Point at a number and check.'
    el.primary = 'Ask your own question'
    el.note = 'Five reports a month, free.'
    el.questions = answerQuestions
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Clicked ${e.action}`)
  })
  el.addEventListener('source', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Source ${e.id}`)
  })
  root.append(el)
}
