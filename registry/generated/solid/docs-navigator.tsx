// Generated from registry/docs-navigator/docs-navigator.spec.mjs: edit the spec, then run `pnpm generate`.
// Docs: the sidebar picks a page; the breadcrumb, title, text and last updated follow.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function DocsNavigator(props: DocsNavigatorProps) {
  const controller = createDocsNavigator({
    heading: props.heading,
    subheading: props.subheading,
    groups: props.groups,
    pages: props.pages,
    page: props.page,
    onNavigate: (event) => props.onNavigate?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.groups, (value) => controller.setGroups(value))
  createEffect(() => props.pages, (value) => controller.setPages(value))
  createEffect(() => props.page, (value) => controller.setPage(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'docs-navigator', controller: controller, agent: {'actions':{'go':'Open a docs page: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="docs-navigator" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="docs-navigator-grid">
        <Sidebar collapse="none" groups={state().groups} value={state().value} onValueChange={($event) => controller.go($event.value)} />
        <article data-slot="docs-navigator-page" aria-live="polite">
          <Breadcrumb items={state().crumbs} />
          <h3>{state().title}</h3>
          <For each={state().text} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <p>{t$().t}</p>
            )}
          </For>
          <small>{'Updated '}<RelativeTime date={state().updated} /></small>
        </article>
      </div>
    </section>
  )
}
