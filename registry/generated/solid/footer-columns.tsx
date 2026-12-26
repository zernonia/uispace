// Generated from registry/footer-columns/footer-columns.spec.mjs: edit the spec, then run `pnpm generate`.
// A footer with the brand and a line about it, columns of links, and a bottom row with the legal line and social links.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createFooterColumns, type FooterColumn } from '@uispace/core/blocks/footer-columns'

export interface FooterColumnsProps {
  brand: string
  tagline?: string
  columns: FooterColumn[]
  legal?: string
  social?: string[]

  /** Added to the root element's classes. */
  class?: string
}

export function FooterColumns(props: FooterColumnsProps) {
  const controller = createFooterColumns({
    brand: props.brand,
    tagline: props.tagline,
    columns: props.columns,
    legal: props.legal,
    social: props.social,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['footer']

  createEffect(() => props.brand, (value) => controller.setBrand(value))
  createEffect(() => props.tagline, (value) => controller.setTagline(value))
  createEffect(() => props.columns, (value) => controller.setColumns(value))
  createEffect(() => props.legal, (value) => controller.setLegal(value))
  createEffect(() => props.social, (value) => controller.setSocial(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'footer-columns', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <footer data-slot="footer-columns" data-block="" data-us="" ref={root} class={props.class}>
      <div data-slot="footer-columns-top">
        <div data-slot="footer-columns-brand">
          <b><i aria-hidden="true"></i>{state().brand}</b>
          <p>{state().tagline}</p>
        </div>
        <For each={state().columns} keyed={(c: any) => c.id}>
          {(c$: () => any) => (
            <nav data-slot="footer-columns-column" aria-label={c$().title}>
              <h3>{c$().title}</h3>
              <ul>
                <For each={c$().links} keyed={(l: any) => l}>
                  {(l$: () => any) => (
                    <li>
                      <a href={'#' + l$().toLowerCase().replace(/\s+/g, '-')}>{l$()}</a>
                    </li>
                  )}
                </For>
              </ul>
            </nav>
          )}
        </For>
      </div>
      <div data-slot="footer-columns-bottom">
        <small>{state().legal}</small>
        <span data-slot="footer-columns-social">
          <For each={state().social} keyed={(n: any) => n}>
            {(n$: () => any) => (
              <a href={'#' + n$().toLowerCase()} aria-label={n$()} data-icon={n$().toLowerCase()}></a>
            )}
          </For>
        </span>
      </div>
    </footer>
  )
}
