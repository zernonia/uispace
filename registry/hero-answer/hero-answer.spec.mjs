import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'HeroAnswer',
  slug: 'hero-answer',
  block: 'Hero',
  description: 'A hero for an assistant that shows its work: pick a question and the answer arrives sentence by sentence, each number opening the source and the line behind it.',
  controller: { create: 'createHeroAnswer', from: '@uispace/core/blocks/hero-answer', types: ['AnswerQuestion'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'primary', type: 'string', sync: 'setPrimary', optional: true },
    { name: 'secondary', type: 'string', sync: 'setSecondary', optional: true },
    { name: 'note', type: 'string', sync: 'setNote', optional: true },
    { name: 'questions', type: 'AnswerQuestion[]', sync: 'setQuestions' },
    { name: 'questionsLabel', type: 'string', sync: 'setQuestionsLabel', optional: true },
    { name: 'sourcesLabel', type: 'string', sync: 'setSourcesLabel', optional: true },
  ],
  events: [
    { name: 'action', type: "{ action: 'primary' | 'secondary' }", option: 'onAction' },
    { name: 'source', type: '{ id: string }', option: 'onSource' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      choose: 'Ask one of the questions: pass its id.',
      cite: 'Light up a source: pass its id.',
      act: 'Follow a button: pass "primary" or "secondary".',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-answer', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
      el('div', { 'data-slot': 'hero-answer-copy' }, [
        el('h1', {}, [text('state.heading')]),
        when('state.subheading', el('p', { 'data-slot': 'hero-answer-subheading' }, [text('state.subheading')])),
        el('div', { 'data-slot': 'hero-answer-actions' }, [
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg', '@click': "controller.act('primary')" }, [text('state.primary')]),
          when('state.secondary', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', 'data-size': 'lg', '@click': "controller.act('secondary')" }, [text('state.secondary')])),
        ]),
        when('state.note', el('p', { 'data-slot': 'hero-answer-note' }, [text('state.note')])),
      ]),
      el('div', { 'data-slot': 'hero-answer-panel' }, [
        prim('RadioGroup', { 'data-variant': 'chips', 'data-part': 'hero-answer-questions', ':aria-label': 'state.questionsLabel', ':value': 'state.pick', '@valueChange': 'controller.choose($value)' }, [
          each('c', 'state.chips', 'c.id', prim('Radio', { ':value': 'c.id' }, [text('c.label')])),
        ]),
        el('div', { 'data-slot': 'hero-answer-body' }, [
          el('div', { 'data-slot': 'hero-answer-text' }, [
            el('h2', {}, [text('state.question')]),
            el('p', {}, [
              each('s', 'state.sentences', 's.id', el('span', { 'data-slot': 'hero-answer-sentence', ':data-shown': "s.shown ? '' : undefined", ':data-on': "s.on ? '' : undefined" }, [
                text('s.text'),
                when('s.n', el('button', { type: 'button', 'data-slot': 'hero-answer-cite', ':data-source': 's.source', ':aria-label': 's.label', '@click': 'controller.cite(s.source)' }, [text('s.n')])),
              ])),
            ]),
            el('p', { 'data-slot': 'hero-answer-work', role: 'status', ':data-done': "state.done ? '' : undefined" }, [text("state.done ? state.work : ''")]),
          ]),
          el('div', { 'data-slot': 'hero-answer-sources' }, [
            el('h3', {}, [text('state.sourcesLabel')]),
            el('ol', {}, [each('x', 'state.sources', 'x.id', el('li', { ':data-shown': "x.shown ? '' : undefined", ':data-on': "x.on ? '' : undefined" }, [
              el('i', { 'aria-hidden': 'true' }, [text('x.n')]),
              el('div', {}, [el('b', {}, [text('x.title')]), el('small', {}, [text('x.from')]), el('q', {}, [text('x.quote')])]),
            ]))]),
          ]),
        ]),
      ]),
  ]),
  demo: { imports: ['answerQuestions'], props: { heading: "'Research that cites its sources'", subheading: "'Every sentence links to the line it came from. Point at a number and check.'", primary: "'Ask your own question'", note: "'Five reports a month, free.'", questions: 'answerQuestions' }, events: { action: '`Clicked ${e.action}`', source: '`Source ${e.id}`' } },
})
