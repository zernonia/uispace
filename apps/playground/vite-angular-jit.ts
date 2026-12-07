// The playground compiles Angular templates just in time. JIT cannot see signal inputs,
// outputs and queries (AOT finds them at build time), so declare them the way Angular's own
// JIT transform does. Only the playground needs this; apps build these files with AOT.
import type { Plugin } from 'vite'

export function angularJitSignals(include: RegExp): Plugin {
  return {
    name: 'uiverse:angular-jit-signals',
    enforce: 'pre',
    transform(code, id) {
      if (!include.test(id)) return
      let used = new Set<string>()
      const out = code.replace(/^export class (\w+) \{\n([\s\S]*?)^\}/gm, (all, name, body: string) => {
        const meta: string[] = []
        for (const [, field, req] of body.matchAll(/readonly (\w+) = input(\.required)?\b/g)) {
          used.add('Input')
          meta.push(`${field}: [{ type: Input, args: [{ isSignal: true, alias: '${field}', required: ${!!req}, transform: undefined }] }]`)
        }
        for (const [, field] of body.matchAll(/readonly (\w+) = output\b/g)) {
          used.add('Output')
          meta.push(`${field}: [{ type: Output, args: ['${field}'] }]`)
        }
        for (const [, field, kind, sel] of body.matchAll(/readonly (\w+) = (contentChild|viewChild)\b[^(]*\('([^']+)'\)/g)) {
          const type = kind === 'contentChild' ? 'ContentChild' : 'ViewChild'
          used.add(type)
          meta.push(`${field}: [{ type: ${type}, args: ['${sel}', { isSignal: true }] }]`)
        }
        return meta.length ? `export class ${name} {\n${body}  static propDecorators = { ${meta.join(', ')} }\n}` : all
      })
      if (out === code) return
      return `import { ${[...used].join(', ')} } from '@angular/core'\n${out}`
    },
  }
}
