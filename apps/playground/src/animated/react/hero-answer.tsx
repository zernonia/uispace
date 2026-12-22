/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroAnswer } from '@registry/react/hero-answer'
import { useLog } from '../../components/react/log'
import { answerQuestions } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroAnswer heading={'Research that cites its sources'} subheading={'Every sentence links to the line it came from. Point at a number and check.'} primary={'Ask your own question'} note={'Five reports a month, free.'} questions={answerQuestions} onAction={(e) => log(`Clicked ${e.action}`)} onSource={(e) => log(`Source ${e.id}`)} />
  )
}
