/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ThemeToggle } from '@registry/react/theme-toggle'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-bar scene-bar-site">
      <b className="scene-brand"><i></i>Northwind</b><nav className="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>
      <ThemeToggle dark={true} onChange={(e) => log(`${e.dark ? 'Dark' : 'Light'} theme`)} />
      <div className="scene-site"><b>Slow trips, well planned</b><span>Trains, small hotels and one good meal a day.</span></div>
    </div>
  )
}
