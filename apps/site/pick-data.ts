// The demos' sample data is a few long files (animated/items*.ts, maps-data.ts) that every demo
// imports from: one chunk of 95 kB gzipped on every component page. In the site's build, a demo's
// import becomes a module of its own holding only the names it asks for, and what those need.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'
import type { Plugin } from 'vite'

type Statement = { text: string; needs: Set<string> }
type Source = { file: string; by: Map<string, Statement>; order: Statement[] }

function read(file: string): Source {
  const text = readFileSync(file, 'utf8')
  const tree = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true)
  const by = new Map<string, Statement>(), order: Statement[] = []
  for (const s of tree.statements) {
    if (ts.isImportDeclaration(s)) {
      const clause = s.importClause
      if (!clause || clause.isTypeOnly) continue
      const from = s.moduleSpecifier.getText()
      const add = (name: string, how: string) => { const one = { text: `import ${how} from ${from}`, needs: new Set<string>() }; by.set(name, one); order.push(one) }
      if (clause.name) add(clause.name.text, clause.name.text)
      if (clause.namedBindings && ts.isNamedImports(clause.namedBindings)) for (const e of clause.namedBindings.elements) if (!e.isTypeOnly) add(e.name.text, `{ ${e.getText()} }`)
      continue
    }
    // `export *` joins the files (SOURCES has them all), and types are gone by the time it runs.
    if (ts.isExportDeclaration(s) || ts.isInterfaceDeclaration(s) || ts.isTypeAliasDeclaration(s)) continue
    const needs = new Set<string>()
    const look = (n: ts.Node) => { if (ts.isIdentifier(n)) needs.add(n.text); ts.forEachChild(n, look) }
    look(s)
    const one = { text: s.getText(), needs }
    order.push(one)
    const name = (n: ts.BindingName) => { if (ts.isIdentifier(n)) by.set(n.text, one); else for (const e of n.elements) if (ts.isBindingElement(e)) name(e.name) }
    if (ts.isVariableStatement(s)) for (const d of s.declarationList.declarations) name(d.name)
    else if ((ts.isFunctionDeclaration(s) || ts.isClassDeclaration(s)) && s.name) by.set(s.name.text, one)
    else throw new Error(`pick-data: a statement with no name in ${file}: ${one.text.slice(0, 80)}`)
  }
  return { file, by, order }
}

export function pickData(dir: string): Plugin {
  const FILES = ['items.ts', 'maps-data.ts', 'items-next.ts', 'items-work.ts', 'items-craft.ts', 'items-media.ts', 'items-sidebar.ts']
  let sources: Source[] | undefined
  const DEMO = new RegExp(`^${dir.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(react|vue|svelte|solid|angular|web)/[\\w-]+\\.(tsx|vue|svelte|ts)$`)
  return {
    name: 'uispace-pick-data',
    enforce: 'pre',
    apply: 'build',
    transform(code, id) {
      if (!DEMO.test(id)) return null
      const out = code.replace(/import \{([^}]*)\} from '\.\.\/items'/g, (whole, names: string) => {
        const list = names.split(',').map((n) => n.trim()).filter((n) => n && !n.startsWith('type ')).map((n) => n.split(' as ')[0].trim()).sort()
        return list.length ? `import {${names}} from '../picked.${list.join('.')}.js'` : whole
      })
      return out === code ? null : { code: out, map: null }
    },
    resolveId: (id) => (/^\.\.\/picked\./.test(id) ? join(dir, id.slice(3)) : null),
    load(id) {
      const m = /^(.*)\/picked\.([\w$.]+)\.js$/.exec(id)
      if (!m) return null
      sources ??= FILES.map((f) => read(join(m[1], f)))
      const used = new Set<Statement>()
      const take = (name: string, from: Source[]) => {
        const s = from.find((x) => x.by.has(name))?.by.get(name)
        if (!s || used.has(s)) return !!s
        used.add(s)
        const home = sources!.find((x) => x.order.includes(s))!
        for (const n of s.needs) take(n, [home, ...sources!])
        return true
      }
      for (const n of m[2].split('.')) if (!take(n, sources)) throw new Error(`pick-data: ${n} is in none of ${FILES.join(', ')}`)
      const code = [...new Set(sources.flatMap((s) => s.order).filter((s) => used.has(s)).map((s) => s.text))].join('\n')
      return ts.transpile(code, { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, verbatimModuleSyntax: true })
    },
  }
}
