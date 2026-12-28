import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import type { Plugin } from 'vite'

/** @lucide/angular is one file of 12 MB with every icon in it, and its classes can't be shaken
 *  out: a demo with one tick in it made the page fetch them all. Here each icon is a module of its
 *  own, cut from that file, and `import { LucideCheck } from '@lucide/angular'` asks for just it. */
export function lucideAngular(): Plugin {
  const BASE = '\0lucide-angular:base', ICON = '\0lucide-angular:icon:'
  const SHARED = 'LucideIconBase, lucideIconTemplate, LUCIDE_ICONS, isLucideIconData, isLucideIconComponent'
  let base = ''
  let icons: Map<string, string> | undefined
  /** Icons that are another one under an older name. */
  const also = new Map<string, string>()
  const read = () => {
    if (icons) return icons
    const source = readFileSync(createRequire(import.meta.url).resolve('@lucide/angular'), 'utf8')
    for (const [, name, of] of source.matchAll(/^const (Lucide\w+) = (Lucide\w+);$/gm)) also.set(name, of)
    const starts = [...source.matchAll(/^var (Lucide\w+) = class \1 extends LucideIconBase \{/gm)]
    // What every icon extends, and what the one that takes another as its input needs.
    const helpers = source.slice(source.indexOf('\nfunction isLucideIconData('), source.indexOf('\nvar LucideDynamicIcon ='))
    base = `${source.slice(0, starts[0].index)}${helpers}\nexport { ${SHARED} }`
    icons = new Map(starts.map((m, i) => {
      const text = source.slice(m.index, starts[i + 1]?.index ?? source.length)
      return [m[1], text.slice(0, text.indexOf('\n});\n', text.indexOf('ɵɵngDeclareClassMetadata')) + 5)]
    }))
    return icons
  }
  return {
    name: 'lucide-angular-one-by-one',
    enforce: 'pre',
    resolveId: (id) => (id.startsWith('virtual:lucide-angular/') ? ICON + id.slice(23) : id === 'virtual:lucide-angular-base' ? BASE : undefined),
    load(id) {
      if (id === BASE) return read() && base
      if (!id.startsWith(ICON)) return
      const name = id.slice(ICON.length), code = read().get(name)
      if (also.has(name)) return `export { ${also.get(name)} as ${name} } from 'virtual:lucide-angular/${also.get(name)}'`
      if (!code) this.error(`@lucide/angular has no ${name}`)
      return `import * as i0 from '@angular/core'\nimport { ChangeDetectionStrategy, Component, ElementRef, InjectionToken, Type, ViewEncapsulation, computed, inject, input, signal } from '@angular/core'\nimport { ${SHARED} } from 'virtual:lucide-angular-base'\n${code}\nexport { ${name} }`
    },
    transform(code, id) {
      if (id.includes('node_modules') || !code.includes('@lucide/angular')) return
      return { code: code.replace(/import \{([^}]*)\} from ["']@lucide\/angular["'];?/g, (_, names: string) => names.split(',').map((n) => n.trim()).filter(Boolean).map((n) => `import { ${n} } from 'virtual:lucide-angular/${n.split(' ')[0]}'`).join('; ')), map: null }
    },
  }
}
