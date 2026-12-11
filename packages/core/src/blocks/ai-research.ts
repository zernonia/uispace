// Research with an assistant: ask a question, watch the reasoning stream, then read the answer
// with its sources.
import { define } from '../define'
import type { Source } from '../components/sources'
import type { PromptModel } from '../components/prompt-input'
export type { Source, PromptModel }

type Options = { heading?: string; subheading?: string; thought: string; answer: string; sources: Source[]; placeholder?: string; models?: PromptModel[]; onAsk?: (e: { text: string }) => void }

export function createAiResearch(options: Options) {
  let timer: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['heading', 'subheading', 'thought', 'answer', 'sources', 'placeholder', 'models'],
    defaults: { placeholder: 'Ask a research question…' },
    local: { phase: 'idle' as 'idle' | 'thinking' | 'done', question: '' },
    reveal: 0.15,
    view: (p, l) => ({
      heading: p.heading ?? '', subheading: p.subheading ?? '',
      placeholder: p.placeholder ?? '',
      models: p.models,
      thought: p.thought ?? '',
      answer: p.answer ?? '',
      sources: p.sources ?? [],
      question: l.question,
      asked: l.phase !== 'idle',
      streaming: l.phase === 'thinking',
      done: l.phase === 'done',
    }),
    actions: (ctx) => ({
      ask(text: string) {
        ctx.update({ phase: 'thinking', question: text })
        ctx.emit('ask', { text })
        clearTimeout(timer)
        timer = setTimeout(() => ctx.update({ phase: 'done' }), matchMedia('(prefers-reduced-motion: reduce)').matches ? 200 : 2400)
      },
    }),
    mount: () => () => clearTimeout(timer),
  })
}
