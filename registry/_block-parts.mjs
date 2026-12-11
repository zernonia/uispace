// Pieces the composed blocks share: the section shell, a heading, and a panel (a raised card
// with a small header) that holds one or more components.
import { el, text, when } from './spec.mjs'

/** The section: a block root with the reveal flag. */
export const section = (slug, children, props = {}) =>
  el('section', { 'data-slot': slug, 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined", ...props }, children)

/** The block's heading and the line under it; hidden when the heading is empty. */
export const head = () =>
  when('state.heading', el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.heading')]), el('p', {}, [text('state.subheading')])]))

/** A raised card with a header: a title and, optionally, a note or controls on the right. */
export const panel = (name, title, children, { aside = [], props = {} } = {}) =>
  el('article', { 'data-slot': 'block-panel', 'data-panel': name, ...props }, [
    el('header', { 'data-slot': 'block-panel-head' }, [el('h3', {}, typeof title === 'string' ? [title] : [title]), ...[].concat(aside)]),
    ...[].concat(children),
  ])
