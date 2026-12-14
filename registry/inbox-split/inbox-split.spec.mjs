import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'InboxSplit',
  slug: 'inbox-split',
  block: 'Application',
  description: 'A mail client in two panes: stars pop, archiving folds a message away, and on a narrow screen the message slides over the list.',
  controller: { create: 'createInboxSplit', from: '@uispace/core/blocks/inbox-split', types: ['Mail'] },
  props: [{ name: 'mails', type: 'Mail[]', sync: 'setMails' }],
  events: [
    { name: 'archive', type: '{ id: string }', option: 'onArchive' },
    { name: 'reply', type: '{ id: string }', option: 'onReply' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      open: 'Open a message: pass its id.',
      back: 'Go back to the list (narrow screens).',
      star: 'Star or unstar a message: pass its id.',
      archive: 'Archive a message: pass its id.',
      reply: 'Start a reply to a message: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'inbox-split', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'inbox-split-app', ':data-shown': "state.shown ? '' : undefined" }, [
      el('div', { 'data-slot': 'inbox-split-list' }, [
        el('header', {}, [el('h2', {}, ['Inbox']), el('small', {}, [text('state.unread'), ' unread'])]),
        el('ul', {}, [
          each('m', 'state.mails', 'm.id', el('li', { 'data-slot': 'inbox-split-item', '--i': 'm.i', '--hue': 'm.hue', ':data-on': "m.on ? '' : undefined", ':data-unread': "m.unread ? '' : undefined" }, [
            el('button', { type: 'button', 'data-slot': 'inbox-split-open', ':aria-current': "m.on ? 'true' : undefined", '@click': 'controller.open(m.id)' }, [
              el('span', { 'data-slot': 'inbox-split-avatar', 'aria-hidden': 'true' }, [when('m.avatar', el('img', { 'data-slot': 'inbox-split-image', ':src': 'm.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('m.initials')]),
              el('span', { 'data-slot': 'inbox-split-text' }, [
                el('span', {}, [el('b', {}, [text('m.from')]), el('small', {}, [text('m.time')])]),
                el('span', { 'data-slot': 'inbox-split-subject' }, [text('m.subject')]),
                el('small', {}, [text('m.preview')]),
              ]),
            ]),
            el('button', { type: 'button', 'data-slot': 'inbox-split-star', ':aria-pressed': "m.starred ? 'true' : 'false'", ':aria-label': 'm.starLabel', '@click': 'controller.star(m.id)' }),
          ])),
        ]),
        when('state.empty', el('p', { 'data-slot': 'inbox-split-zero' }, ['Inbox zero. Nice.'])),
      ]),
      el('div', { 'data-slot': 'inbox-split-pane', 'aria-live': 'polite' }, [
        each('o', 'state.open', 'o.id', el('article', { 'data-slot': 'inbox-split-message', '--hue': 'o.hue' }, [
          el('div', { 'data-slot': 'inbox-split-tools' }, [
            el('button', { type: 'button', 'data-slot': 'inbox-split-back', '@click': 'controller.back()' }, ['← Inbox']),
            el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', '@click': 'controller.archive(o.id)' }, ['Archive']),
            el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'sm', '@click': 'controller.reply(o.id)' }, ['Reply']),
          ]),
          el('h3', {}, [text('o.subject'), when('o.label', el('em', {}, [text('o.label')]))]),
          el('p', { 'data-slot': 'inbox-split-from' }, [el('span', { 'data-slot': 'inbox-split-avatar', 'aria-hidden': 'true' }, [when('o.avatar', el('img', { 'data-slot': 'inbox-split-image', ':src': 'o.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('o.initials')]), el('span', {}, [el('b', {}, [text('o.from')]), el('small', {}, [text('o.email')])]), el('small', {}, [text('o.time')])]),
          el('div', { 'data-slot': 'inbox-split-body' }, [each('t', 'o.paragraphs', 't.id', el('p', {}, [text('t.t')]))]),
        ])),
      ]),
    ]),
  ]),
  demo: { imports: ['mails'], props: { mails: 'mails' }, events: { archive: '`Archived ${e.id}`', reply: '`Reply to ${e.id}`' } },
})
