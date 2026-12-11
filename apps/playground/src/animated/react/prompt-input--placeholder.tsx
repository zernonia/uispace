/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { PromptInput } from '@registry/react/prompt-input'
import { useLog } from '../../components/react/log'
import { promptModels } from '../items'

export function Example() {
  const log = useLog()
  const [loading, setLoading] = useState(false)
  return (
    <div data-slot="stack">
      <PromptInput models={promptModels} loading={loading} placeholder={'Describe the change you want…'} model={'haiku'} onSend={(e) => log(`Sent “${e.text}” to ${e.model}`)} onStop={(e) => log('Stopped')} />
      <div data-slot="controls"><button type="button" onClick={() => setLoading(!loading)}>Toggle streaming</button></div>
    </div>
  )
}
