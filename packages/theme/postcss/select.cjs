// @ts-check
// Which selectors a project could use. A selector needs every class, id and data-slot it names;
// states, elements and other attributes never drop it. One too many costs a few bytes, one too
// few is a component that looks wrong. Also used by the site (apps/site/page-css.ts).

/** @typedef {{ all: string[], any: Need[][] }} Need A branch of a selector: the names it needs, and lists of which any one branch will do. */

/** @param {string} s @param {string} by */
const splitTop = (s, by) => {
  const out = []
  let depth = 0, quote = '', from = 0
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (quote) { if (c === '\\') i++; else if (c === quote) quote = '' }
    else if (c === '"' || c === "'") quote = c
    else if (c === '\\') i++
    else if (c === '(' || c === '[') depth++
    else if (c === ')' || c === ']') depth--
    else if (c === by && !depth) { out.push(s.slice(from, i)); from = i + 1 }
  }
  out.push(s.slice(from))
  return out
}
/** @param {string} s @param {number} open */
const closing = (s, open) => {
  let depth = 0, quote = ''
  for (let i = open; i < s.length; i++) {
    const c = s[i]
    if (quote) { if (c === '\\') i++; else if (c === quote) quote = '' }
    else if (c === '"' || c === "'") quote = c
    else if (c === '(') depth++
    else if (c === ')' && !--depth) return i
  }
  return s.length
}
const NAMED = /^\[data-(?:slot|part|block|page)(=|\^=|~=)["']?([\w-]+)["']?(?:\s*[is])?\]/
/** @param {string} s @returns {Need} */
function branch(s) {
  /** @type {Need} */
  const need = { all: [], any: [] }
  for (let i = 0; i < s.length; ) {
    const rest = s.slice(i)
    const fn = /^:(is|where|has|not|host|host-context|nth-child|nth-last-child|[\w-]+)\(/.exec(rest)
    if (fn) {
      const end = closing(s, i + fn[0].length - 1)
      if (fn[1] === 'is' || fn[1] === 'where' || fn[1] === 'has') need.any.push(list(s.slice(i + fn[0].length, end)))
      i = end + 1
      continue
    }
    const attr = NAMED.exec(rest)
    if (attr) { if (attr[1] !== '^=') need.all.push(attr[2]); i += attr[0].length; continue }
    // The loaders are one component with a name each.
    if (rest.startsWith('[data-loader')) need.all.push('data-loader')
    if (s[i] === '[') { i += rest.indexOf(']') + 1 || rest.length; continue }
    const name = /^[.#]((?:[\w-]|\\.)+)/.exec(rest)
    if (name) { need.all.push(name[1].replace(/\\/g, '')); i += name[0].length; continue }
    i++
  }
  return need
}
/** @param {string} s */
const list = (s) => splitTop(s, ',').map(branch)

/** Roughly how much a selector weighs, enough to tell equal branches from unequal ones. @param {string} s @returns {number} */
const weight = (s) => {
  let w = 0
  for (let i = 0; i < s.length; ) {
    const rest = s.slice(i)
    const fn = /^:(?!:)([\w-]+)\(/.exec(rest)
    if (fn) {
      const end = closing(s, i + fn[0].length - 1)
      if (/^(is|not|has)$/.test(fn[1])) w += Math.max(...splitTop(s.slice(i + fn[0].length, end), ',').map(weight))
      else if (fn[1] !== 'where') w += 100
      i = end + 1
      continue
    }
    const m = /^(?:#(?:[\w-]|\\.)+|\.(?:[\w-]|\\.)+|\[(?:"[^"]*"|'[^']*'|[^\]])*\]|::?[\w-]+|[a-zA-Z][\w-]*)/.exec(rest)
    if (!m) { i++; continue }
    w += m[0][0] === '#' ? 10000 : /^::|^[a-zA-Z]/.test(m[0]) ? 1 : 100
    i += m[0].length
  }
  return w
}
/**
 * A selector without the branches a page can't match, weighing the same as before.
 * @param {string} s @param {(need: Need[]) => boolean} ok @param {boolean} [top] @returns {string}
 */
function trim(s, ok, top = true) {
  const parts = splitTop(s, ',')
  const kept = parts.filter((p) => ok([branch(p)]))
  const inner = (/** @type {string} */ p) => {
    let out = ''
    for (let i = 0; i < p.length; ) {
      const fn = /^:(is|where)\(/.exec(p.slice(i))
      if (!fn) { out += p[i++]; continue }
      const from = i + fn[0].length, end = closing(p, from - 1), was = p.slice(from, end)
      let now = trim(was, ok, false)
      // :is() weighs as much as its heaviest branch, matched or not: that one stays.
      const heavy = splitTop(was, ',').sort((a, b) => weight(b) - weight(a))[0]
      if (fn[1] === 'is' && Math.max(...splitTop(now, ',').map(weight)) < weight(heavy)) now += `,${heavy}`
      out += `${fn[0]}${now})`
      i = end + 1
    }
    return out
  }
  return (kept.length || top ? kept : parts).map(inner).join(',')
}

/** Whether any branch can match, given the names there are. @param {(name: string) => boolean} has */
const matcher = (has) => {
  /** @param {Need[]} need @returns {boolean} */
  const ok = (need) => need.some((n) => n.all.every(has) && n.any.every(ok))
  return ok
}
/** @type {Map<string, Need[]>} The theme's selectors don't change between builds. */
const read = new Map()
/** A selector as it should be kept, or null. @param {(name: string) => boolean} has */
const selectorPicker = (has) => {
  const ok = matcher(has)
  return (/** @type {string} */ selector) => {
    let need = read.get(selector)
    if (!need) read.set(selector, (need = list(selector)))
    return ok(need) ? trim(selector, ok) : null
  }
}

module.exports = { list, trim, matcher, selectorPicker }
