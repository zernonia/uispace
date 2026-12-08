import { defineComponent, el, text, when, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Tour',
  slug: 'tour',
  description: 'A guided walk through an interface: a spotlight glides from target to target with a card explaining each.',
  controller: { create: 'createTour', from: '@uiverse/core/tour', types: ['TourStep'] },
  props: [{ name: 'steps', type: 'TourStep[]', sync: 'setSteps' }],
  events: [{ name: 'finish', type: '{ completed: boolean }', option: 'onFinish' }],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'tour', ref: 'root', ':data-open': "state.open ? '' : undefined" }, [
    el('div', { 'data-slot': 'tour-stage' }, [
      slot('default', null),
      when('state.open',
        el('div', { 'data-slot': 'tour-layer' }, [
          el('div', { 'data-slot': 'tour-spotlight', 'aria-hidden': 'true' }),
          el('div', { role: 'dialog', 'aria-modal': 'false', tabindex: '-1', 'data-slot': 'tour-card', ':aria-label': "state.step?.title ?? 'Tour'" }, [
            el('div', { 'data-slot': 'tour-count' }, [text('state.number'), ' of ', text('state.count')]),
            el('div', { 'data-slot': 'tour-title' }, [text("state.step?.title ?? ''")]),
            el('p', { 'data-slot': 'tour-body' }, [text("state.step?.body ?? ''")]),
            el('div', { 'data-slot': 'tour-actions' }, [
              el('button', { type: 'button', 'data-slot': 'tour-skip', '@click': 'controller.close()' }, ['Skip']),
              when('!state.first', el('button', { type: 'button', 'data-slot': 'tour-back', '@click': 'controller.back()' }, ['Back'])),
              el('button', { type: 'button', 'data-slot': 'tour-next', '@click': 'controller.next()' }, [text("state.last ? 'Done' : 'Next'")]),
            ]),
          ]),
        ]),
        el('button', { type: 'button', 'data-slot': 'tour-start', '@click': 'controller.start()' }, ['Take the tour'])),
    ]),
  ]),
  demo: {
    imports: ['tourSteps'],
    props: { steps: 'tourSteps' },
    events: { finish: "e.completed ? 'Tour finished' : 'Tour skipped'" },
    content: '<div class="tour-demo"><span class="tour-demo-logo">◆</span><span class="tour-demo-search">Search…</span><button class="tour-demo-new" type="button">+ New</button><span class="tour-demo-avatar">ZN</span></div>',
  },
})
