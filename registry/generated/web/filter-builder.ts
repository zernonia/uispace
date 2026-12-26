// Generated from registry/filter-builder/filter-builder.spec.mjs: edit the spec, then run `pnpm generate`.
// Rules people can build themselves: a field, a condition and a value, joined by and / or, in groups inside groups. A small helper runs the result over your rows.
// <us-filter-builder>: set `fields`, `value`, `depth` as properties, listen for "valuechange" (the event's detail).
import { createFilterBuilder, type FilterField, type FilterGroup } from '@uispace/core/filter-builder'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FilterBuilderElement extends HTMLElement {

  #controller = createFilterBuilder({
    fields: [] as FilterField[],
    value: undefined,
    depth: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #fields: FilterField[] = [] as FilterField[]
  get fields(): FilterField[] { return this.#fields }
  set fields(value: FilterField[]) {
    this.#fields = value
    this.#controller.setFields(value)
  }

  #value?: FilterGroup
  get value(): FilterGroup | undefined { return this.#value }
  set value(value: FilterGroup | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #depth?: number
  get depth(): number | undefined { return this.#depth }
  set depth(value: number | undefined) {
    this.#depth = value
    this.#controller.setDepth(value)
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
    n0.setAttribute('data-slot', "filter-builder")
    n0.setAttribute('role', "group")
    n0.setAttribute('aria-label', "Filters")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('ul')
    n1.setAttribute('data-slot', "filter-builder-rows")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (r: any) => r.id, (r: any) => {
      const n3 = document.createElement('li')
      n3.setAttribute('data-slot', "filter-builder-row")
      const n4 = document.createElement('div')
      n4.setAttribute('data-slot', "filter-builder-line")
      const n5 = document.createComment('if')
      const n5show = toggle(n5, () => {
        const n6 = document.createElement('button')
        n6.setAttribute('type', "button")
        n6.setAttribute('data-slot', "filter-builder-join")
        n6.addEventListener('click', () => controller.toggleJoin(r.joinId))
        const n7 = document.createTextNode('')
        n6.append(n7)
        return { nodes: [n6], update: () => {
          attr(n6, 'aria-label', r.joinLabel)
          n7.data = text(r.lead)
        } }
      }, () => {
        const n8 = document.createElement('span')
        n8.setAttribute('data-slot', "filter-builder-lead")
        const n9 = document.createTextNode('')
        n8.append(n9)
        return { nodes: [n8], update: () => {
          n9.data = text(r.lead)
        } }
      })
      n4.append(n5)
      const n10 = document.createComment('if')
      const n10show = toggle(n10, () => {
        const n11 = document.createElement('span')
        n11.setAttribute('data-slot', "filter-builder-group")
        const n12 = document.createTextNode('')
        n11.append(n12)
        return { nodes: [n11], update: () => {
          n12.data = text(r.name)
        } }
      }, () => {
        const n13 = document.createElement('div')
        n13.setAttribute('data-slot', "filter-builder-fields")
        const n14 = document.createElement('span')
        n14.setAttribute('data-slot', "filter-builder-select")
        n14.setAttribute('data-for', "field")
        const n15 = document.createElement('select')
        n15.setAttribute('data-part', "field")
        n15.setAttribute('aria-label', "Field")
        const n16 = document.createComment('each')
        const n16list = keyed(n16, (o: any) => o.value, (o: any) => {
          const n17 = document.createElement('option')
          const n18 = document.createTextNode('')
          n17.append(n18)
          const update = (next: any) => {
            o = next
            attr(n17, 'value', o.value)
            n18.data = text(o.label)
          }
          update(o)
          return { node: n17, update }
        })
        n15.append(n16)
        n14.append(n15)
        n13.append(n14)
        const n19 = document.createElement('span')
        n19.setAttribute('data-slot', "filter-builder-select")
        n19.setAttribute('data-for', "op")
        const n20 = document.createElement('select')
        n20.setAttribute('data-part', "op")
        n20.setAttribute('aria-label', "Condition")
        const n21 = document.createComment('each')
        const n21list = keyed(n21, (o: any) => o.value, (o: any) => {
          const n22 = document.createElement('option')
          const n23 = document.createTextNode('')
          n22.append(n23)
          const update = (next: any) => {
            o = next
            attr(n22, 'value', o.value)
            n23.data = text(o.label)
          }
          update(o)
          return { node: n22, update }
        })
        n20.append(n21)
        n19.append(n20)
        n13.append(n19)
        const n24 = document.createComment('if')
        const n24show = toggle(n24, () => {
          const n25 = document.createElement('span')
          n25.setAttribute('data-slot', "filter-builder-select")
          n25.setAttribute('data-for', "value")
          const n26 = document.createElement('select')
          n26.setAttribute('data-part', "value")
          n26.setAttribute('aria-label', "Value")
          const n27 = document.createComment('each')
          const n27list = keyed(n27, (o: any) => o.value, (o: any) => {
            const n28 = document.createElement('option')
            const n29 = document.createTextNode('')
            n28.append(n29)
            const update = (next: any) => {
              o = next
              attr(n28, 'value', o.value)
              n29.data = text(o.label)
            }
            update(o)
            return { node: n28, update }
          })
          n26.append(n27)
          n25.append(n26)
          return { nodes: [n25], update: () => {
            attr(n26, 'data-rule', r.id)
            attr(n26, 'data-value', r.value)
            n27list(r.choices)
          } }
        }, undefined)
        n13.append(n24)
        const n30 = document.createComment('if')
        const n30show = toggle(n30, () => {
          const n31 = document.createElement('input')
          n31.setAttribute('data-slot', "filter-builder-value")
          n31.setAttribute('data-part', "value")
          n31.setAttribute('placeholder', "Value")
          n31.setAttribute('aria-label', "Value")
          return { nodes: [n31], update: () => {
            attr(n31, 'data-rule', r.id)
            attr(n31, 'data-value', r.value)
            attr(n31, 'type', r.input)
          } }
        }, undefined)
        n13.append(n30)
        return { nodes: [n13], update: () => {
          attr(n15, 'data-rule', r.id)
          attr(n15, 'data-value', r.field)
          n16list(state.fields)
          attr(n20, 'data-rule', r.id)
          attr(n20, 'data-value', r.op)
          n21list(r.ops)
          n24show(Boolean(r.kind === 'choice'))
          n30show(Boolean(r.kind === 'input'))
        } }
      })
      n4.append(n10)
      const n32 = document.createComment('if')
      const n32show = toggle(n32, () => {
        const n33 = document.createElement('button')
        n33.setAttribute('type', "button")
        n33.setAttribute('data-slot', "filter-builder-add")
        n33.addEventListener('click', () => controller.addRule(r.id))
        const n34 = document.createTextNode("Add rule")
        n33.append(n34)
        return { nodes: [n33], update: () => {
          attr(n33, 'data-to', r.id)
        } }
      }, undefined)
      n4.append(n32)
      const n35 = document.createComment('if')
      const n35show = toggle(n35, () => {
        const n36 = document.createElement('button')
        n36.setAttribute('type', "button")
        n36.setAttribute('data-slot', "filter-builder-add")
        n36.addEventListener('click', () => controller.addGroup(r.id))
        const n37 = document.createTextNode("Add group")
        n36.append(n37)
        return { nodes: [n36], update: () => {
        } }
      }, undefined)
      n4.append(n35)
      const n38 = document.createElement('button')
      n38.setAttribute('type', "button")
      n38.setAttribute('data-slot', "filter-builder-remove")
      n38.addEventListener('click', () => controller.remove(r.id))
      n4.append(n38)
      n3.append(n4)
      const update = (next: any) => {
        r = next
        attr(n3, 'data-level', r.level)
        attr(n3, 'data-start', r.start)
        attr(n3, 'data-end', r.end)
        attr(n4, 'data-group', r.group ? '' : undefined)
        n5show(Boolean(r.canJoin))
        n10show(Boolean(r.group))
        n32show(Boolean(r.group))
        n35show(Boolean(r.deep))
        attr(n38, 'aria-label', r.removeLabel)
      }
      update(r)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n39 = document.createComment('if')
    const n39show = toggle(n39, () => {
      const n40 = document.createElement('p')
      n40.setAttribute('data-slot', "filter-builder-empty")
      const n41 = document.createTextNode("No rules yet: everything is shown.")
      n40.append(n41)
      return { nodes: [n40], update: () => {
      } }
    }, undefined)
    n0.append(n39)
    const n42 = document.createElement('footer')
    n42.setAttribute('data-slot', "filter-builder-foot")
    const n43 = document.createElement('button')
    n43.setAttribute('type', "button")
    n43.setAttribute('data-slot', "filter-builder-add")
    n43.addEventListener('click', () => controller.addRule('root'))
    const n44 = document.createTextNode("Add rule")
    n43.append(n44)
    n42.append(n43)
    const n45 = document.createComment('if')
    const n45show = toggle(n45, () => {
      const n46 = document.createElement('button')
      n46.setAttribute('type', "button")
      n46.setAttribute('data-slot', "filter-builder-add")
      n46.addEventListener('click', () => controller.addGroup('root'))
      const n47 = document.createTextNode("Add group")
      n46.append(n47)
      return { nodes: [n46], update: () => {
      } }
    }, undefined)
    n42.append(n45)
    const n48 = document.createElement('span')
    n48.setAttribute('data-slot', "filter-builder-count")
    n48.setAttribute('aria-live', "polite")
    const n49 = document.createTextNode('')
    n48.append(n49)
    n42.append(n48)
    n0.append(n42)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.rows)
      n39show(Boolean(state.empty))
      n45show(Boolean(state.canGroup))
      n49.data = text(state.summary)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'filter-builder', controller: controller, agent: {'actions':{'addRule':'Add a rule: pass the group id, or \'root\'.','addGroup':'Add a group of rules: pass the group id it goes in, or \'root\'.','remove':'Remove a rule or a group: pass its id.','toggleJoin':'Switch a group between \'and\' and \'or\': pass its id.','clear':'Remove every rule.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFilterBuilder(tag = 'us-filter-builder') {
  if (!customElements.get(tag)) customElements.define(tag, FilterBuilderElement)
}
