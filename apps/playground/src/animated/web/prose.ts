// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineProse, type ProseElement } from '@registry/web/prose'

export function mount(root: HTMLElement) {
  defineProse()

  const el = document.createElement('us-prose') as ProseElement
  el.innerHTML = "<article><img class=\"prose-demo-photo\" alt=\"\" src=\"https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=880&amp;h=360&amp;q=75\" /><h3>Three days in Kyoto</h3><p>Go in <strong>late November</strong>, when the maples turn. Start early: the <a href=\"https://uispace.dev/c/prose/\">Fushimi Inari gates</a> are empty before seven.</p><ul><li>Day one: Higashiyama on foot</li><li>Day two: Arashiyama by bike</li></ul><blockquote>The best meal was the one we got lost on the way to.</blockquote><p>Bus pass: <code>¥1,100</code> a day.</p></article>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
