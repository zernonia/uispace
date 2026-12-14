import { defineComponent, el, text, when } from '../spec.mjs'

export default defineComponent({
  name: 'BannerAnnouncement',
  slug: 'banner-announcement',
  block: 'Banner',
  description: 'An announcement bar for the top of a page: a tag with a sheen, a line and a link; closing it folds the bar away.',
  controller: { create: 'createBannerAnnouncement', from: '@uispace/core/blocks/banner-announcement', types: [] },
  props: [
    { name: 'tag', type: 'string', sync: 'setTag', optional: true },
    { name: 'text', type: 'string', sync: 'setText' },
    { name: 'link', type: 'string', sync: 'setLink', optional: true },
    // Hide the close button.
    { name: 'persistent', type: 'boolean', sync: 'setPersistent', optional: true },
  ],
  events: [
    { name: 'action', type: '{ link: string }', option: 'onAction' },
    { name: 'dismiss', type: '{ text: string }', option: 'onDismiss' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      act: 'Follow the banner’s link.',
      dismiss: 'Close the banner.',
      show: 'Bring a closed banner back.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'banner-announcement', 'data-block': '', ref: 'root', 'aria-label': 'Announcement', ':data-closing': "state.closing ? '' : undefined", ':data-closed': "state.closed ? '' : undefined" }, [
    when('!state.closed', el('div', { 'data-slot': 'banner-announcement-fold' }, [
      el('div', { 'data-slot': 'banner-announcement-bar' }, [
        when('state.tag', el('span', { 'data-slot': 'banner-announcement-tag' }, [text('state.tag')])),
        el('p', {}, [text('state.text')]),
        when('state.link', el('button', { type: 'button', 'data-slot': 'banner-announcement-link', '@click': 'controller.act()' }, [text('state.link'), el('span', { 'aria-hidden': 'true' }, [' →'])])),
        when('!state.persistent', el('button', { type: 'button', 'data-slot': 'banner-announcement-close', 'aria-label': 'Dismiss announcement', '@click': 'controller.dismiss()' }, [
          el('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'aria-hidden': 'true' }, [el('path', { d: 'M18 6 6 18M6 6l12 12' })]),
        ])),
      ]),
    ])),
    when('state.closed', el('p', { 'data-slot': 'banner-announcement-gone', role: 'status' }, ['Announcement dismissed. ', el('button', { type: 'button', '@click': 'controller.show()' }, ['Show it again'])])),
  ]),
  demo: { props: { tag: "'New'", text: "'Twenty new blocks just landed, from pricing sliders to cookie notices.'", link: "'See what’s new'" }, events: { action: "'Opened the announcement'", dismiss: "'Dismissed'" } },
})
