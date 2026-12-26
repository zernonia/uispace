'use client'
// Generated from registry/footer-columns/footer-columns.spec.mjs: edit the spec, then run `pnpm generate`.
// A footer with the brand and a line about it, columns of links, and a bottom row with the legal line and social links.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createFooterColumns, type FooterColumn } from '@uispace/core/blocks/footer-columns'

export interface FooterColumnsProps {
  brand: string
  tagline?: string
  columns: FooterColumn[]
  legal?: string
  social?: string[]

  /** Added to the root element's classes. */
  className?: string
}

export function FooterColumns(props: FooterColumnsProps) {
  const [controller] = useState(() => createFooterColumns({ brand: props.brand, tagline: props.tagline, columns: props.columns, legal: props.legal, social: props.social }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['footer']>(null)

  useEffect(() => controller.setBrand(props.brand), [controller, props.brand])
  useEffect(() => controller.setTagline(props.tagline), [controller, props.tagline])
  useEffect(() => controller.setColumns(props.columns), [controller, props.columns])
  useEffect(() => controller.setLegal(props.legal), [controller, props.legal])
  useEffect(() => controller.setSocial(props.social), [controller, props.social])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'footer-columns', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <footer data-slot="footer-columns" data-block="" data-us="" ref={root} className={props.className}>
      <div data-slot="footer-columns-top">
        <div data-slot="footer-columns-brand">
          <b><i aria-hidden="true"></i>{state.brand}</b>
          <p>{state.tagline}</p>
        </div>
        {state.columns.map((c) => (
          <nav key={c.id} data-slot="footer-columns-column" aria-label={c.title}>
            <h3>{c.title}</h3>
            <ul>
              {c.links.map((l) => (
                <li key={l}>
                  <a href={'#' + l.toLowerCase().replace(/\s+/g, '-')}>{l}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div data-slot="footer-columns-bottom">
        <small>{state.legal}</small>
        <span data-slot="footer-columns-social">
          {state.social.map((n) => (
            <a key={n} href={'#' + n.toLowerCase()} aria-label={n} data-icon={n.toLowerCase()}></a>
          ))}
        </span>
      </div>
    </footer>
  )
}
