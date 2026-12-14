import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import RadialMenu from '../radial-menu/radial-menu.spec.mjs'
import Dock from '../dock/dock.spec.mjs'

export default defineComponent({
  name: 'AppLauncher',
  slug: 'app-launcher',
  block: 'Application',
  description: 'A desktop: apps in a dock open their window, and a radial menu holds quick actions.',
  controller: { create: 'createAppLauncher', from: '@uispace/core/blocks/app-launcher', types: ['DockItem', 'RadialItem'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'apps', type: 'DockItem[]', sync: 'setApps' },
    { name: 'actions', type: 'RadialItem[]', sync: 'setActions' },
  ],
  events: [
    { name: 'open', type: '{ id: string }', option: 'onOpen' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      open: 'Open an app window: pass the app id.',
      close: 'Close the open window.',
      action: 'Run a quick action from the radial menu: pass its label.',
    },
  },
  mount: 'root',
  template: section('app-launcher', [
    head(),
    el('div', { 'data-slot': 'app-launcher-desk' }, [
      when('state.open', el('div', { 'data-slot': 'app-launcher-window', '--app': 'state.color', role: 'dialog', ':aria-label': 'state.title' }, [
        el('header', {}, [el('button', { type: 'button', 'aria-label': 'Close', '@click': 'controller.close()' }), el('i'), el('i'), el('b', {}, [text('state.title')])]),
        el('div', {}, [el('span', { 'aria-hidden': 'true' }, [text('state.icon')]), el('p', {}, [text('state.title'), ' is open.'])]),
      ])),
      el('div', { 'data-slot': 'app-launcher-menu' }, [use(RadialMenu, { ':items': 'state.actions', '@select': 'controller.action($event.item.label)' }), el('small', { 'aria-live': 'polite' }, [text('state.last')])]),
      use(Dock, { ':items': 'state.apps', '@select': 'controller.open($event.item.id)' }),
    ]),
  ]),
  demo: { imports: ['apps', 'actions'], props: { heading: "'Your desktop'", subheading: "'Open an app from the dock.'", apps: 'apps', actions: 'actions' }, events: { open: '`Opened ${e.id}`' } },
})
