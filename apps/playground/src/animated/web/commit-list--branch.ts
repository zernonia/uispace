// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCommitList, type CommitListElement } from '@registry/web/commit-list'
import { log } from '../../components/web/log'
import { commits } from '../items'

export function mount(root: HTMLElement) {
  defineCommitList()

  const el = document.createElement('us-commit-list') as CommitListElement
  const apply = () => {
    el.commits = commits
    el.branch = 'feat/sheet-fling'
  }
  apply()

  el.addEventListener('copy', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Copied ${e.sha.slice(0, 7)}`)
  })
  root.append(el)
}
