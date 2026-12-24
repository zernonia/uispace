// Data list: label and value pairs (a description list) for details panels, with an
// optional copy button on values marked copyable.
import { store } from '../store'

export interface DataEntry { id: string; label: string; value: string; copyable?: boolean; tone?: 'ok' | 'warn' | 'danger' }
export interface DataRow extends DataEntry { copied: boolean }

export function createDataList(options: { items: DataEntry[]; orientation?: 'horizontal' | 'vertical' }) {
  let items = options.items ?? []
  let copied: string | null = null
  let timer = 0
  const rows = () => items.map((i) => ({ ...i, copyable: !!i.copyable, copied: i.id === copied }))
  const s = store({ rows: rows() as DataRow[], orientation: options.orientation ?? 'horizontal' })
  return {
    ...s,
    mount(_root?: HTMLElement) {},
    setItems(next: DataEntry[]) {
      items = next ?? []
      s.set({ rows: rows() })
    },
    setOrientation(next: 'horizontal' | 'vertical' | undefined) {
      s.set({ orientation: next ?? 'horizontal' })
    },
    async copy(id: string) {
      const item = items.find((i) => i.id === id)
      if (!item) return
      try {
        await navigator.clipboard.writeText(item.value)
      } catch {}
      copied = id
      s.set({ rows: rows() })
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        copied = null
        s.set({ rows: rows() })
      }, 1400)
    },
    destroy() {
      clearTimeout(timer)
    },
  }
}
