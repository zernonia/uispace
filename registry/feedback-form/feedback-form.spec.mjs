import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import ToggleGroup from '../toggle-group/toggle-group.spec.mjs'

export default defineComponent({
  name: 'FeedbackForm',
  slug: 'feedback-form',
  block: 'Forms',
  description: 'A feedback form: five faces for how it felt, topics, a note and Send; it thanks you once sent.',
  controller: { create: 'createFeedbackForm', from: '@uiverse/core/blocks/feedback-form', types: ['ToggleOption'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'topics', type: 'ToggleOption[]', sync: 'setTopics' },
  ],
  events: [
    { name: 'send', type: '{ mood: number; topics: string[]; note: string }', option: 'onSend' },
  ],
  slots: [],
  mount: 'root',
  template: section('feedback-form', [
    head(),
    el('div', { 'data-slot': 'feedback-form-card' }, [
      when('state.sent',
        el('div', { 'data-slot': 'feedback-form-thanks', role: 'status' }, [el('b', {}, ['Thank you!']), el('p', {}, ['We read every note.']), el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': 'controller.again()' }, ['Send another'])]),
        el('form', {}, [
          el('p', { 'data-slot': 'feedback-form-label' }, ['How was it? ', el('small', {}, [text('state.moodText')])]),
          el('div', { 'data-slot': 'feedback-form-moods', role: 'radiogroup', 'aria-label': 'How was it?' }, [
            each('m', 'state.moods', 'm.id', el('button', { type: 'button', role: 'radio', ':aria-checked': "m.on ? 'true' : 'false'", ':aria-label': 'm.label', '@click': 'controller.mood(m.i)' }, [text('m.e')])),
          ]),
          el('p', { 'data-slot': 'feedback-form-label' }, ['What about?']),
          use(ToggleGroup, { ':items': 'state.topics', ':value': 'state.picked', ':multiple': 'true', '@valueChange': 'controller.topics($event.value)' }),
          el('textarea', { 'data-slot': 'textarea', name: 'note', placeholder: 'Anything else? (optional)', 'aria-label': 'Note' }),
          el('button', { type: 'submit', 'data-slot': 'button', ':disabled': '!state.canSend' }, ['Send feedback']),
        ])),
    ]),
  ]),
  demo: { imports: ['feedbackTopics'], props: { heading: "'How are we doing?'", subheading: "'Thirty seconds, tops.'", topics: 'feedbackTopics' }, events: { send: '`Mood ${e.mood}, ${e.topics.length} topics`' } },
})
