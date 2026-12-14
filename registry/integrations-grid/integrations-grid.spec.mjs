import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'IntegrationsGrid',
  slug: 'integrations-grid',
  block: 'Integrations',
  description: 'A searchable grid of integrations filtered by category; each Connect button turns into a ticked "Connected".',
  controller: { create: 'createIntegrationsGrid', from: '@uispace/core/blocks/integrations-grid', types: ['Integration'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'items', type: 'Integration[]', sync: 'setItems' },
  ],
  events: [{ name: 'connect', type: '{ id: string; connected: boolean }', option: 'onConnect' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      filter: 'Show one category: pass its name as on the chip.',
      toggle: 'Connect or disconnect an integration: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'integrations-grid', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.title')]), el('p', {}, [text('state.subtitle')])]),
    el('div', { 'data-slot': 'integrations-grid-toolbar' }, [
      el('div', { 'data-slot': 'integrations-grid-field' }, [
        el('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'aria-hidden': 'true' }, [el('circle', { cx: '11', cy: '11', r: '7' }), el('path', { d: 'm20 20-3.5-3.5' })]),
        el('input', { type: 'search', 'data-slot': 'integrations-grid-search', 'aria-label': 'Search integrations', placeholder: 'Search integrations', autocomplete: 'off' }),
      ]),
      el('div', { 'data-slot': 'integrations-grid-chips', role: 'group', 'aria-label': 'Categories' }, [
        each('c', 'state.chips', 'c.id', el('button', { type: 'button', 'data-slot': 'integrations-grid-chip', ':aria-pressed': "c.on ? 'true' : 'false'", '@click': 'controller.filter(c.id)' }, [text('c.label')])),
      ]),
    ]),
    el('ul', { 'data-slot': 'integrations-grid-list' }, [
      each('i', 'state.cards', 'i.id', el('li', { 'data-slot': 'integrations-grid-card', '--i': 'i.index', '--hue': 'i.hue' }, [
        el('span', { 'data-slot': 'integrations-grid-logo', 'aria-hidden': 'true' }, [text('i.initial')]),
        el('div', { 'data-slot': 'integrations-grid-copy' }, [el('h3', {}, [text('i.name')]), el('p', { 'data-slot': 'integrations-grid-category' }, [text('i.category')]), el('p', {}, [text('i.text')])]),
        el('button', { type: 'button', 'data-slot': 'integrations-grid-connect', ':aria-pressed': "i.connected ? 'true' : 'false'", '@click': 'controller.toggle(i.id)' }, [
          el('span', {}, [text("i.connected ? 'Connected' : 'Connect'")]),
          el('span', { 'data-slot': 'sr-only' }, [text("' ' + i.name")]),
        ]),
      ])),
    ]),
    when('state.empty', el('p', { 'data-slot': 'integrations-grid-empty' }, ['No integrations match “', text('state.query'), '”.'])),
  ]),
  demo: { imports: ['integrations'], props: { title: "'Works with your stack'", subtitle: "'Connect the tools your team already uses.'", items: 'integrations' }, events: { connect: '`${e.connected ? "Connected" : "Disconnected"} ${e.id}`' } },
})
