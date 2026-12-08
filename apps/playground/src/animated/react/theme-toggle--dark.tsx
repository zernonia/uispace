/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ThemeToggle } from '@registry/react/theme-toggle'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <ThemeToggle dark={true} onChange={(e) => log(`${e.dark ? 'Dark' : 'Light'} theme`)} />
  )
}
