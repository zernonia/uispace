// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroNotes, type HeroNotesElement } from '@registry/web/hero-notes'
import { log } from '../../components/web/log'
import { fieldNotes, fieldFindings } from '../items'

export function mount(root: HTMLElement) {
  defineHeroNotes()

  const el = document.createElement('us-hero-notes') as HeroNotesElement
  const apply = () => {
    el.heading = 'We go and ask'
    el.subheading = 'Then we turn four hundred notes into the three things you should build.'
    el.primary = 'Start a project'
    el.secondary = 'How we work'
    el.notes = fieldNotes
    el.findings = fieldFindings
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Clicked ${e.action}`)
  })
  root.append(el)
}
