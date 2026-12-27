// The <style> UI SDK writes at the top of the page as its elements start (they are display:
// contents, hidden parts are hidden…). Written then, it makes the browser work out every element's
// look again. It leaves one with the same id and text alone, so the build puts it in each page:
// this prints it, by loading what src/controls.ts loads in a page with nothing in it.
import { readFileSync } from 'node:fs'

const styles = []
const node = () => new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === Symbol.iterator ? [][Symbol.iterator].bind([]) : k === 'then' ? undefined : node()), apply: () => node(), construct: () => node(), set: () => true })
class Element extends EventTarget {}
const head = { querySelector: () => null, querySelectorAll: () => [], prepend: (s) => styles.push(s), append: (s) => styles.push(s) }
const document = Object.assign(new EventTarget(), { head, documentElement: node(), body: node(), readyState: 'complete', querySelector: () => null, querySelectorAll: () => [], getElementById: (id) => styles.find((s) => s.id === id) ?? null, createElement: () => ({ after: (s) => styles.push(s), setAttribute() {} }) })
const defined = new Map()
Object.assign(globalThis, { document, window: globalThis, HTMLElement: Element, Element, Node: Element, customElements: { define: (n, c) => defined.set(n, c), get: (n) => defined.get(n), whenDefined: async () => {} }, matchMedia: () => ({ matches: false, addEventListener() {} }), requestAnimationFrame: () => 0, addEventListener() {}, MutationObserver: class { observe() {} disconnect() {} }, ResizeObserver: class { observe() {} disconnect() {} } })
document.defaultView = globalThis
for (const [, id] of readFileSync(new URL('./src/controls.ts', import.meta.url), 'utf8').matchAll(/^import '([^']+)'/gm)) await import(id)
await new Promise((r) => setTimeout(r, 50))
// Core's own, written when the first part is bound.
const core = readFileSync(new URL(import.meta.resolve('@ui-sdk/core').replace(/dist\/.*/, 'dist/foundation/platform/style.js')), 'utf8')
const hidden = /var hiddenRule = '([^']+)'/.exec(core)?.[1]
console.log(JSON.stringify([...styles.map((s) => ({ id: s.id, css: s.textContent })), ...(hidden ? [{ id: 'ui-sdk-hidden', css: hidden }] : [])]))
process.exit(0)
