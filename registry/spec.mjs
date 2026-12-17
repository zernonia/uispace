// The component spec format: one framework-neutral description per component,
// turned into React, Vue, Svelte, Solid, Angular and Web Components files by scripts/generate.mjs.
//
// A spec names its core controller (all behaviour lives in @uispace/core), its props and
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
/** Another uispace component inside this one: `use(AreaChartSpec, { ':data': 'state.rows' })`. */
export const use = (component, props = {}) => ({ t: 'use', component, props })
/**
 * A UI SDK primitive part, so focus, keyboard and ARIA come from the primitive rather than being
 * rebuilt: `prim('PopoverContent', { 'data-part': 'x-picker', side: 'top' }, [...])`. It keeps the
 * theme's look for that primitive (a radio group can take a `data-variant`), and the component's
 * CSS adds only what differs, found by `data-part` (UI SDK owns the part's `data-slot`). camelCase
 * keys are the primitive's own props (`side`, `value`, `loop`); keys with a dash, and plain HTML
 * attributes, go on the element. Events hand over the new value as `$value`:
 * `'@openChange': 'controller.setOpen($value)'`. The parts the generator knows are in PRIMS
 * (scripts/generate.mjs).
 */
export const prim = (name, props = {}, children = []) => ({ t: 'prim', name, props, children: [].concat(children) })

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
