import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'BrowserTabs',
  slug: 'browser-tabs',
  description: 'A browser’s tab strip: tabs squeeze in and out as they open and close, the active one joins the toolbar below, and the address follows it.',
  controller: { create: 'createBrowserTabs', from: '@uiverse/core/browser-tabs', types: ['BrowserTab'] },
  props: [{ name: 'tabs', type: 'BrowserTab[]', sync: 'setTabs' }],
  events: [{ name: 'select', type: '{ id: string }', option: 'onSelect' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'browser-tabs', ref: 'root' }, [
    el('div', { 'data-slot': 'browser-tabs-strip', role: 'tablist', 'aria-label': 'Tabs' }, [
      el('span', { 'data-slot': 'browser-tabs-lights', 'aria-hidden': 'true' }, [el('i'), el('i'), el('i')]),
      each('t', 'state.tabs', 't.id', el('div', { 'data-slot': 'browser-tabs-tab', ':data-active': "t.on ? '' : undefined", '--hue': 't.hue', '--i': 't.i' }, [
        el('button', { type: 'button', role: 'tab', ':aria-selected': "t.on ? 'true' : 'false'", '@click': 'controller.select(t.id)' }, [el('span', { 'data-slot': 'browser-tabs-icon', 'aria-hidden': 'true' }, [text('t.initial')]), el('span', { 'data-slot': 'browser-tabs-title' }, [text('t.title')])]),
        el('button', { type: 'button', 'data-slot': 'browser-tabs-close', ':aria-label': 't.closeLabel', '@click': 'controller.close(t.id)' }, ['×']),
      ])),
      el('button', { type: 'button', 'data-slot': 'browser-tabs-new', 'aria-label': 'New tab', '@click': 'controller.open()' }, ['+']),
    ]),
    el('div', { 'data-slot': 'browser-tabs-bar' }, [el('span', { 'data-slot': 'browser-tabs-url' }, [text('state.url')])]),
    el('div', { 'data-slot': 'browser-tabs-page', role: 'tabpanel' }, [when('state.empty', el('p', {}, ['No tabs open. Press + for one.']), el('p', {}, [el('b', {}, [text('state.title')])]))]),
  ]),
  demo: { imports: ['browserTabs'], props: { tabs: 'browserTabs' }, events: { select: '`Switched to ${e.id}`' } },
})
