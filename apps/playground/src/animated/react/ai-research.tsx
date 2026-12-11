/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AiResearch } from '@registry/react/ai-research'
import { useLog } from '../../components/react/log'
import { thought, researchAnswer, sourceLinks, promptModels } from '../items'

export function Example() {
  const log = useLog()
  return (
    <AiResearch heading={'Research'} subheading={'Ask anything about building components.'} thought={thought} answer={researchAnswer} sources={sourceLinks} models={promptModels} onAsk={(e) => log(`Asked: ${e.text}`)} />
  )
}
