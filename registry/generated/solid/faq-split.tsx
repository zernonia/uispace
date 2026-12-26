// Generated from registry/faq-split/faq-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A heading on one side and questions on the other; one answer opens at a time, its height easing open.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createFaqSplit, type Faq } from '@uispace/core/blocks/faq-split'

export interface FaqSplitProps {
  title: string
  subtitle?: string
  items: Faq[]
  open?: string

  /** Added to the root element's classes. */
  class?: string
}

export function FaqSplit(props: FaqSplitProps) {
  const controller = createFaqSplit({
    title: props.title,
    subtitle: props.subtitle,
    items: props.items,
    open: props.open,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.open, (value) => controller.setOpen(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'faq-split', controller: controller, agent: {'actions':{'toggle':'Open or close an answer: pass the question id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="faq-split" data-block="" data-us="" ref={root} class={props.class}>
      <div data-slot="faq-split-layout">
        <header data-slot="faq-split-head"><h2>{state().title}</h2><p>{state().subtitle}</p></header>
        <div data-slot="faq-split-list">
          <For each={state().rows} keyed={(f: any) => f.id}>
            {(f$: () => any) => (
              <div data-slot="faq-split-item" data-open={f$().open ? '' : undefined}>
                <h3>
                  <button type="button" data-slot="faq-split-question" aria-expanded={f$().open ? 'true' : 'false'} onClick={() => controller.toggle(f$().id)}><span>{f$().question}</span><i aria-hidden="true"></i></button>
                </h3>
                <div data-slot="faq-split-answer"><div><p>{f$().answer}</p></div></div>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  )
}
