// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineToc, type TocElement } from '@registry/web/toc'
import { tocItems } from '../items'

export function mount(root: HTMLElement) {
  defineToc()

  const el = document.createElement('us-toc') as TocElement
  el.innerHTML = "<article class=\"toc-demo\"><h3 id=\"toc-intro\">Introduction</h3><p>uispace is a motion-first component library for six frameworks.</p><p>Each component is one spec and a core controller.</p><h3 id=\"toc-install\">Installation</h3><p>Add the core and the theme, then copy a component.</p><p>Pro scenes need the Pro package.</p><h4 id=\"toc-usage\">Usage</h4><p>Import it and pass props, like any component.</p><p>Events arrive the framework’s way.</p><h4 id=\"toc-theming\">Theming</h4><p>Every part has a data-slot; every motion a CSS variable.</p><p>Your styles always win.</p><h3 id=\"toc-faq\">FAQ</h3><p>Yes, it works with server rendering.</p><p>Yes, it is accessible.</p><p>Yes, really six frameworks.</p></article>"
  const apply = () => {
    el.items = tocItems
  }
  apply()


  root.append(el)
}
