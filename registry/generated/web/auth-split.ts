// Generated from registry/auth-split/auth-split.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign in, create an account or reset a password on one page, the form changing in place beside the product and a customer’s words.
// <us-auth-split>: set `brand`, `mode`, `signinTitle`, `signupTitle`, `signupText`, `resetTitle`, `providers`, `app`, `quote`, `author`, `byline`, `avatar`, `loading`, `error` as properties, listen for "authenticate", "provider" (the event's detail).
import { createAuthSplit, type AppScreen } from '@uispace/core/blocks/auth-split'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class AuthSplitElement extends HTMLElement {

  #controller = createAuthSplit({
    brand: undefined as unknown as string,
    mode: undefined,
    signinTitle: undefined,
    signupTitle: undefined,
    signupText: undefined,
    resetTitle: undefined,
    providers: undefined,
    app: undefined as unknown as AppScreen,
    quote: undefined,
    author: undefined,
    byline: undefined,
    avatar: undefined,
    loading: undefined,
    error: undefined,
    onAuthenticate: (detail) => this.dispatchEvent(new CustomEvent('authenticate', { detail })),
    onProvider: (detail) => this.dispatchEvent(new CustomEvent('provider', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #brand: string = undefined as unknown as string
  get brand(): string { return this.#brand }
  set brand(value: string) {
    this.#brand = value
    this.#controller.setBrand(value)
  }

  #mode?: 'signin' | 'signup' | 'reset'
  get mode(): 'signin' | 'signup' | 'reset' | undefined { return this.#mode }
  set mode(value: 'signin' | 'signup' | 'reset' | undefined) {
    this.#mode = value
    this.#controller.setMode(value)
  }

  #signinTitle?: string
  get signinTitle(): string | undefined { return this.#signinTitle }
  set signinTitle(value: string | undefined) {
    this.#signinTitle = value
    this.#controller.setSigninTitle(value)
  }

  #signupTitle?: string
  get signupTitle(): string | undefined { return this.#signupTitle }
  set signupTitle(value: string | undefined) {
    this.#signupTitle = value
    this.#controller.setSignupTitle(value)
  }

  #signupText?: string
  get signupText(): string | undefined { return this.#signupText }
  set signupText(value: string | undefined) {
    this.#signupText = value
    this.#controller.setSignupText(value)
  }

  #resetTitle?: string
  get resetTitle(): string | undefined { return this.#resetTitle }
  set resetTitle(value: string | undefined) {
    this.#resetTitle = value
    this.#controller.setResetTitle(value)
  }

  #providers?: string[]
  get providers(): string[] | undefined { return this.#providers }
  set providers(value: string[] | undefined) {
    this.#providers = value
    this.#controller.setProviders(value)
  }

  #app: AppScreen = undefined as unknown as AppScreen
  get app(): AppScreen { return this.#app }
  set app(value: AppScreen) {
    this.#app = value
    this.#controller.setApp(value)
  }

  #quote?: string
  get quote(): string | undefined { return this.#quote }
  set quote(value: string | undefined) {
    this.#quote = value
    this.#controller.setQuote(value)
  }

  #author?: string
  get author(): string | undefined { return this.#author }
  set author(value: string | undefined) {
    this.#author = value
    this.#controller.setAuthor(value)
  }

  #byline?: string
  get byline(): string | undefined { return this.#byline }
  set byline(value: string | undefined) {
    this.#byline = value
    this.#controller.setByline(value)
  }

  #avatar?: string
  get avatar(): string | undefined { return this.#avatar }
  set avatar(value: string | undefined) {
    this.#avatar = value
    this.#controller.setAvatar(value)
  }

  #loading?: boolean
  get loading(): boolean | undefined { return this.#loading }
  set loading(value: boolean | undefined) {
    this.#loading = value
    this.#controller.setLoading(value)
  }

  #error?: string
  get error(): string | undefined { return this.#error }
  set error(value: string | undefined) {
    this.#error = value
    this.#controller.setError(value)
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
    n0.setAttribute('data-slot', "auth-split")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "auth-split-layout")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "auth-split-main")
    const n3 = document.createElement('p')
    n3.setAttribute('data-slot', "auth-split-brand")
    const n4 = document.createElement('i')
    n4.setAttribute('aria-hidden', "true")
    const n5 = document.createTextNode('')
    n4.append(n5)
    n3.append(n4)
    const n6 = document.createTextNode('')
    n3.append(n6)
    n2.append(n3)
    const n7 = document.createElement('form')
    n7.setAttribute('data-slot', "auth-split-form")
    n7.setAttribute('novalidate', "")
    const n8 = document.createElement('h1')
    const n9 = document.createTextNode('')
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('p')
      n11.setAttribute('data-slot', "auth-split-text")
      const n12 = document.createTextNode('')
      n11.append(n12)
      return { nodes: [n11], update: () => {
        n12.data = text(state.text)
      } }
    }, undefined)
    n7.append(n10)
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('div')
      n14.setAttribute('data-slot', "auth-split-providers")
      const n15 = document.createComment('each')
      const n15list = keyed(n15, (p: any) => p.id, (p: any) => {
        const n16 = document.createElement('button')
        n16.setAttribute('type', "button")
        n16.setAttribute('data-slot', "button")
        n16.setAttribute('data-variant', "outline")
        n16.addEventListener('click', () => controller.provider(p.id))
        const n17 = document.createTextNode("Continue with ")
        n16.append(n17)
        const n18 = document.createTextNode('')
        n16.append(n18)
        const update = (next: any) => {
          p = next
          n18.data = text(p.label)
        }
        update(p)
        return { node: n16, update }
      })
      n14.append(n15)
      return { nodes: [n14], update: () => {
        n15list(state.providers)
      } }
    }, undefined)
    n7.append(n13)
    const n19 = document.createComment('if')
    const n19show = toggle(n19, () => {
      const n20 = document.createElement('p')
      n20.setAttribute('data-slot', "login-card-or")
      const n21 = document.createElement('span')
      const n22 = document.createTextNode("or")
      n21.append(n22)
      n20.append(n21)
      return { nodes: [n20], update: () => {
      } }
    }, undefined)
    n7.append(n19)
    const n23 = document.createComment('if')
    const n23show = toggle(n23, () => {
      const n24 = document.createElement('label')
      n24.setAttribute('data-slot', "contact-form-field")
      const n25 = document.createElement('span')
      const n26 = document.createTextNode("Your name")
      n25.append(n26)
      n24.append(n25)
      const n27 = document.createElement('input')
      n27.setAttribute('name', "name")
      n27.setAttribute('type', "text")
      n27.setAttribute('autocomplete', "name")
      n27.setAttribute('data-slot', "input")
      n24.append(n27)
      return { nodes: [n24], update: () => {
      } }
    }, undefined)
    n7.append(n23)
    const n28 = document.createElement('label')
    n28.setAttribute('data-slot', "contact-form-field")
    const n29 = document.createElement('span')
    const n30 = document.createTextNode("Email")
    n29.append(n30)
    n28.append(n29)
    const n31 = document.createElement('input')
    n31.setAttribute('name', "email")
    n31.setAttribute('type', "email")
    n31.setAttribute('autocomplete', "email")
    n31.setAttribute('data-slot', "input")
    n28.append(n31)
    n7.append(n28)
    const n32 = document.createComment('if')
    const n32show = toggle(n32, () => {
      const n33 = document.createElement('div')
      n33.setAttribute('data-slot', "contact-form-field")
      const n34 = document.createElement('span')
      n34.setAttribute('data-slot', "login-card-label")
      const n35 = document.createElement('label')
      n35.setAttribute('for', "auth-split-password")
      const n36 = document.createTextNode("Password")
      n35.append(n36)
      n34.append(n35)
      const n37 = document.createComment('if')
      const n37show = toggle(n37, () => {
        const n38 = document.createElement('button')
        n38.setAttribute('type', "button")
        n38.setAttribute('data-slot', "login-card-link")
        n38.addEventListener('click', () => controller.go('reset'))
        const n39 = document.createTextNode("Forgot it?")
        n38.append(n39)
        return { nodes: [n38], update: () => {
        } }
      }, undefined)
      n34.append(n37)
      n33.append(n34)
      const n40 = document.createElement('span')
      n40.setAttribute('data-slot', "login-card-password")
      const n41 = document.createElement('input')
      n41.setAttribute('id', "auth-split-password")
      n41.setAttribute('name', "password")
      n41.setAttribute('data-slot', "input")
      n40.append(n41)
      const n42 = document.createElement('button')
      n42.setAttribute('type', "button")
      n42.setAttribute('data-slot', "login-card-reveal")
      n42.addEventListener('click', () => controller.toggleReveal())
      n40.append(n42)
      n33.append(n40)
      return { nodes: [n33], update: () => {
        n37show(Boolean(!state.up))
        attr(n41, 'type', state.passwordKind)
        attr(n41, 'autocomplete', state.passwordFill)
        attr(n42, 'aria-label', state.reveal ? 'Hide password' : 'Show password')
        attr(n42, 'aria-pressed', state.reveal ? 'true' : 'false')
      } }
    }, undefined)
    n7.append(n32)
    const n43 = document.createElement('p')
    n43.setAttribute('data-slot', "auth-split-error")
    n43.setAttribute('aria-live', "polite")
    const n44 = document.createTextNode('')
    n43.append(n44)
    n7.append(n43)
    const n45 = document.createElement('button')
    n45.setAttribute('type', "submit")
    n45.setAttribute('data-slot', "button")
    n45.setAttribute('data-variant', "solid")
    n45.setAttribute('data-size', "lg")
    const n46 = document.createTextNode('')
    n45.append(n46)
    n7.append(n45)
    const n47 = document.createElement('p')
    n47.setAttribute('data-slot', "auth-split-sent")
    n47.setAttribute('role', "status")
    const n48 = document.createTextNode('')
    n47.append(n48)
    n7.append(n47)
    n2.append(n7)
    const n49 = document.createElement('p')
    n49.setAttribute('data-slot', "auth-split-other")
    const n50 = document.createTextNode('')
    n49.append(n50)
    const n51 = document.createTextNode(" ")
    n49.append(n51)
    const n52 = document.createElement('button')
    n52.setAttribute('type', "button")
    n52.setAttribute('data-slot', "login-card-link")
    n52.addEventListener('click', () => controller.swap())
    const n53 = document.createTextNode('')
    n52.append(n53)
    n49.append(n52)
    n2.append(n49)
    n1.append(n2)
    const n54 = document.createElement('aside')
    n54.setAttribute('data-slot', "auth-split-side")
    const n55 = document.createComment('if')
    const n55show = toggle(n55, () => {
      const n56 = document.createElement('figure')
      const n57 = document.createElement('blockquote')
      const n58 = document.createTextNode('')
      n57.append(n58)
      n56.append(n57)
      const n59 = document.createElement('figcaption')
      const n60 = document.createComment('if')
      const n60show = toggle(n60, () => {
        const n61 = document.createElement('img')
        n61.setAttribute('alt', "")
        n61.setAttribute('draggable', "false")
        n61.setAttribute('decoding', "async")
        return { nodes: [n61], update: () => {
          attr(n61, 'src', state.avatar)
        } }
      }, undefined)
      n59.append(n60)
      const n62 = document.createElement('span')
      const n63 = document.createElement('b')
      const n64 = document.createTextNode('')
      n63.append(n64)
      n62.append(n63)
      const n65 = document.createElement('small')
      const n66 = document.createTextNode('')
      n65.append(n66)
      n62.append(n65)
      n59.append(n62)
      n56.append(n59)
      return { nodes: [n56], update: () => {
        n58.data = text(state.quote)
        n60show(Boolean(state.avatar))
        n64.data = text(state.author)
        n66.data = text(state.byline)
      } }
    }, undefined)
    n54.append(n55)
    const n67 = document.createElement('div')
    n67.setAttribute('data-slot', "auth-split-app")
    const n68 = document.createElement('div')
    n68.setAttribute('data-slot', "app-window")
    n68.setAttribute('aria-hidden', "true")
    const n69 = document.createElement('div')
    n69.setAttribute('data-slot', "app-chrome")
    const n70 = document.createElement('i')
    n69.append(n70)
    const n71 = document.createElement('i')
    n69.append(n71)
    const n72 = document.createElement('i')
    n69.append(n72)
    const n73 = document.createComment('if')
    const n73show = toggle(n73, () => {
      const n74 = document.createElement('span')
      n74.setAttribute('data-slot', "app-url")
      const n75 = document.createTextNode('')
      n74.append(n75)
      return { nodes: [n74], update: () => {
        n75.data = text(state.app.url)
      } }
    }, undefined)
    n69.append(n73)
    n68.append(n69)
    const n76 = document.createElement('div')
    n76.setAttribute('data-slot', "app-body")
    const n77 = document.createElement('div')
    n77.setAttribute('data-slot', "app-side")
    const n78 = document.createElement('div')
    n78.setAttribute('data-slot', "app-brand")
    const n79 = document.createElement('b')
    const n80 = document.createTextNode('')
    n79.append(n80)
    n78.append(n79)
    const n81 = document.createElement('span')
    const n82 = document.createTextNode('')
    n81.append(n82)
    n78.append(n81)
    n77.append(n78)
    const n83 = document.createComment('each')
    const n83list = keyed(n83, (nv: any) => nv.id, (nv: any) => {
      const n84 = document.createElement('span')
      n84.setAttribute('data-slot', "app-nav")
      const n85 = document.createTextNode('')
      n84.append(n85)
      const update = (next: any) => {
        nv = next
        attr(n84, 'data-active', nv.active ? '' : undefined)
        n85.data = text(nv.label)
      }
      update(nv)
      return { node: n84, update }
    })
    n77.append(n83)
    n76.append(n77)
    const n86 = document.createElement('div')
    n86.setAttribute('data-slot', "app-main")
    const n87 = document.createElement('div')
    n87.setAttribute('data-slot', "app-head")
    const n88 = document.createElement('strong')
    const n89 = document.createTextNode('')
    n88.append(n89)
    n87.append(n88)
    const n90 = document.createComment('if')
    const n90show = toggle(n90, () => {
      const n91 = document.createElement('span')
      n91.setAttribute('data-slot', "app-action")
      const n92 = document.createTextNode('')
      n91.append(n92)
      return { nodes: [n91], update: () => {
        n92.data = text(state.app.action)
      } }
    }, undefined)
    n87.append(n90)
    n86.append(n87)
    const n93 = document.createComment('if')
    const n93show = toggle(n93, () => {
      const n94 = document.createElement('div')
      n94.setAttribute('data-slot', "app-stats")
      const n95 = document.createComment('each')
      const n95list = keyed(n95, (st: any) => st.id, (st: any) => {
        const n96 = document.createElement('div')
        n96.setAttribute('data-slot', "app-stat")
        const n97 = document.createElement('small')
        const n98 = document.createTextNode('')
        n97.append(n98)
        n96.append(n97)
        const n99 = document.createElement('b')
        const n100 = document.createTextNode('')
        n99.append(n100)
        n96.append(n99)
        const n101 = document.createComment('if')
        const n101show = toggle(n101, () => {
          const n102 = document.createElement('em')
          const n103 = document.createTextNode('')
          n102.append(n103)
          return { nodes: [n102], update: () => {
            n103.data = text(st.delta)
          } }
        }, undefined)
        n96.append(n101)
        const update = (next: any) => {
          st = next
          n96.style.setProperty('--i', text(st.index))
          n98.data = text(st.label)
          n100.data = text(st.value)
          n101show(Boolean(st.delta))
        }
        update(st)
        return { node: n96, update }
      })
      n94.append(n95)
      return { nodes: [n94], update: () => {
        n95list(state.app.stats)
      } }
    }, undefined)
    n86.append(n93)
    const n104 = document.createElement('div')
    n104.setAttribute('data-slot', "app-table")
    const n105 = document.createElement('div')
    n105.setAttribute('data-slot', "app-row")
    n105.setAttribute('data-head', "")
    const n106 = document.createComment('each')
    const n106list = keyed(n106, (co: any) => co.id, (co: any) => {
      const n107 = document.createElement('span')
      const n108 = document.createTextNode('')
      n107.append(n108)
      const update = (next: any) => {
        co = next
        n108.data = text(co.label)
      }
      update(co)
      return { node: n107, update }
    })
    n105.append(n106)
    n104.append(n105)
    const n109 = document.createComment('each')
    const n109list = keyed(n109, (rw: any) => rw.id, (rw: any) => {
      const n110 = document.createElement('div')
      n110.setAttribute('data-slot', "app-row")
      const n111 = document.createElement('span')
      n111.setAttribute('data-slot', "app-lead")
      const n112 = document.createElement('i')
      const n113 = document.createTextNode('')
      n112.append(n113)
      n111.append(n112)
      const n114 = document.createTextNode('')
      n111.append(n114)
      n110.append(n111)
      const n115 = document.createComment('each')
      const n115list = keyed(n115, (ce: any) => ce.id, (ce: any) => {
        const n116 = document.createElement('span')
        const n117 = document.createTextNode('')
        n116.append(n117)
        const update = (next: any) => {
          ce = next
          n117.data = text(ce.text)
        }
        update(ce)
        return { node: n116, update }
      })
      n110.append(n115)
      const n118 = document.createComment('if')
      const n118show = toggle(n118, () => {
        const n119 = document.createElement('span')
        const n120 = document.createElement('em')
        n120.setAttribute('data-slot', "app-status")
        const n121 = document.createTextNode('')
        n120.append(n121)
        n119.append(n120)
        return { nodes: [n119], update: () => {
          attr(n120, 'data-tone', rw.tone)
          n121.data = text(rw.status)
        } }
      }, undefined)
      n110.append(n118)
      const update = (next: any) => {
        rw = next
        n110.style.setProperty('--i', text(rw.index))
        n113.data = text(rw.avatar)
        n114.data = text(rw.lead)
        n115list(rw.cells)
        n118show(Boolean(rw.status))
      }
      update(rw)
      return { node: n110, update }
    })
    n104.append(n109)
    n86.append(n104)
    n76.append(n86)
    n68.append(n76)
    n67.append(n68)
    n54.append(n67)
    n1.append(n54)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n5.data = text(state.mark)
      n6.data = text(state.brand)
      n9.data = text(state.title)
      n10show(Boolean(state.text))
      n13show(Boolean(state.hasProviders))
      n19show(Boolean(state.hasProviders))
      n23show(Boolean(state.up))
      n32show(Boolean(!state.reset))
      n44.data = text(state.error)
      n45.toggleAttribute('disabled', Boolean(state.loading))
      n46.data = text(state.submit)
      n48.data = text(state.sent)
      n50.data = text(state.ask)
      n53.data = text(state.other)
      n55show(Boolean(state.quote))
      n73show(Boolean(state.app.url))
      n80.data = text(state.app.mark)
      n82.data = text(state.app.name)
      n83list(state.app.nav)
      n89.data = text(state.app.heading)
      n90show(Boolean(state.app.action))
      n93show(Boolean(state.app.hasStats))
      n106list(state.app.columns)
      n109list(state.app.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'auth-split', controller: controller, agent: {'actions':{'go':'Show another form: pass \'signin\', \'signup\' or \'reset\'.','provider':'Continue with a provider: pass its name.','toggleReveal':'Show or hide the password.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAuthSplit(tag = 'us-auth-split') {
  if (!customElements.get(tag)) customElements.define(tag, AuthSplitElement)
}
