/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { QuoteCalculator } from '@registry/react/quote-calculator'
import { useLog } from '../../components/react/log'
import { movingDay } from '../items'

export function Example() {
  const log = useLog()
  return (
    <QuoteCalculator heading={'What will the move cost?'} subheading={'Three questions and you know. The price we show is the price you pay.'} fields={movingDay} base={120} baseLabel={'Two movers, one van'} currency={'EUR'} totalLabel={'Moving day, all in'} note={'Free to change until the day before.'} cta={'Book this move'} onChange={(e) => log(`€${e.total}`)} onSend={(e) => log(`Booked for €${e.total}`)} />
  )
}
