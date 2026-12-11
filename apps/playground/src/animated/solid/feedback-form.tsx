// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FeedbackForm } from '@registry/solid/feedback-form'
import { useLog } from '../../components/solid/log'
import { feedbackTopics } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FeedbackForm heading={'How are we doing?'} subheading={'Thirty seconds, tops.'} topics={feedbackTopics} onSend={(e) => log(`Mood ${e.mood}, ${e.topics.length} topics`)} />
  )
}
