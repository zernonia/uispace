// Solid 2 adapter: create once the element settles, update in a split effect, destroy on cleanup.
// Written without JSX so it ships as plain compiled JS (no Solid compiler needed downstream).
import { omit, merge, onSettled, createEffect, children } from 'solid-js'
import { Dynamic, createComponent, type JSX } from '@solidjs/web'
import { createListTransition } from '@solid-primitives/transition-group'
import { createMotion, controllers, type MotionController, type MotionProps } from '@uispace/core/motion'

const KEYS = ['initial', 'animate', 'exit', 'variants', 'transition', 'whileHover', 'whilePress', 'layoutSiblings'] as const

export type MotionComponentProps = MotionProps & { as?: string; children?: JSX.Element } & JSX.HTMLAttributes<HTMLElement>

const pick = (p: MotionProps): MotionProps => ({
  initial: p.initial, animate: p.animate, exit: p.exit, variants: p.variants,
  transition: p.transition, whileHover: p.whileHover, whilePress: p.whilePress, layoutSiblings: p.layoutSiblings,
})

export function Motion(props: MotionComponentProps): JSX.Element {
  let el: HTMLElement | undefined
  let c: MotionController | undefined
  onSettled(() => {
    if (el) c = createMotion(el, pick(props))
    return () => c?.destroy()
  })
  // Compute reads the props (tracks them); apply pushes them into the controller.
  createEffect(() => JSON.stringify(pick(props)), () => c?.update(pick(props)))
  return createComponent(Dynamic as any, merge(omit(props, 'as', 'children', ...KEYS), {
    get component() { return props.as ?? 'div' },
    ref: (e: HTMLElement) => (el = e),
    get children() { return props.children },
  }))
}

/** Exit animations: removed elements stay in the DOM until their controller's exit() resolves. */
export function Presence(props: { children: JSX.Element }): JSX.Element {
  const resolved = children(() => props.children)
  const list = createListTransition(() => resolved.toArray().filter((n): n is Element => n instanceof Element), {
    onChange({ removed, finishRemoved }) {
      for (const el of removed) {
        const c = controllers.get(el)
        ;(c ? c.exit() : Promise.resolve()).then(() => finishRemoved([el]))
      }
    },
  })
  return list as unknown as JSX.Element
}

/** Low-level primitive for your own markup, as a ref: `<div ref={motion(() => props)} />`. */
export function motion(source: () => MotionProps) {
  let c: MotionController | undefined
  createEffect(() => JSON.stringify(source()), () => c?.update(source()))
  return (el: HTMLElement) => {
    onSettled(() => {
      c = createMotion(el, source())
      return () => c?.destroy()
    })
  }
}
export * from './utils'
