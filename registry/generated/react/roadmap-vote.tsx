'use client'
// Generated from registry/roadmap-vote/roadmap-vote.spec.mjs: edit the spec, then run `pnpm generate`.
// A roadmap you rank: drag features into your order, see where each stands, and save your vote.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function RoadmapVote(props: RoadmapVoteProps) {
  const [controller] = useState(() => createRoadmapVote({ heading: props.heading, subheading: props.subheading, items: props.items, stages: props.stages, stage: props.stage }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onReorder: props.onReorder })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setStages(props.stages), [controller, props.stages])
  useEffect(() => controller.setStage(props.stage), [controller, props.stage])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'roadmap-vote', controller: controller, agent: {'actions':{'save':'Save the vote in its current order.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="roadmap-vote" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="roadmap-vote-grid">
        <article data-slot="block-panel" data-panel="rank">
          <header data-slot="block-panel-head"><h3>Drag to rank</h3></header>
          <SortableList items={state.items} onReorder={($event) => controller.reorder($event.items)} />
          <div data-slot="block-actions">
            <small aria-live="polite">{state.top}</small>
            <button type="button" data-slot="button" data-variant="solid" disabled={!state.changed || state.saved} onClick={() => controller.save()}>{state.saveLabel}</button>
          </div>
        </article>
        <article data-slot="block-panel" data-panel="stage">
          <header data-slot="block-panel-head"><h3>Where we are</h3></header>
          <Steps items={state.stages} current={state.stage} />
        </article>
      </div>
    </section>
  )
}
