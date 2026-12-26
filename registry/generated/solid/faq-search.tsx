// Generated from registry/faq-search/faq-search.spec.mjs: edit the spec, then run `pnpm generate`.
// Questions with a search field: typing filters them and marks the words that matched; answers ease open and shut.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFaqSearch, type FaqEntry } from '@uispace/core/blocks/faq-search'

export interface FaqSearchProps {
  title: string
  subtitle?: string
  items: FaqEntry[]
  placeholder?: string

  /** Added to the root element's classes. */
  class?: string
}

export function FaqSearch(props: FaqSearchProps) {
  const controller = createFaqSearch({
    title: props.title,
    subtitle: props.subtitle,
    items: props.items,
    placeholder: props.placeholder,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'faq-search', controller: controller, agent: {'actions':{'toggle':'Open or close an answer: pass the question id.','clear':'Clear the search.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="faq-search" data-block="" data-us="" ref={root} class={props.class}>
      <header data-slot="block-head"><h2>{state().title}</h2><p>{state().subtitle}</p></header>
      <div data-slot="faq-search-body">
        <div data-slot="faq-search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input type="search" data-slot="faq-search-input" aria-label="Search questions" autocomplete="off" placeholder={state().placeholder} />
          <Show when={state().query}>
            <button type="button" data-slot="faq-search-clear" aria-label="Clear search" onClick={() => controller.clear()}>×</button>
          </Show>
        </div>
        <p data-slot="faq-search-count" role="status">{state().count}</p>
        <div data-slot="faq-search-list">
          <For each={state().rows} keyed={(f: any) => f.id}>
            {(f$: () => any) => (
              <div data-slot="faq-search-item" data-open={f$().open ? '' : undefined} style={{ '--i': f$().index }}>
                <h3>
                  <button type="button" data-slot="faq-search-question" aria-expanded={f$().open ? 'true' : 'false'} onClick={() => controller.toggle(f$().id)}>
                    <span>
                      <For each={f$().question} keyed={(p: any) => p.id}>
                        {(p$: () => any) => (
                          <span data-hit={p$().hit ? '' : undefined}>{p$().text}</span>
                        )}
                      </For>
                    </span>
                    <i aria-hidden="true"></i>
                  </button>
                </h3>
                <div data-slot="faq-search-answer">
                  <div>
                    <p>
                      <For each={f$().answer} keyed={(p: any) => p.id}>
                        {(p$: () => any) => (
                          <span data-hit={p$().hit ? '' : undefined}>{p$().text}</span>
                        )}
                      </For>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </For>
        </div>
        <Show when={state().empty}>
          <div data-slot="faq-search-empty">
            <p>No questions match “{state().query}”.</p>
            <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.clear()}>Clear search</button>
          </div>
        </Show>
      </div>
    </section>
  )
}
