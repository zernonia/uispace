// The product window shared by hero-product and features-showcase: browser chrome, a sidebar
// and a screen with optional stats and a table. `a` is the expression for an appView().
import { el, text, each, when } from './spec.mjs'

export const appWindow = (a, extra = {}) =>
  el('div', { 'data-slot': 'app-window', 'aria-hidden': 'true', ...extra }, [
    el('div', { 'data-slot': 'app-chrome' }, [el('i'), el('i'), el('i'), when(`${a}.url`, el('span', { 'data-slot': 'app-url' }, [text(`${a}.url`)]))]),
    el('div', { 'data-slot': 'app-body' }, [
      el('div', { 'data-slot': 'app-side' }, [
        el('div', { 'data-slot': 'app-brand' }, [el('b', {}, [text(`${a}.mark`)]), el('span', {}, [text(`${a}.name`)])]),
        each('nv', `${a}.nav`, 'nv.id', el('span', { 'data-slot': 'app-nav', ':data-active': "nv.active ? '' : undefined" }, [text('nv.label')])),
      ]),
      el('div', { 'data-slot': 'app-main' }, [
        el('div', { 'data-slot': 'app-head' }, [el('strong', {}, [text(`${a}.heading`)]), when(`${a}.action`, el('span', { 'data-slot': 'app-action' }, [text(`${a}.action`)]))]),
        when(`${a}.hasStats`, el('div', { 'data-slot': 'app-stats' }, [
          each('st', `${a}.stats`, 'st.id', el('div', { 'data-slot': 'app-stat', '--i': 'st.index' }, [el('small', {}, [text('st.label')]), el('b', {}, [text('st.value')]), when('st.delta', el('em', {}, [text('st.delta')]))])),
        ])),
        el('div', { 'data-slot': 'app-table' }, [
          el('div', { 'data-slot': 'app-row', 'data-head': '' }, [each('co', `${a}.columns`, 'co.id', el('span', {}, [text('co.label')]))]),
          each('rw', `${a}.rows`, 'rw.id', el('div', { 'data-slot': 'app-row', '--i': 'rw.index' }, [
            el('span', { 'data-slot': 'app-lead' }, [el('i', {}, [text('rw.avatar')]), text('rw.lead')]),
            each('ce', 'rw.cells', 'ce.id', el('span', {}, [text('ce.text')])),
            when('rw.status', el('span', {}, [el('em', { 'data-slot': 'app-status', ':data-tone': 'rw.tone' }, [text('rw.status')])])),
          ])),
        ]),
      ]),
    ]),
  ])
