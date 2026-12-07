// Solid adapter: create on mount, update in an effect, destroy on cleanup. No behaviour.
// Written without JSX so it ships as plain compiled JS (no Solid compiler needed downstream).
import { splitProps, mergeProps, onMount, onCleanup, createEffect, createComponent, type JSX } from 'solid-js'
import { Dynamic } from 'solid-js/web'
import { TransitionGroup } from 'solid-transition-group'
import { createMotion, controllers, type MotionController, type MotionProps } from '@uiverse/core/motion'

const KEYS = ['initial', 'animate', 'exit', 'variants', 'transition', 'whileHover', 'whilePress', 'layoutSiblings'] as const

export type MotionComponentProps = MotionProps & { as?: string; children?: JSX.Element } & JSX.HTMLAttributes<HTMLElement>

export function Motion(props: MotionComponentProps): JSX.Element {
  const [local, motionProps, rest] = splitProps(props, ['as', 'children'], KEYS)
  let el!: HTMLElement
  let c: MotionController | undefined
  onMount(() => { c = createMotion(el, { ...motionProps }) })
  createEffect(() => {
    const next: MotionProps = { ...motionProps, animate: motionProps.animate } // reading the props tracks them
    c?.update(next)
  })
  onCleanup(() => c?.destroy())
  return createComponent(Dynamic, mergeProps(rest, {
    component: local.as ?? 'div',
    ref: (e: HTMLElement) => (el = e),
    get children() { return local.children },
  }))
}

/** Exit animations: solid-transition-group keeps the node until done(). */
export function Presence(props: { children: JSX.Element }): JSX.Element {
  const onExit = (el: Element, done: () => void) => {
    const c = controllers.get(el)
    c ? c.exit().then(done) : done()
  }
  return createComponent(TransitionGroup, { onExit, get children() { return props.children } })
}

/** Low-level primitive for your own markup: call inside a component with a getter for the element and one for the props. */
export function createMotionPrimitive(target: () => HTMLElement | undefined, props: () => MotionProps) {
  let c: MotionController | undefined
  onMount(() => { const el = target(); if (el) c = createMotion(el, props()) })
  createEffect(() => { const p = props(); c?.update(p) })
  onCleanup(() => c?.destroy())
}
