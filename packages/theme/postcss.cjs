// @ts-check
// Recommended with @uispace/theme: keeps the rules the project's components could use, and drops
// the rest. It finds the theme wherever it ends up (imported from CSS or JavaScript, inlined by
// Vite or by Tailwind), so the import itself stays as it is.
//
//   { "plugins": { "@uispace/theme/postcss": {} } }
//
// Rules are taken out in place: those left keep their order and their layer, so whatever won
// before still wins. What a project uses is read from its text (see scan), never from a page.
const { selectorPicker } = require('./postcss/select.cjs')
const { scan } = require('./postcss/scan.cjs')

/** On every selector of the theme, put there by scripts/scope-theme.mjs. */
const OURS = /:where\(\s*\[data-us\]\s*,\s*\[data-us\]\s+\*\s*\)/
const LAYER = /^(uispace|ui-sdk)\b/
const animations = (/** @type {string} */ value) => value.match(/[\w-]+/g) ?? []

/** @type {import('postcss').PluginCreator<import('./postcss').Options>} */
const plugin = (options = {}) => ({
  postcssPlugin: '@uispace/theme/postcss',
  // After every other plugin's Once: some of them (Tailwind's) are what brings the theme in.
  OnceExit(root, { result }) {
    /** @type {import('postcss').Rule[]} */
    const rules = []
    root.walkRules((rule) => { if (OURS.test(rule.selector)) rules.push(rule) })
    // One rule could be someone's own; the theme has thousands.
    if (rules.length < 50) return

    const used = scan(options, result.opts.from)
    for (const m of used.messages) result.messages.push({ ...m, plugin: '@uispace/theme/postcss', parent: result.opts.from })
    if (!used.owners.size) {
      result.warn(`No uispace component found in ${used.roots.join(', ')}, so the whole theme was kept. Set "content" to where your components are.`, { node: root.first ?? root })
      return
    }

    const pick = selectorPicker(used.has)
    for (const rule of rules) {
      const kept = pick(rule.selector)
      if (kept === null) rule.remove()
      else if (kept !== rule.selector) rule.selector = kept
      // Nested rules name parts too.
      if (kept !== null) rule.walkRules((inner) => {
        const k = pick(inner.selector)
        if (k === null) inner.remove()
        else if (k !== inner.selector) inner.selector = k
      })
    }

    // Animations: by name, in a variable, or named in the code.
    const played = new Set(used.played)
    let variables = ''
    root.walkDecls((d) => {
      if (/^(-webkit-)?animation(-name)?$/.test(d.prop)) for (const a of animations(d.value)) played.add(a)
      else if (d.prop.startsWith('--')) variables += `${d.value} `
    })
    for (const a of animations(variables)) played.add(a)
    root.walkAtRules(/^(layer|(-webkit-)?keyframes)$/, (at) => {
      if (at.name === 'layer' || !inLayer(at)) return
      if (!played.has(at.params) && !used.has(at.params)) at.remove()
    })
    empty(root)
  },
})
plugin.postcss = /** @type {const} */ (true)

const inLayer = (/** @type {import('postcss').Node} */ node) => {
  for (let up = node.parent; up; up = /** @type {any} */ (up).parent) {
    const at = /** @type {import('postcss').AtRule} */ (/** @type {unknown} */ (up))
    if (at.type === 'atrule' && at.name === 'layer' && LAYER.test(at.params)) return true
  }
  return false
}
/** Layers, media and container queries with nothing left in them. A layer’s name is declared at the top. */
const empty = (/** @type {import('postcss').Container} */ box) => {
  for (const n of [...(box.nodes ?? [])]) {
    const c = /** @type {import('postcss').Container} */ (n)
    if (!c.nodes || (n.type === 'atrule' && !/^(layer|media|supports|container)$/.test(n.name))) continue
    const had = c.nodes.length
    empty(c)
    if (had && !c.nodes.length && (n.type === 'atrule')) n.remove()
  }
}

module.exports = plugin
