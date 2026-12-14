// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAiResearch, type AiResearchElement } from '@registry/web/ai-research'
import { log } from '../../components/web/log'
import { thought, researchAnswer, sourceLinks, promptModels } from '../items'

export function mount(root: HTMLElement) {
  defineAiResearch()

  const el = document.createElement('us-ai-research') as AiResearchElement
  const apply = () => {
    el.heading = 'Research'
    el.subheading = 'Ask anything about building components.'
    el.thought = thought
    el.answer = researchAnswer
    el.sources = sourceLinks
    el.models = promptModels
  }
  apply()

  el.addEventListener('ask', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Asked: ${e.text}`)
  })
  root.append(el)
}
