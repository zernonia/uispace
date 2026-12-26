// Generated from registry/hero-issue/hero-issue.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for something printed: an issue that opens, its pages turned with buttons or pulled over by the edge.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroIssue, type IssuePage } from '@uispace/core/blocks/hero-issue'

export interface HeroIssueProps {
  heading: string
  subheading?: string
  primary?: string
  secondary?: string
  note?: string
  masthead: string
  issue?: string
  pages: IssuePage[]
  onAction?: (event: { action: 'primary' | 'secondary' }) => void
  onTurn?: (event: { page: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroIssue(props: HeroIssueProps) {
  const controller = createHeroIssue({
    heading: props.heading,
    subheading: props.subheading,
    primary: props.primary,
    secondary: props.secondary,
    note: props.note,
    masthead: props.masthead,
    issue: props.issue,
    pages: props.pages,
    onAction: (event) => props.onAction?.(event),
    onTurn: (event) => props.onTurn?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.primary, (value) => controller.setPrimary(value))
  createEffect(() => props.secondary, (value) => controller.setSecondary(value))
  createEffect(() => props.note, (value) => controller.setNote(value))
  createEffect(() => props.masthead, (value) => controller.setMasthead(value))
  createEffect(() => props.issue, (value) => controller.setIssue(value))
  createEffect(() => props.pages, (value) => controller.setPages(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-issue', controller: controller, agent: {'actions':{'next':'Turn to the next pages.','prev':'Turn back.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-issue" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-issue-layout">
        <div data-slot="hero-issue-copy">
          <h1>{state().heading}</h1>
          <Show when={state().subheading}>
            <p data-slot="hero-issue-subheading">{state().subheading}</p>
          </Show>
          <div data-slot="hero-issue-actions">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state().primary}</button>
            <Show when={state().secondary}>
              <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onClick={() => controller.act('secondary')}>{state().secondary}</button>
            </Show>
          </div>
          <Show when={state().note}>
            <p data-slot="hero-issue-note">{state().note}</p>
          </Show>
        </div>
        <div data-slot="hero-issue-stage">
          <div data-slot="hero-issue-book" role="group" aria-label={state().issue || state().masthead} data-side={state().side}>
            <For each={state().leaves} keyed={(l: any) => l.id}>
              {(l$: () => any) => (
                <div data-slot="hero-issue-leaf" data-near={l$().near ? '' : undefined} style={{ '--z': l$().z }}>
                  <div data-slot="hero-issue-page" data-side="front" data-kind={l$().front.kind}>
                    <Show when={l$().front.image}>
                      <img draggable="false" decoding="async" src={l$().front.image} alt={l$().front.alt} />
                    </Show>
                    <Show when={l$().front.kind === 'cover'}>
                      <p data-slot="hero-issue-masthead">{state().masthead}</p>
                    </Show>
                    <div>
                      <Show when={l$().front.kicker}>
                        <small>{l$().front.kicker}</small>
                      </Show>
                      <Show when={l$().front.title}>
                        <b>{l$().front.title}</b>
                      </Show>
                      <Show when={l$().front.text}>
                        <p>{l$().front.text}</p>
                      </Show>
                    </div>
                  </div>
                  <div data-slot="hero-issue-page" data-side="back" data-kind={l$().back.kind}>
                    <Show when={l$().back.image}>
                      <img draggable="false" decoding="async" src={l$().back.image} alt={l$().back.alt} />
                    </Show>
                    <Show when={l$().back.kind === 'cover'}>
                      <p data-slot="hero-issue-masthead">{state().masthead}</p>
                    </Show>
                    <div>
                      <Show when={l$().back.kicker}>
                        <small>{l$().back.kicker}</small>
                      </Show>
                      <Show when={l$().back.title}>
                        <b>{l$().back.title}</b>
                      </Show>
                      <Show when={l$().back.text}>
                        <p>{l$().back.text}</p>
                      </Show>
                    </div>
                  </div>
                </div>
              )}
            </For>
          </div>
          <div data-slot="hero-issue-controls">
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={state().first} onClick={() => controller.prev()}>Back</button>
            <span role="status">{state().where}</span>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={state().last} onClick={() => controller.next()}>Turn the page</button>
          </div>
        </div>
      </div>
    </section>
  )
}
