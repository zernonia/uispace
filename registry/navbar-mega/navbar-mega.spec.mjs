import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'NavbarMega',
  slug: 'navbar-mega',
  block: 'Navbar',
  description: 'A navigation bar whose menus share one panel: moving between them slides the content and resizes the panel; on narrow screens it folds into a menu button.',
  controller: { create: 'createNavbarMega', from: '@uispace/core/blocks/navbar-mega', types: ['MegaMenu'] },
  props: [
    { name: 'brand', type: 'string', sync: 'setBrand' },
    { name: 'menus', type: 'MegaMenu[]', sync: 'setMenus' },
    { name: 'links', type: 'string[]', sync: 'setLinks', optional: true },
    { name: 'cta', type: 'string', sync: 'setCta', optional: true },
  ],
  events: [{ name: 'navigate', type: '{ id: string }', option: 'onNavigate' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      show: 'Open a menu’s panel: pass the menu id.',
      toggle: 'Open a menu’s panel, or close it: pass the menu id.',
      menu: 'Open or close the whole menu (narrow screens).',
      navigate: 'Follow a link: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'navbar-mega', 'data-block': '', ref: 'root', ':data-open': "state.open ? '' : undefined", ':data-mobile': "state.mobile ? '' : undefined" }, [
    el('nav', { 'data-slot': 'navbar-mega-bar', 'aria-label': 'Main', '@pointerleave': 'controller.leave()' }, [
      el('button', { type: 'button', 'data-slot': 'navbar-mega-brand', "@click": "controller.navigate('home')" }, [el('i', { 'aria-hidden': 'true' }, [text('state.mark')]), text('state.brand')]),
      el('ul', { 'data-slot': 'navbar-mega-menus' }, [
        each('m', 'state.menus', 'm.id', el('li', {}, [
          el('button', { type: 'button', 'data-slot': 'navbar-mega-trigger', ':aria-expanded': "m.on ? 'true' : 'false'", '@pointerenter': 'controller.show(m.id)', '@click': 'controller.toggle(m.id)' }, [text('m.label'), el('i', { 'aria-hidden': 'true' })]),
        ])),
        each('l', 'state.links', 'l.id', el('li', {}, [el('button', { type: 'button', 'data-slot': 'navbar-mega-trigger', '@pointerenter': 'controller.leave()', '@click': 'controller.navigate(l.t)' }, [text('l.t')])])),
      ]),
      el('div', { 'data-slot': 'navbar-mega-end' }, [
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', 'data-size': 'sm', "@click": "controller.navigate('sign-in')" }, ['Sign in']),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'sm', "@click": "controller.navigate('start')" }, [text('state.cta')]),
        el('button', { type: 'button', 'data-slot': 'navbar-mega-burger', 'aria-label': 'Menu', ':aria-expanded': "state.mobile ? 'true' : 'false'", '@click': 'controller.menu()' }, [el('i'), el('i')]),
      ]),
      el('div', { 'data-slot': 'navbar-mega-panel', role: 'presentation', '@pointerenter': 'controller.stay()' }, [
        each('p', 'state.panel', 'p.id', el('div', { 'data-slot': 'navbar-mega-content', ':data-dir': 'state.dir', role: 'region', ':aria-label': 'p.label' }, [
          each('x', 'p.items', 'x.id', el('button', { type: 'button', 'data-slot': 'navbar-mega-item', '--hue': 'x.hue', '--j': 'x.j', '@click': 'controller.navigate(x.id)' }, [
            el('i', { 'aria-hidden': 'true' }), el('span', {}, [el('b', {}, [text('x.title')]), el('small', {}, [text('x.text')])]),
          ])),
        ])),
      ]),
    ]),
    when('state.mobile', el('div', { 'data-slot': 'navbar-mega-sheet' }, [
      each('m', 'state.menus', 'm.id', el('div', {}, [
        el('h3', {}, [text('m.label')]),
        each('x', 'm.items', 'x.id', el('button', { type: 'button', '@click': 'controller.navigate(x.id)' }, [text('x.title')])),
      ])),
      el('div', {}, [each('l', 'state.links', 'l.id', el('button', { type: 'button', '@click': 'controller.navigate(l.t)' }, [text('l.t')]))]),
    ])),
    el('div', { 'data-slot': 'navbar-mega-page', 'aria-hidden': 'true' }, [el('i'), el('i'), el('i')]),
  ]),
  demo: { imports: ['megaMenus'], props: { brand: "'uispace'", menus: 'megaMenus', links: "['Pricing', 'Blog']", cta: "'Get started'" }, events: { navigate: '`Go to ${e.id}`' } },
})
