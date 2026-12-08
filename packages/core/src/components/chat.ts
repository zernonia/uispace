// Chat: message bubbles grouped by sender, with a typing indicator and new messages that
// spring in from their side. Keeps the newest message in view.
import { store } from '../store'

export interface ChatMessage { id: string; from: 'me' | 'them'; text: string; time?: string }
export interface ChatRow extends ChatMessage { first: boolean; last: boolean }

export function createChat(options: { messages: ChatMessage[]; typing?: boolean; onSend?: (e: { text: string }) => void }) {
  let opts = options
  let messages = options.messages ?? []
  let root: HTMLElement | undefined
  const rows = () => messages.map((m, i) => ({ ...m, first: messages[i - 1]?.from !== m.from, last: messages[i + 1]?.from !== m.from }))
  const s = store({ rows: rows() as ChatRow[], typing: !!options.typing })
  const scroll = () =>
    requestAnimationFrame(() => {
      const list = root?.querySelector<HTMLElement>('[data-slot="chat-list"]')
      if (list) list.scrollTo({ top: list.scrollHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    })
  const onSubmit = (e: Event) => {
    e.preventDefault()
    const input = root?.querySelector<HTMLInputElement>('[data-slot="chat-input"]')
    const text = input?.value.trim()
    if (!input || !text) return
    input.value = ''
    opts.onSend?.({ text })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.querySelector('form')?.addEventListener('submit', onSubmit)
      scroll()
    },
    setOptions(next: { onSend?: (e: { text: string }) => void }) {
      opts = { ...opts, ...next }
    },
    setMessages(next: ChatMessage[]) {
      messages = next ?? []
      s.set({ rows: rows() })
      scroll()
    },
    setTyping(next: boolean | undefined) {
      s.set({ typing: !!next })
      scroll()
    },
    destroy() {
      root?.querySelector('form')?.removeEventListener('submit', onSubmit)
    },
  }
}
