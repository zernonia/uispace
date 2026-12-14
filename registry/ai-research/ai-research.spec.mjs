import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import PromptInput from '../prompt-input/prompt-input.spec.mjs'
import Reasoning from '../reasoning/reasoning.spec.mjs'
import Sources from '../sources/sources.spec.mjs'

export default defineComponent({
  name: 'AiResearch',
  slug: 'ai-research',
  block: 'AI',
  description: 'Research with an assistant: ask, watch the reasoning stream, then read the answer and its sources.',
  controller: { create: 'createAiResearch', from: '@uispace/core/blocks/ai-research', types: ['Source', 'PromptModel'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'thought', type: 'string', sync: 'setThought' },
    { name: 'answer', type: 'string', sync: 'setAnswer' },
    { name: 'sources', type: 'Source[]', sync: 'setSources' },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
    { name: 'models', type: 'PromptModel[]', sync: 'setModels', optional: true },
  ],
  events: [
    { name: 'ask', type: '{ text: string }', option: 'onAsk' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      ask: 'Ask a research question: pass the text. The reasoning streams, then the answer and its sources.',
    },
  },
  mount: 'root',
  template: section('ai-research', [
    head(),
    el('div', { 'data-slot': 'ai-research-body' }, [
      use(PromptInput, { ':placeholder': 'state.placeholder', ':loading': 'state.streaming', ':models': 'state.models', '@send': 'controller.ask($event.text)' }),
      when('state.asked', el('div', { 'data-slot': 'ai-research-run' }, [
        el('p', { 'data-slot': 'ai-research-question' }, [text('state.question')]),
        use(Reasoning, { ':text': 'state.thought', ':streaming': 'state.streaming' }),
        when('state.done', el('div', { 'data-slot': 'ai-research-answer', 'aria-live': 'polite' }, [el('p', {}, [text('state.answer')]), use(Sources, { ':items': 'state.sources' })])),
      ])),
    ]),
  ]),
  demo: { imports: ['thought', 'researchAnswer', 'sourceLinks', 'promptModels'], props: { heading: "'Research'", subheading: "'Ask anything about building components.'", thought: 'thought', answer: 'researchAnswer', sources: 'sourceLinks', models: 'promptModels' }, events: { ask: '`Asked: ${e.text}`' } },
})
