// @uispace/theme as it is published: the styles in packages/theme/src, kept inside uispace's own
// components. Other libraries name their parts with data-slot too, and some share our --ui-*
// variables, so plain selectors would restyle them. Every generated component carries `data-us` on
// its root (and on what it opens elsewhere in the page); here every selector also asks to be in
// one, at no extra specificity, and the tokens are set there instead of on the page. (`@scope`
// would read better, but a plain selector in it never matches the scope's own root.)
//
//   node scripts/scope-theme.mjs   → packages/theme/dist/index.css (part of `pnpm build`)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import postcss from 'postcss'

const ROOT = new URL('..', import.meta.url).pathname, THEME = join(ROOT, 'packages/theme')
const require = createRequire(join(THEME, 'package.json'))
const INSIDE = ':where([data-us],[data-us] *)'
// Only the outermost: one inside another keeps whatever the outer one was given.
const TOP = '[data-us]:not([data-us] *)'

const read = (file) => {
  const css = postcss.parse(readFileSync(file, 'utf8'), { from: file })
  css.walkAtRules('import', (at) => {
    const [, id, layer] = at.params.match(/^["']([^"']+)["'](?:\s+layer\(([^)]+)\))?$/)
    const { nodes } = read(id.startsWith('.') ? join(dirname(file), id) : require.resolve(id))
    at.replaceWith(layer ? postcss.atRule({ name: 'layer', params: layer, nodes }) : nodes)
  })
  return css
}
const css = read(join(THEME, 'src/index.css'))
css.walkComments((c) => { c.remove() })

const outside = postcss.root()
css.walkAtRules(/^(keyframes|property|font-face)$/, (at) => {
  const path = []
  for (let up = at.parent; up; up = up.parent) if (up.type === 'atrule' && up.name === 'layer') path.unshift(up.params)
  // A keyframes rule keeps its layer; @property has none.
  outside.append(path.length && at.name === 'keyframes' ? postcss.atRule({ name: 'layer', params: path.join('.'), nodes: [at.clone()] }) : at.clone())
  at.remove()
})
css.walkRules((rule) => {
  if (!/:root|:host/.test(rule.selector)) return
  rule.selector = rule.selector.replace(/:root\s*,\s*:host/g, TOP).replace(/:root|:host/g, TOP)
  // The page decides between light and dark; a pinned part still has its own rule.
  rule.each((d) => { if (d.type === 'decl' && (d.prop === 'color-scheme' || d.prop.startsWith('--lightningcss-'))) d.remove() })
})
/** The condition goes on the element styled: after its last part, before any ::pseudo-element. */
const inside = (selector) => {
  let depth = 0, quote = '', at = selector.length
  for (let i = 0; i < selector.length; i++) {
    const c = selector[i]
    if (quote) { if (c === quote) quote = '' } else if (c === '"' || c === "'") quote = c
    else if (c === '(' || c === '[') depth++
    else if (c === ')' || c === ']') depth--
    else if (!depth && c === ':' && selector[i + 1] === ':') { at = i; break }
  }
  return selector.slice(0, at) + INSIDE + selector.slice(at)
}
css.walkRules((rule) => {
  // A nested rule follows its parent, which has the condition already.
  for (let up = rule.parent; up; up = up.parent) if (up.type === 'rule') return
  if (!rule.selector.includes(TOP)) rule.selectors = rule.selectors.map(inside)
})
css.each((node) => { if (node.type !== 'atrule' || node.name !== 'layer') throw new Error(`scope-theme: a rule outside a layer: ${node.toString().slice(0, 120)}`) })

// The page decides between light and dark. Most apps and libraries say so with a class or an
// attribute rather than with color-scheme: follow the ones there are (Quasar's and Carbon's too).
const dark = ':where(.dark, [data-theme="dark"], [data-mode="dark"], .body--dark, .cds--g90, .cds--g100, [data-carbon-theme="g90"], [data-carbon-theme="g100"])'
const light = ':where(.light, [data-theme="light"], [data-mode="light"])'
// A part of the page pinned with data-us-scheme keeps its scheme, whatever the page says.
const FREE = '[data-us]:not([data-us-scheme], [data-us-scheme] *)'
const LIGHT = '--lightningcss-light: initial; --lightningcss-dark: ;', DARK = '--lightningcss-light: ; --lightningcss-dark: initial;'

// A page-wide reset that is in no layer (Bootstrap, Bulma, Quasar, Carbon, Vite's starter CSS…)
// beats every layer. This puts the theme back over it, on uispace's own parts: `revert-layer` means
// "what the layers say". Its weight is four type selectors: over `p` and `button`, under any class
// or attribute, so a class of yours still wins. What you pass in is yours: an element with a class
// that isn't one of our parts, and everything in it, is left alone.
const YOURS = '[data-us] [class]:not([data-slot], [data-part], [data-us])'
const OURS = `:where([data-us]:not(html, body), [data-us]:not(html, body) :is([data-slot], [data-part], :not([class])):not(${YOURS} *))`
const RESET = ['margin', 'padding', 'border', 'border-radius', 'background', 'color', 'font', 'letter-spacing', 'text-align', 'text-transform', 'text-decoration', 'text-wrap', 'white-space', 'list-style', 'display', 'width', 'height', 'min-width', 'min-height', 'max-width', 'gap', 'align-items', 'justify-content', 'vertical-align', 'box-shadow', 'cursor', 'user-select', 'appearance', 'opacity', 'outline']

const head = `/* @uispace/theme: uispace's look, inside elements with data-us (every uispace component has it; put it on <html> for the whole page). Generated by scripts/scope-theme.mjs. */
/* The first names are where other libraries keep their resets (Tailwind, Chakra UI, Panda, UnoCSS, Vuetify): under uispace, whichever loads first. */
@layer properties, reset, theme, base, vuetify-core, wa-native, wa-base, uispace-helpers, ui-sdk, uispace;
@layer ui-sdk {
  :where(:root) { ${LIGHT} }
  :where(html[data-us]) { color-scheme: light dark; }
  @media (prefers-color-scheme: dark) { :where(html[data-us]) { ${DARK} } }
  ${light} { ${LIGHT} }
  ${dark} { ${DARK} }
  :where([data-us-scheme="light"]) { ${LIGHT} }
  :where([data-us-scheme="dark"]) { ${DARK} }
  :where(${light}:where(html[data-us]), ${light} ${FREE}, [data-us-scheme] ${light} [data-us]) { color-scheme: light; }
  :where(${dark}:where(html[data-us]), ${dark} ${FREE}, [data-us-scheme] ${dark} [data-us]) { color-scheme: dark; }
}
`
const guard = `${OURS}:is(*, a b c d) { ${RESET.map((p) => `${p}: revert-layer;`).join(' ')} }`
mkdirSync(join(THEME, 'dist'), { recursive: true })
const out = `${head}${outside.toString()}\n${css.toString()}\n${guard}\n`
postcss.parse(out)
writeFileSync(join(THEME, 'dist/index.css'), out)
console.log(`theme: ${(out.length / 1024).toFixed(0)} KB`)
