/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PricingSingle } from '@registry/react/pricing-single'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <PricingSingle plan={'Team'} text={'Everything in uiverse Pro for the whole team: WebGL scenes, every block and template, and updates for as long as you stay.'} monthly={24} yearly={19} features={['All 240+ components', 'Every block and template', 'WebGL and Three.js scenes', 'Figma kit', 'Priority support']} onChoose={(e) => log(`${e.seats} seats, ${e.yearly ? "yearly" : "monthly"}: $${e.total}/mo`)} />
  )
}
