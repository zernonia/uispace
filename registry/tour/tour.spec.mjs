import { defineComponent, el, text, when, slot } from '../spec.mjs'

// The pieces, shared by the ready-made template and the parts (TourRoot, TourStart, TourPopup,
// TourTitle…), which let people write the card themselves.
const ROOT = (children) => el('div', { 'data-slot': 'tour', ref: 'root', ':data-open': "state.open ? '' : undefined" }, [el('div', { 'data-slot': 'tour-stage' }, children)])
const POPUP = (card) => el('div', { 'data-slot': 'tour-layer' }, [
  el('div', { 'data-slot': 'tour-spotlight', 'aria-hidden': 'true' }),
  el('div', { role: 'dialog', 'aria-modal': 'false', tabindex: '-1', 'data-slot': 'tour-card', ':aria-label': "state.step?.title ?? 'Tour'" }, card),
])
const COUNT = el('div', { 'data-slot': 'tour-count' }, [text('state.number'), ' of ', text('state.count')])
const TITLE = el('div', { 'data-slot': 'tour-title' }, [text("state.step?.title ?? ''")])
const BODY = el('p', { 'data-slot': 'tour-body' }, [text("state.step?.body ?? ''")])
const SKIP = (label) => el('button', { type: 'button', 'data-slot': 'tour-skip', '@click': 'controller.close()' }, label)
const BACK = (label) => when('!state.first', el('button', { type: 'button', 'data-slot': 'tour-back', '@click': 'controller.back()' }, label))
const NEXT = (label) => el('button', { type: 'button', 'data-slot': 'tour-next', '@click': 'controller.next()' }, label)
const NEXT_LABEL = [text("state.last ? 'Done' : 'Next'")]
const START = (label) => el('button', { type: 'button', 'data-slot': 'tour-start', '@click': 'controller.start()' }, label)

export default defineComponent({
  name: 'Tour',
  slug: 'tour',
  description: 'A guided walk through an interface: a spotlight glides from target to target with a card explaining each.',
  controller: { create: 'createTour', from: '@uispace/core/tour', types: ['TourStep'] },
  props: [{ name: 'steps', type: 'TourStep[]', sync: 'setSteps' }],
  events: [{ name: 'finish', type: '{ completed: boolean }', option: 'onFinish' }],
  slots: [{ name: 'default' }],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      start: 'Start the tour.',
      next: 'Go to the next stop.',
      back: 'Go back a stop.',
      finish: 'Finish the tour.',
      close: 'Close the tour where it is.',
    },
  },
  mount: 'root',
  template: ROOT([
    slot('default', null),
    when('state.open',
      POPUP([COUNT, TITLE, BODY, el('div', { 'data-slot': 'tour-actions' }, [SKIP(['Skip']), BACK(['Back']), NEXT(NEXT_LABEL)])]),
      START(['Take the tour'])),
  ]),
  parts: {
    description: 'The tour as parts: holds the steps (`steps`, each with a `target` selector inside it) and reports `finish`. Its children are your interface, with a Start and a Popup among them.',
    example: [
      { tag: 'header', children: ['…your interface…'] },
      'Start',
      { part: 'Popup', children: ['Count', 'Title', 'Description', { part: 'Actions', children: ['Skip', 'Back', 'Next'] }] },
    ],
    root: ROOT([slot('default')]),
    list: [
      { name: 'Start', description: 'A button that starts the tour, shown while it isn’t running. Its children are its label.', template: when('!state.open', START([slot('default', undefined, ['Take the tour'])])), slots: [{ name: 'default' }] },
      { name: 'Popup', description: 'The spotlight and the card that glide from step to step, while the tour runs. Its children are the card.', template: when('state.open', POPUP([slot('default')])), slots: [{ name: 'default' }] },
      { name: 'Count', description: 'Which step this is: 2 of 4.', template: COUNT },
      { name: 'Title', description: 'The step’s title.', template: TITLE },
      { name: 'Description', description: 'The step’s text.', template: BODY },
      { name: 'Actions', description: 'The row for Skip, Back and Next at the foot of the card.', template: el('div', { 'data-slot': 'tour-actions' }, [slot('default')]), slots: [{ name: 'default' }] },
      { name: 'Back', description: 'Back a step; hidden on the first. Its children are its label.', template: BACK([slot('default', undefined, ['Back'])]), slots: [{ name: 'default' }] },
      { name: 'Next', description: 'On to the next step, or Done on the last. Its children replace the label.', template: NEXT([slot('default', undefined, NEXT_LABEL)]), slots: [{ name: 'default' }] },
      { name: 'Skip', description: 'Ends the tour early (`finish` reports it not completed).', template: SKIP([slot('default', undefined, ['Skip'])]), slots: [{ name: 'default' }] },
    ],
  },
  demo: {
    imports: ['tourSteps'],
    props: { steps: 'tourSteps' },
    events: { finish: "e.completed ? 'Tour finished' : 'Tour skipped'" },
    content: '<div class="tour-demo"><span class="tour-demo-logo">◆</span><span class="tour-demo-search">Search…</span><button class="tour-demo-new" type="button">+ New</button><span class="tour-demo-avatar" data-who="ada"></span><span class="tour-demo-grid"><i></i><i></i><i></i></span></div>',
  },
})
