// Generated from registry/commit-list/commit-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Commits grouped by day on a branch line, each with its check status, a copyable short hash and a body that unfolds.
// <us-commit-list>: set `commits`, `branch` as properties, listen for "copy" (the event's detail).
import { createCommitList, type Commit } from '@uispace/core/commit-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class CommitListElement extends HTMLElement {

  #controller = createCommitList({
    commits: [] as Commit[],
    branch: undefined,
    onCopy: (detail) => this.dispatchEvent(new CustomEvent('copy', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #commits: Commit[] = [] as Commit[]
  get commits(): Commit[] { return this.#commits }
  set commits(value: Commit[]) {
    this.#commits = value
    this.#controller.setCommits(value)
  }

  #branch?: string
  get branch(): string | undefined { return this.#branch }
  set branch(value: string | undefined) {
    this.#branch = value
    this.#controller.setBranch(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "commit-list")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "commit-list-head")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "commit-list-branch")
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('small')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (d: any) => d.id, (d: any) => {
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "commit-list-day")
      const n8 = document.createElement('h3')
      const n9 = document.createTextNode("Commits on ")
      n8.append(n9)
      const n10 = document.createTextNode('')
      n8.append(n10)
      n7.append(n8)
      const n11 = document.createElement('ol')
      const n12 = document.createComment('each')
      const n12list = keyed(n12, (c: any) => c.id, (c: any) => {
        const n13 = document.createElement('li')
        n13.setAttribute('data-slot', "commit-list-commit")
        const n14 = document.createElement('div')
        n14.setAttribute('data-slot', "commit-list-main")
        const n15 = document.createElement('p')
        n15.setAttribute('data-slot', "commit-list-message")
        const n16 = document.createTextNode('')
        n15.append(n16)
        const n17 = document.createComment('if')
        const n17show = toggle(n17, () => {
          const n18 = document.createElement('button')
          n18.setAttribute('type', "button")
          n18.setAttribute('data-slot', "commit-list-more")
          n18.setAttribute('aria-label', "Show the message")
          n18.addEventListener('click', () => controller.toggle(c.id))
          const n19 = document.createTextNode("…")
          n18.append(n19)
          return { nodes: [n18], update: () => {
            attr(n18, 'aria-expanded', c.open ? 'true' : 'false')
          } }
        }, undefined)
        n15.append(n17)
        n14.append(n15)
        const n20 = document.createComment('if')
        const n20show = toggle(n20, () => {
          const n21 = document.createElement('pre')
          n21.setAttribute('data-slot', "commit-list-body")
          const n22 = document.createTextNode('')
          n21.append(n22)
          return { nodes: [n21], update: () => {
            n22.data = text(c.body)
          } }
        }, undefined)
        n14.append(n20)
        const n23 = document.createElement('p')
        n23.setAttribute('data-slot', "commit-list-meta")
        const n24 = document.createElement('span')
        n24.setAttribute('data-slot', "commit-list-avatar")
        n24.setAttribute('aria-hidden', "true")
        const n25 = document.createComment('if')
        const n25show = toggle(n25, () => {
          const n26 = document.createElement('img')
          n26.setAttribute('data-slot', "commit-list-photo")
          n26.setAttribute('alt', "")
          n26.setAttribute('draggable', "false")
          n26.setAttribute('decoding', "async")
          return { nodes: [n26], update: () => {
            attr(n26, 'src', c.avatar)
          } }
        }, undefined)
        n24.append(n25)
        const n27 = document.createTextNode('')
        n24.append(n27)
        n23.append(n24)
        const n28 = document.createElement('b')
        const n29 = document.createTextNode('')
        n28.append(n29)
        n23.append(n28)
        const n30 = document.createTextNode(" committed ")
        n23.append(n30)
        const n31 = document.createTextNode('')
        n23.append(n31)
        n14.append(n23)
        n13.append(n14)
        const n32 = document.createElement('span')
        n32.setAttribute('data-slot', "commit-list-checks")
        n32.setAttribute('role', "img")
        n13.append(n32)
        const n33 = document.createElement('button')
        n33.setAttribute('type', "button")
        n33.setAttribute('data-slot', "commit-list-sha")
        n33.addEventListener('click', () => controller.copy(c.sha))
        const n34 = document.createTextNode('')
        n33.append(n34)
        n13.append(n33)
        const update = (next: any) => {
          c = next
          attr(n13, 'data-checks', c.checks)
          n13.style.setProperty('--i', text(c.i))
          n16.data = text(c.message)
          n17show(Boolean(c.hasBody))
          n20show(Boolean(c.open))
          n25show(Boolean(c.avatar))
          n27.data = text(c.initials)
          n29.data = text(c.author)
          n31.data = text(c.time)
          attr(n32, 'aria-label', c.checksText)
          attr(n33, 'data-copied', c.copied ? '' : undefined)
          attr(n33, 'aria-label', c.copyLabel + ', copy SHA ' + c.sha)
          n34.data = text(c.copyLabel)
        }
        update(c)
        return { node: n13, update }
      })
      n11.append(n12)
      n7.append(n11)
      const update = (next: any) => {
        d = next
        n10.data = text(d.label)
        n12list(d.commits)
      }
      update(d)
      return { node: n7, update }
    })
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.branch)
      n5.data = text(state.count)
      n6list(state.days)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'commit-list', controller: controller, agent: {'actions':{'toggle':'Unfold or fold a commit’s body: pass its id.','copy':'Copy a commit’s hash: pass the hash.'}} })
    root.addEventListener('copy', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCommitList(tag = 'us-commit-list') {
  if (!customElements.get(tag)) customElements.define(tag, CommitListElement)
}
