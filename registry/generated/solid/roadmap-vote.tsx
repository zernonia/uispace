// Generated from registry/roadmap-vote/roadmap-vote.spec.mjs: edit the spec, then run `pnpm generate`.
// A roadmap you rank: drag features into your order, see where each stands, and save your vote.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createRoadmapVote, type SortableItem, type Step } from '@uispace/core/blocks/roadmap-vote'
import { SortableList } from './sortable-list'
import { Steps } from './steps'

export interface RoadmapVoteProps {
  heading?: string
  subheading?: string
  items: SortableItem[]
  stages: Step[]
  stage?: number
  onReorder?: (event: { ids: string[] }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function RoadmapVote(props: RoadmapVoteProps) {
  const controller = createRoadmapVote({
    heading: props.heading,
    subheading: props.subheading,
    items: props.items,
    stages: props.stages,
    stage: props.stage,
    onReorder: (event) => props.onReorder?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.stages, (value) => controller.setStages(value))
  createEffect(() => props.stage, (value) => controller.setStage(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'roadmap-vote', controller: controller, agent: {'actions':{'save':'Save the vote in its current order.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="roadmap-vote" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="roadmap-vote-grid">
        <article data-slot="block-panel" data-panel="rank">
          <header data-slot="block-panel-head"><h3>Drag to rank</h3></header>
          <SortableList items={state().items} onReorder={($event) => controller.reorder($event.items)} />
          <div data-slot="block-actions">
            <small aria-live="polite">{state().top}</small>
            <button type="button" data-slot="button" data-variant="solid" disabled={!state().changed || state().saved} onClick={() => controller.save()}>{state().saveLabel}</button>
          </div>
        </article>
        <article data-slot="block-panel" data-panel="stage">
          <header data-slot="block-panel-head"><h3>Where we are</h3></header>
          <Steps items={state().stages} current={state().stage} />
        </article>
      </div>
    </section>
  )
}
