// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineInboxSplit, type InboxSplitElement } from '@registry/web/inbox-split'
import { log } from '../../components/web/log'
import { mails } from '../items'

export function mount(root: HTMLElement) {
  defineInboxSplit()

  const el = document.createElement('us-inbox-split') as InboxSplitElement
  const apply = () => {
    el.mails = mails
  }
  apply()

  el.addEventListener('archive', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Archived ${e.id}`)
  })
  el.addEventListener('reply', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Reply to ${e.id}`)
  })
  root.append(el)
}
