// Demo data for the 0.4 components.
import { timeColumns } from '@uispace/core/wheel-picker'
import type { FilterField, FilterGroup } from '@uispace/core/filter-builder'
import type { MentionTrigger } from '@uispace/core/mention-input'
import type { AgentQueued, AgentStep } from '@uispace/core/agent-run'
import type { Citation } from '@uispace/core/inline-citation'
import { who } from './photos'

export const wakeColumns = timeColumns({ step: 5 })
export const wakeColumns24 = timeColumns({ step: 1, hour12: false })
export const tripColumns = [
  { id: 'day', label: 'Day', options: ['Today', 'Tomorrow', 'Friday', 'Saturday', 'Sunday', 'Monday'].map((label) => ({ value: label.toLowerCase(), label })) },
  { id: 'slot', label: 'Part of the day', options: ['Breakfast', 'Late morning', 'Lunch', 'Afternoon', 'Dinner', 'Late'].map((label) => ({ value: label.toLowerCase(), label })) },
]
export const mentionTriggers: MentionTrigger[] = [
  { char: '@', label: 'People', items: [
    { id: 'maya', label: 'Maya Lindqvist', hint: 'Design', image: who('Maya Lindqvist', 56) },
    { id: 'tom', label: 'Tom Okafor', hint: 'Engineering', image: who('Tom Okafor', 56) },
    { id: 'ines', label: 'Ines Carvalho', hint: 'Support', image: who('Ines Carvalho', 56) },
    { id: 'kenji', label: 'Kenji Mori', hint: 'Engineering', image: who('Kenji Mori', 56) },
    { id: 'sofia', label: 'Sofia Reyes', hint: 'Marketing', image: who('Sofia Reyes', 56) },
    { id: 'lars', label: 'Lars Holm', hint: 'Finance', image: who('Lars Holm', 56) },
  ] },
  { char: '/', label: 'Actions', items: [
    { id: 'due', label: 'due Friday', hint: 'Set a due date', icon: '📅' },
    { id: 'assign', label: 'assign me', hint: 'Take this task', icon: '🙋' },
    { id: 'close', label: 'close', hint: 'Mark it as done', icon: '✅' },
    { id: 'remind', label: 'remind tomorrow', hint: 'Get a nudge at 9:00', icon: '⏰' },
  ] },
]
export const mentionDraft = 'The new checkout is ready for a look @[Maya Lindqvist](maya). Can you test it on a phone before we ship? '
export const filterFields: FilterField[] = [
  { id: 'status', label: 'Status', type: 'choice', options: [{ value: 'active', label: 'Active' }, { value: 'trial', label: 'Trial' }, { value: 'cancelled', label: 'Cancelled' }] },
  { id: 'plan', label: 'Plan', type: 'choice', options: [{ value: 'free', label: 'Free' }, { value: 'team', label: 'Team' }, { value: 'scale', label: 'Scale' }] },
  { id: 'spend', label: 'Spend', type: 'number' },
  { id: 'country', label: 'Country', type: 'text' },
  { id: 'joined', label: 'Joined', type: 'date' },
  { id: 'news', label: 'Newsletter', type: 'yesno' },
]
export const filterFlat: FilterGroup = { id: 'root', join: 'or', rules: [
  { id: 'r1', field: 'plan', op: 'is', value: 'team' },
  { id: 'r2', field: 'joined', op: 'after', value: '2027-01-01' },
] }
export const filterStart: FilterGroup = { id: 'root', join: 'and', rules: [
  { id: 'r1', field: 'status', op: 'is', value: 'active' },
  { id: 'r2', field: 'spend', op: 'more', value: '250' },
  { id: 'g1', join: 'or', rules: [
    { id: 'r3', field: 'country', op: 'is', value: 'Malaysia' },
    { id: 'r4', field: 'news', op: 'yes', value: '' },
  ] },
] }

// ---------------------------------------------------------------- AI
export const toolInput = { to: 'accounts@northwind.co', invoice: 'INV-2041', amount: '€1,240.00', due: '14 April' }
export const toolOutput = 'Sent to accounts@northwind.co\nINV-2041 is now “sent”\nReminder set for 14 April'
export const searchInput = { query: 'flights KUL to LIS, one stop', depart: '2 May', passengers: 2 }
const plan = (at: number): AgentStep[] => {
  const st = (n: number): AgentStep['status'] => (n < at ? 'done' : n === at ? 'running' : 'waiting')
  const done = (n: number, time: string) => (n < at ? time : undefined)
  return [
    { id: 'read', title: 'Read the current page', status: st(0), detail: 'pricing.vue and 3 components', time: done(0, '4s') },
    { id: 'team', title: 'Compare five competitors', status: at < 1 ? 'waiting' : at < 3 ? 'running' : 'done', time: done(2, '1m 12s'), steps: [
      { id: 'team-a', title: 'Researcher', status: st(1), detail: at > 1 ? 'Found prices for all five' : 'Reading price pages', time: done(1, '48s') },
      { id: 'team-b', title: 'Analyst', status: st(2), detail: 'Lining the plans up', time: done(2, '24s') },
    ] },
    { id: 'write', title: 'Write the new page', status: st(3), detail: 'Three plans and a comparison table', time: done(3, '38s') },
    { id: 'test', title: 'Check it on a phone', status: st(4), detail: at === 4 ? 'iPhone 17, 390px wide' : undefined, time: done(4, '9s') },
  ]
}
export const agentFrames: AgentStep[][] = [0, 1, 2, 3, 4, 5].map(plan)
export const agentFailed: AgentStep[] = [
  { id: 'pull', title: 'Pull the latest data', status: 'done', time: '6s' },
  { id: 'clean', title: 'Clean up 4,200 rows', status: 'done', detail: '31 duplicates removed', time: '14s' },
  { id: 'load', title: 'Load them into the warehouse', status: 'failed', detail: 'No permission to write to “sales”', time: '2s' },
  { id: 'mail', title: 'Email the summary', status: 'skipped' },
]
export const agentQueue: AgentQueued[] = [{ id: 'q1', text: 'Then add a yearly toggle' }]
export const streamAnswers = [
  'For a drawer, start with a spring that is **quick and barely bounces**:\n\n- `response: 0.35` so it keeps up with a finger\n- `damping: 0.9` so it settles without a wobble\n\nPass it the *speed of the release*, and a flick feels like a throw:\n\n```ts\nspring(y, open, velocity, move)\n```\n\nKeep the bouncy ones for small things: a badge, a like, a toast.',
  'Think about **weight**. A drawer is a big sheet, so it should land, not bounce.\n\n1. Follow the finger one to one while it is held\n2. On release, project where the throw would end\n3. Spring to the nearest stop with `damping: 0.9`\n\nIf it still feels slow, lower the response before you touch the damping.',
]
export const citedText = 'Cats purr by twitching the muscles of the larynx, up to 30 times a second, on the way in and the way out. [1] It isn’t only a sign of comfort: they also purr when they are hurt or giving birth. [2] One idea is that the low hum helps bones and tendons heal, [3] though nobody has shown it in cats yet.'
export const citedSources: Citation[] = [
  { title: 'How a purr is made', url: 'https://example.com/purr', site: 'Journal of Small Mammals', date: '2023', quote: 'the vocal folds open and close 20 to 30 times each second, breathing in and out' },
  { title: 'Purring in clinics: a survey of 1,100 cats', url: 'https://example.com/clinic', site: 'Feline Care Review', date: '2024', quote: 'about one in five purred during painful procedures' },
  { title: 'Vibration and bone density', url: 'https://example.com/bone', site: 'Bone and Motion', date: '2019', quote: 'frequencies between 25 and 50 Hz were linked to faster repair in lab animals' },
]
