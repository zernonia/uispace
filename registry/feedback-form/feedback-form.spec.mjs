import { defineComponent, el, text, each, when, use, prim } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import ToggleGroup from '../toggle-group/toggle-group.spec.mjs'

export default defineComponent({
  name: 'FeedbackForm',
  slug: 'feedback-form',
  block: 'Forms',
  description: 'A feedback form: five faces for how it felt, topics, a note and Send; it thanks you once sent.',
  controller: { create: 'createFeedbackForm', from: '@uispace/core/blocks/feedback-form', types: ['ToggleOption'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'topics', type: 'ToggleOption[]', sync: 'setTopics' },
  ],
  events: [
    { name: 'send', type: '{ mood: number; topics: string[]; note: string }', option: 'onSend' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      mood: 'Choose how it felt by the face’s index, 0 (worst) to 4 (best).',
      topics: 'Set the chosen topics: pass a list of their values.',
      send: 'Send the feedback: pass the note text.',
      again: 'Clear the form to send more feedback.',
    },
  },
  mount: 'root',
  template: section('feedback-form', [
    head(),
    el('div', { 'data-slot': 'feedback-form-card' }, [
      when('state.sent',
        el('div', { 'data-slot': 'feedback-form-thanks', role: 'status' }, [el('b', {}, ['Thank you!']), el('p', {}, ['We read every note.']), el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': 'controller.again()' }, ['Send another'])]),
        el('form', {}, [
          el('p', { 'data-slot': 'feedback-form-label' }, ['How was it? ', el('small', {}, [text('state.moodText')])]),
          prim('RadioGroup', { 'data-part': 'feedback-form-moods', 'data-variant': 'tiles', ':value': "state.moodPick", '@valueChange': "controller.mood($value)", 'aria-label': 'How was it?' }, [
            each('m', 'state.moods', 'm.id', prim('Radio', { ':value': "m.id", ':aria-label': 'm.label' }, [text('m.e')])),
          ]),
          el('p', { 'data-slot': 'feedback-form-label' }, ['What about?']),
          use(ToggleGroup, { ':items': 'state.topics', ':value': 'state.picked', ':multiple': 'true', '@valueChange': 'controller.topics($event.value)' }),
          el('textarea', { 'data-slot': 'textarea', name: 'note', placeholder: 'Anything else? (optional)', 'aria-label': 'Note' }),
          el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': '!state.canSend' }, ['Send feedback']),
        ])),
    ]),
  ]),
  demo: { imports: ['feedbackTopics'], props: { heading: "'How are we doing?'", subheading: "'Thirty seconds, tops.'", topics: 'feedbackTopics' }, events: { send: '`Mood ${e.mood}, ${e.topics.length} topics`' } },
})
