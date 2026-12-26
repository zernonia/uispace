// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { RichText } from '@registry/solid/rich-text'
import { useLog } from '../../components/solid/log'
import { boatNote } from '../items'

export function Example() {
  const log = useLog()
  const [note, setNote] = createSignal(boatNote)
  return (
    <div data-slot="stack">
      <RichText value={note()} label={'Note to passengers'} toolbar={false} onValueChange={(e) => { setNote(e.value); log(`${e.words} words`) }} />
      <div data-slot="controls"><button type="button" onClick={() => setNote('')}>Empty page</button><button type="button" onClick={() => setNote(boatNote)}>The note</button></div>
    </div>
  )
}
