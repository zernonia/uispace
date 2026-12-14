import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'Navbar',
  slug: 'navbar',
  block: 'Navbar',
  description: 'Brand, links and a call to action; a soft pill follows the pointer across the links, and on narrow screens a menu button opens them.',
  controller: { create: 'createNavbar', from: '@uispace/core/blocks/navbar', types: ['NavLink'] },
  props: [
    { name: 'brand', type: 'string', sync: 'setBrand' },
    { name: 'links', type: 'NavLink[]', sync: 'setLinks' },
    { name: 'cta', type: 'string', sync: 'setCta', optional: true },
    // The current page's link id.
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
  ],
  events: [{ name: 'navigate', type: '{ id: string }', option: 'onNavigate' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      go: 'Follow a link: pass its id.',
      toggleMenu: 'Open or close the menu (narrow screens).',
    },
  },
  mount: 'root',
  template: el('header', { 'data-slot': 'navbar', 'data-block': '', ref: 'root', ':data-open': "state.open ? '' : undefined" }, [
    el('div', { 'data-slot': 'navbar-bar' }, [
      el('span', { 'data-slot': 'navbar-brand' }, [el('i', { 'aria-hidden': 'true' }), text('state.brand')]),
      el('nav', { 'data-slot': 'navbar-nav', 'aria-label': 'Main' }, [
        el('ul', { 'data-slot': 'navbar-links' }, [
          el('li', { 'data-slot': 'navbar-hover', 'aria-hidden': 'true' }),
          each('l', 'state.links', 'l.id', el('li', {}, [
            el('button', { type: 'button', 'data-slot': 'navbar-link', ':aria-current': "l.active ? 'page' : undefined", '@click': 'controller.go(l.id)' }, [text('l.label')]),
          ])),
        ]),
      ]),
      el('div', { 'data-slot': 'navbar-end' }, [
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'sm' }, [text('state.cta')]),
        el('button', { type: 'button', 'data-slot': 'navbar-burger', ':aria-expanded': "state.open ? 'true' : 'false'", 'aria-label': 'Menu', '@click': 'controller.toggleMenu()' }, [el('i'), el('i')]),
      ]),
    ]),
  ]),
  demo: { imports: ['navLinks'], props: { brand: "'Northwind'", links: 'navLinks', value: "'product'", cta: "'Get started'" }, events: { navigate: '`Went to ${e.id}`' } },
})
