// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDataList, type DataListElement } from '@registry/web/data-list'
import { dataEntries } from '../items'

export function mount(root: HTMLElement) {
  defineDataList()

  const el = document.createElement('us-data-list') as DataListElement
  const apply = () => {
    el.items = dataEntries
    el.orientation = 'vertical'
  }
  apply()


  root.append(el)
}
