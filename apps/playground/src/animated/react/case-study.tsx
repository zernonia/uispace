/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CaseStudy } from '@registry/react/case-study'
import { useLog } from '../../components/react/log'
import { caseMetrics } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CaseStudy company={'Northwind'} quote={'We rebuilt our onboarding with uiverse in a sprint. The motion is what people mention first, and it shipped to our React app and our Vue admin from the same code.'} author={'Ada Lovelace'} byline={'Head of Product, Northwind'} metrics={caseMetrics} hue={160} onRead={(e) => log('Read the story')} />
  )
}
