// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { PromptInput } from '@registry/solid/prompt-input'
import { useLog } from '../../components/solid/log'
import { promptModels } from '../items'

export function Example() {
  const log = useLog()
  const [loading, setLoading] = createSignal(false)
  return (
    <div data-slot="stack">
      <PromptInput models={promptModels} loading={loading()} placeholder={'Describe the change you want…'} model={'haiku'} onSend={(e) => log(`Sent “${e.text}” to ${e.model}`)} onStop={(e) => log('Stopped')} />
      <div data-slot="controls"><button type="button" onClick={() => setLoading(!loading())}>Toggle streaming</button></div>
    </div>
  )
}
