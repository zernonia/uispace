// Demo data for the 0.4 components.
import { timeColumns } from '@uispace/core/wheel-picker'
import type { FilterField, FilterGroup } from '@uispace/core/filter-builder'
import type { MentionTrigger } from '@uispace/core/mention-input'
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
