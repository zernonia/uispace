import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ChangelogTimeline',
  slug: 'changelog-timeline',
  block: 'Changelog',
  description: 'Releases on a timeline whose line fills as you scroll down it, lighting each release as it passes; older ones load in below.',
  controller: { create: 'createChangelogTimeline', from: '@uispace/core/blocks/changelog-timeline', types: ['Release'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'items', type: 'Release[]', sync: 'setItems' },
    // How many releases show before "Show older releases".
    { name: 'limit', type: 'number', sync: 'setLimit', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      more: 'Load older releases.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'changelog-timeline', 'data-block': '', ref: 'root', '--progress': 'state.progress' }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.title')]), el('p', {}, [text('state.subtitle')])]),
    el('ol', { 'data-slot': 'changelog-timeline-list' }, [
      each('e', 'state.entries', 'e.id', el('li', { 'data-slot': 'changelog-timeline-entry', ':data-id': 'e.id', ':data-passed': "e.passed ? '' : undefined" }, [
        el('div', { 'data-slot': 'changelog-timeline-when' }, [el('time', { ':datetime': 'e.date' }, [text('e.when')])]),
        el('span', { 'data-slot': 'changelog-timeline-dot', 'aria-hidden': 'true' }),
        el('div', { 'data-slot': 'changelog-timeline-body' }, [
          el('p', { 'data-slot': 'changelog-timeline-tags' }, [el('span', { 'data-slot': 'changelog-timeline-version' }, [text('e.version')]), el('span', { 'data-slot': 'changelog-timeline-tag', ':data-tag': 'e.tag' }, [text('e.tag')])]),
          el('h3', {}, [text('e.title')]),
          el('ul', {}, [each('c', 'e.changes', 'c.id', el('li', {}, [text('c.text')]))]),
        ]),
      ])),
    ]),
    when('state.more', el('div', { 'data-slot': 'changelog-timeline-more' }, [el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': 'controller.more()' }, [text('state.rest')])])),
  ]),
  demo: { imports: ['releases'], props: { title: "'Changelog'", subtitle: "'New components, fixes and improvements, every week.'", items: 'releases' } },
})
