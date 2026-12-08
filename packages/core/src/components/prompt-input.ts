// Prompt input: the message box of an AI chat. The field grows with what you write, Enter
// sends and Shift+Enter adds a line, files you attach show as chips, you can pick a model,
// and while a reply is coming the send button becomes Stop.
import { store } from '../store'

export interface PromptModel { id: string; label: string }
export interface PromptFile { id: string; name: string }

export function createPromptInput(options: {
  value?: string
  placeholder?: string
  loading?: boolean
  models?: PromptModel[]
  model?: string
  onSend?: (e: { text: string; model: string; files: string[] }) => void
  onStop?: (e: { value: string }) => void
  onValueChange?: (e: { value: string }) => void
  onModelChange?: (e: { model: string }) => void
}) {
  let opts = options
  let files: PromptFile[] = []
  let root: HTMLElement | undefined
  let n = 0
  const s = store({
    value: options.value ?? '',
    placeholder: options.placeholder ?? 'Ask anything…',
    loading: !!options.loading,
    models: options.models ?? [],
    model: options.model ?? options.models?.[0]?.id ?? '',
    files,
    canSend: !!(options.value ?? '').trim(),
  })
  const field = () => root?.querySelector<HTMLTextAreaElement>('[data-slot="prompt-input-field"]')
  const grow = () => {
    const f = field()
    if (!f) return
    f.style.height = 'auto'
    f.style.height = `${Math.min(f.scrollHeight, 220)}px`
  }
  const send = () => {
    const { value, loading, model } = s.getState()
    if (loading) return opts.onStop?.({ value })
    if (!value.trim() && !files.length) return
    opts.onSend?.({ text: value.trim(), model, files: files.map((f) => f.name) })
    files = []
    s.set({ value: '', files, canSend: false })
    syncDom()
    opts.onValueChange?.({ value: '' })
    requestAnimationFrame(grow)
  }
  // The DOM is the source for what is typed; the controller keeps the field and the model
  // picker in step when values change from outside.
  const syncDom = () => {
    const f = field()
    if (f && f.value !== s.getState().value) f.value = s.getState().value
    const m = root?.querySelector<HTMLSelectElement>('[data-slot="prompt-input-model"]')
    if (m && m.value !== s.getState().model) m.value = s.getState().model
  }
  const onInput = (e: Event) => {
    const t = e.target as HTMLElement
    if (t.getAttribute('data-slot') === 'prompt-input-field') {
      const value = (t as HTMLTextAreaElement).value
      s.set({ value, canSend: !!value.trim() || files.length > 0 })
      grow()
      opts.onValueChange?.({ value })
    }
  }
  const onChange = (e: Event) => {
    const t = e.target as HTMLElement
    const slot = t.getAttribute('data-slot')
    if (slot === 'prompt-input-model') {
      const model = (t as HTMLSelectElement).value
      s.set({ model })
      opts.onModelChange?.({ model })
    } else if (slot === 'prompt-input-file') {
      const list = (t as HTMLInputElement).files
      if (list?.length) {
        files = [...files, ...[...list].map((f) => ({ id: `f${++n}`, name: f.name }))]
        s.set({ files, canSend: true })
      }
      ;(t as HTMLInputElement).value = ''
    }
  }
  const onSubmit = (e: Event) => {
    e.preventDefault()
    send()
  }
  const onKey = (e: KeyboardEvent) => {
    if ((e.target as Element).getAttribute('data-slot') !== 'prompt-input-field') return
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault()
      send()
    }
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('keydown', onKey)
      el?.addEventListener('input', onInput)
      el?.addEventListener('change', onChange)
      el?.addEventListener('submit', onSubmit)
      requestAnimationFrame(() => {
        syncDom()
        grow()
      })
    },
    setOptions(next: Partial<typeof options>) {
      opts = { ...opts, ...next }
    },
    setValue(next: string | undefined) {
      if ((next ?? '') === s.getState().value) return
      s.set({ value: next ?? '', canSend: !!(next ?? '').trim() || files.length > 0 })
      syncDom()
      requestAnimationFrame(grow)
    },
    setPlaceholder(next: string | undefined) {
      s.set({ placeholder: next ?? 'Ask anything…' })
    },
    setLoading(next: boolean | undefined) {
      s.set({ loading: !!next })
    },
    setModels(next: PromptModel[] | undefined) {
      const models = next ?? []
      const model = models.some((m) => m.id === s.getState().model) ? s.getState().model : models[0]?.id ?? ''
      s.set({ models, model })
      requestAnimationFrame(syncDom)
    },
    setModel(next: string | undefined) {
      if (next) s.set({ model: next })
      requestAnimationFrame(syncDom)
    },
    detach(id: string) {
      files = files.filter((f) => f.id !== id)
      s.set({ files, canSend: !!s.getState().value.trim() || files.length > 0 })
    },
    browse() {
      root?.querySelector<HTMLInputElement>('[data-slot="prompt-input-file"]')?.click()
    },
    submit() {
      send()
    },
    destroy() {
      root?.removeEventListener('keydown', onKey)
      root?.removeEventListener('input', onInput)
      root?.removeEventListener('change', onChange)
      root?.removeEventListener('submit', onSubmit)
    },
  }
}
