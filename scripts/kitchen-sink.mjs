// Every form control in one place, in every framework: the wall on the Forms page (site: masonry.ts
// lays it out). Each card is that component's own basic example. The list is here; the six files
// (apps/playground/src/components/<fw>/form-kitchen-sink.*) are written from it:
//   node scripts/kitchen-sink.mjs
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// UI SDK's primitives, then uispace's own fields (their demos are in ../../animated).
const PRIMITIVES = ['input', 'password-input', 'color-picker', 'radio', 'select', 'date-picker', 'combobox', 'checkbox', 'file-input', 'autocomplete', 'number-input', 'textarea', 'switch', 'otp-input', 'token-input', 'date-input', 'time-input', 'slider', 'segmented-control', 'toggle', 'rating', 'field', 'label']
const OURS = ['phone-input', 'masked-input', 'input-group', 'signature-pad', 'angle-slider', 'editable']
const ORDER = ['input', 'color-picker', 'radio', 'password-input', 'phone-input', 'select', 'date-picker', 'signature-pad', 'combobox', 'checkbox', 'masked-input', 'file-input', 'switch', 'autocomplete', 'number-input', 'textarea', 'otp-input', 'input-group', 'token-input', 'angle-slider', 'date-input', 'time-input', 'slider', 'segmented-control', 'toggle', 'rating', 'editable', 'field', 'label']

const missing = [...PRIMITIVES, ...OURS].filter((s) => !ORDER.includes(s))
if (missing.length || ORDER.length !== PRIMITIVES.length + OURS.length) throw new Error(`kitchen-sink: the order and the lists disagree (${missing})`)

const out = join(dirname(fileURLToPath(import.meta.url)), '../apps/playground/src/components')
const title = (s) => s.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()).replace(/^Otp/, 'OTP')
const name = (s) => s.replace(/(^|-)(\w)/g, (_, _d, c) => c.toUpperCase())
const from = (s, fw, ext = '') => (OURS.includes(s) ? `../../animated/${fw}/${s}${ext}` : `./${s}${ext}`)
const NOTE = 'Written by scripts/kitchen-sink.mjs: every form control, each as its own basic example.'

const jsx = (fw) => `${fw === 'react' ? '/** @jsxImportSource react */\n' : ''}// ${NOTE}
${ORDER.map((s) => `import { Example as ${name(s)} } from '${from(s, fw)}'`).join('\n')}

function Example() {
  return (
    <div data-slot="kitchen-sink">
${ORDER.map((s) => `      <section data-slot="kitchen-sink-item" data-of="${s}">
        <h3 data-slot="kitchen-sink-label"><a href="/c/${s}/">${title(s)}</a></h3>
        <${name(s)} />
      </section>`).join('\n')}
    </div>
  )
}

export { Example }
`
const markup = (indent) => ORDER.map((s) => `<section data-slot="kitchen-sink-item" data-of="${s}">
  <h3 data-slot="kitchen-sink-label"><a href="/c/${s}/">${title(s)}</a></h3>
  <${name(s)} />
</section>`.split('\n').map((l) => indent + l).join('\n')).join('\n')

writeFileSync(join(out, 'react/form-kitchen-sink.tsx'), jsx('react'))
writeFileSync(join(out, 'solid/form-kitchen-sink.tsx'), jsx('solid'))
writeFileSync(join(out, 'vue/form-kitchen-sink.vue'), `<script setup lang="ts">
// ${NOTE}
${ORDER.map((s) => `import ${name(s)} from '${from(s, 'vue', '.vue')}'`).join('\n')}
</script>

<template>
  <div data-slot="kitchen-sink">
${markup('    ')}
  </div>
</template>
`)
writeFileSync(join(out, 'svelte/form-kitchen-sink.svelte'), `<script lang="ts">
  // ${NOTE}
${ORDER.map((s) => `  import ${name(s)} from '${from(s, 'svelte', '.svelte')}'`).join('\n')}
</script>

<div data-slot="kitchen-sink">
${markup('  ')}
</div>
`)
writeFileSync(join(out, 'angular/form-kitchen-sink.ts'), `// ${NOTE}
import { NgComponentOutlet } from '@angular/common'
import { Component } from '@angular/core'
${ORDER.map((s) => `import { Example as ${name(s)} } from '${from(s, 'angular')}'`).join('\n')}

@Component({
  selector: 'demo-form-kitchen-sink',
  imports: [NgComponentOutlet],
  template: \`
    <div data-slot="kitchen-sink">
      @for (part of parts; track part.slug) {
        <section data-slot="kitchen-sink-item" [attr.data-of]="part.slug">
          <h3 data-slot="kitchen-sink-label"><a [href]="'/c/' + part.slug + '/'">{{ part.name }}</a></h3>
          <ng-container *ngComponentOutlet="part.component" />
        </section>
      }
    </div>
  \`,
})
class Example {
  readonly parts = [
${ORDER.map((s) => `    { slug: '${s}', name: '${title(s)}', component: ${name(s)} },`).join('\n')}
  ]
}

export { Example }
`)
writeFileSync(join(out, 'web/form-kitchen-sink.ts'), `// ${NOTE}
${ORDER.map((s) => `import { mount as ${name(s)} } from '${from(s, 'web')}'`).join('\n')}

const parts: [slug: string, name: string, mount: (root: HTMLElement) => unknown][] = [
${ORDER.map((s) => `  ['${s}', '${title(s)}', ${name(s)}],`).join('\n')}
]

function mount(root: HTMLElement) {
  const sink = document.createElement('div')
  sink.dataset.slot = 'kitchen-sink'
  root.append(sink)
  const stops: unknown[] = []
  for (const [slug, name, part] of parts) {
    const item = document.createElement('section')
    item.dataset.slot = 'kitchen-sink-item'
    item.dataset.of = slug
    item.innerHTML = \`<h3 data-slot="kitchen-sink-label"><a href="/c/\${slug}/">\${name}</a></h3><div></div>\`
    sink.append(item)
    stops.push(part(item.lastElementChild as HTMLElement))
  }
  return () => { for (const stop of stops) if (typeof stop === 'function') stop() }
}

export { mount }
`)
console.log(`kitchen sink: ${ORDER.length} controls, six files`)
