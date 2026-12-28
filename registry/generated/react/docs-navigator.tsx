'use client'
// Generated from registry/docs-navigator/docs-navigator.spec.mjs: edit the spec, then run `pnpm generate`.
// Docs: the sidebar picks a page; the breadcrumb, title, text and last updated follow.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDocsNavigator, type DocPage, type SidebarGroup } from '@uispace/core/blocks/docs-navigator'
import { Sidebar } from './sidebar'
import { Breadcrumb } from './breadcrumb'
import { RelativeTime } from './relative-time'

export interface DocsNavigatorProps {
  heading?: string
  subheading?: string
  groups: SidebarGroup[]
  pages: DocPage[]
  page?: string
  onNavigate?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function DocsNavigator(props: DocsNavigatorProps) {
  const [controller] = useState(() => createDocsNavigator({ heading: props.heading, subheading: props.subheading, groups: props.groups, pages: props.pages, page: props.page }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onNavigate: props.onNavigate })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setGroups(props.groups), [controller, props.groups])
  useEffect(() => controller.setPages(props.pages), [controller, props.pages])
  useEffect(() => controller.setPage(props.page), [controller, props.page])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'docs-navigator', controller: controller, agent: {'actions':{'go':'Open a docs page: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="docs-navigator" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="docs-navigator-grid">
        <Sidebar collapse="none" groups={state.groups} value={state.value} onValueChange={($event) => controller.go($event.value)} />
        <article data-slot="docs-navigator-page" aria-live="polite">
          <Breadcrumb items={state.crumbs} />
          <h3>{state.title}</h3>
          {state.text.map((t) => (
            <p key={t.id}>{t.t}</p>
          ))}
          <small>{'Updated '}<RelativeTime date={state.updated} /></small>
        </article>
      </div>
    </section>
  )
}
