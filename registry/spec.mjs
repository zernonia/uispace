// The component spec format: one framework-neutral description per component,
// turned into React, Vue, Svelte, Solid, Angular and Web Components files by scripts/generate.mjs.
//
// A spec names its core controller (all behaviour lives in @uiverse/core), its props and
// events, and a template built from the helpers below. Template expressions are plain
// JavaScript that may read `state` (the controller's current snapshot), call `controller`
// methods, and use loop variables.
//
//   el(tag, props, children)     props: 'name' static attribute, ':name' bound attribute,
//                                '@event' handler, '--var' bound CSS variable, ref: 'name'
//   text(expr)                   bound text
//   each(item, list, key, el)    keyed list; the body must be a single element
//   when(cond, then, otherwise)  conditional
//   slot(name, arg, fallback)    a place the user can fill (render prop, scoped slot, snippet,
//                                ng-template, or render callback); `arg` is passed to it

export const el = (tag, props = {}, children = []) => ({ t: 'el', tag, props, children: [].concat(children) })
export const text = (expr) => ({ t: 'text', expr })
export const each = (item, list, key, body) => ({ t: 'each', item, list, key, body })
export const when = (cond, then, otherwise = []) => ({ t: 'if', cond, then: [].concat(then), else: [].concat(otherwise) })
export const slot = (name, arg, fallback = []) => ({ t: 'slot', name, arg, fallback: [].concat(fallback) })
/** Another uiverse component inside this one: `use(AreaChartSpec, { ':data': 'state.rows' })`. */
export const use = (component, props = {}) => ({ t: 'use', component, props })

/**
 * @param {{
 *   name: string, slug: string, description: string,
 *   controller: { create: string, from: string, types: string[] },
 *   props: { name: string, type: string, sync: string }[],
 *   events: { name: string, type: string, option: string }[],
 *   slots: { name: string, arg?: { name: string, type: string } }[],
 *   mount: string,
 *   template: object,
 * }} spec
 */
export const defineComponent = (spec) => spec
