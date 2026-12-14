// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCollabDoc, type CollabDocElement } from '@registry/web/collab-doc'
import { log } from '../../components/web/log'
import { boardPeople, reactions, thread, docBody } from '../items'

export function mount(root: HTMLElement) {
  defineCollabDoc()

  const el = document.createElement('us-collab-doc') as CollabDocElement
  const apply = () => {
    el.heading = 'Write together'
    el.subheading = 'Click the title to rename it.'
    el.title = 'Launch plan: uispace 1.0'
    el.editors = boardPeople
    el.reactions = reactions
    el.comments = thread
    el.body = docBody
  }
  apply()

  el.addEventListener('rename', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Renamed to ${e.title}`)
  })
  root.append(el)
}
