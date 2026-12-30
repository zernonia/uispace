// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFileManager, type FileManagerElement } from '@registry/web/file-manager'
import { log } from '../../components/web/log'
import { fileNodes, pretendSend } from '../items'

export function mount(root: HTMLElement) {
  defineFileManager()

  const el = document.createElement('us-file-manager') as FileManagerElement
  const apply = () => {
    el.heading = 'Files'
    el.subheading = 'Your project, and anything you drop in.'
    el.files = fileNodes
    el.send = pretendSend
  }
  apply()

  el.addEventListener('upload', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Uploaded ${e.name}`)
  })
  el.addEventListener('open', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.path}`)
  })
  root.append(el)
}
