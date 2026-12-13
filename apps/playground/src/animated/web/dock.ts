import { defineDock, type DockElement } from '@registry/web/dock'
import type { DockItem } from '@uispace/core/dock'
import { log } from '../../components/web/log'
import { apps } from '../items'

export function mount(root: HTMLElement) {
  defineDock()
  const dock = document.createElement('us-dock') as DockElement
  dock.items = apps
  dock.addEventListener('select', (e) => log(root, `Opened ${(e as CustomEvent<{ item: DockItem }>).detail.item.label}`))
  root.append(dock)
}
