// React adapter: create in a layout effect, update every render, destroy on unmount.
// Presence keeps removed children rendered until their exit animation resolves.
import { createElement, createContext, useContext, useEffect, useLayoutEffect, useReducer, useRef, Children, isValidElement, type ReactElement, type ReactNode, type Key } from 'react'
import { createMotion, type MotionController, type MotionProps } from '@uispace/core/motion'

type Ctx = { present: boolean; done: () => void } | null
const PresenceCtx = /* @__PURE__ */ createContext<Ctx>(null)

export function Motion({ as = 'div', initial, animate, exit, variants, transition, whileHover, whilePress, layoutSiblings, children, ...rest }: MotionProps & { as?: string; children?: ReactNode; [k: string]: any }) {
  const ref = useRef<HTMLElement>(null)
  const c = useRef<MotionController | undefined>(undefined)
  const presence = useContext(PresenceCtx)
  const props = { initial, animate, exit, variants, transition, whileHover, whilePress, layoutSiblings }
  useLayoutEffect(() => {
    c.current = createMotion(ref.current!, props)
    return () => c.current?.destroy()
  }, [])
  useEffect(() => { c.current?.update(props) })
  useEffect(() => {
    if (presence && !presence.present) c.current?.exit().then(presence.done)
  }, [presence?.present])
  return createElement(as, { ref, ...rest }, children)
}

export function Presence({ children }: { children: ReactNode }) {
  const [, rerender] = useReducer((x: number) => x + 1, 0)
  const rendered = useRef<ReactElement[]>([])
  const current = Children.toArray(children).filter(isValidElement) as ReactElement[]
  const keys = new Set<Key | null>(current.map((el) => el.key))
  const out = [...current]
  rendered.current.forEach((el, i) => {
    if (!keys.has(el.key)) out.splice(Math.min(i, out.length), 0, el)
  })
  rendered.current = out
  return out.map((el) =>
    createElement(PresenceCtx.Provider, {
      key: el.key,
      value: {
        present: keys.has(el.key),
        done: () => { rendered.current = rendered.current.filter((e) => e.key !== el.key); rerender() },
      },
    }, el),
  )
}
export * from './utils'
