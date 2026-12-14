// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTerminal, type TerminalElement } from '@registry/web/terminal'
import { terminalLines, terminalError } from '../items'

export function mount(root: HTMLElement) {
  defineTerminal()

  const el = document.createElement('us-terminal') as TerminalElement
  const apply = () => {
    el.lines = terminalError
    el.heading = '~/projects/app'
  }
  apply()


  root.append(el)
}
