'use client'
// Generated from registry/skeleton/skeleton.spec.mjs: edit the spec, then run `pnpm generate`.
// A shimmering placeholder shaped like what is loading; the real content fades in when it arrives.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createSkeleton } from '@uispace/core/skeleton'

export interface SkeletonProps {
  loading?: boolean
  lines?: number
  avatar?: boolean

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Skeleton(props: SkeletonProps) {
  const [controller] = useState(() => createSkeleton({ loading: props.loading, lines: props.lines, avatar: props.avatar }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setLoading(props.loading), [controller, props.loading])
  useEffect(() => controller.setLines(props.lines), [controller, props.lines])
  useEffect(() => controller.setAvatar(props.avatar), [controller, props.avatar])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'skeleton', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="skeleton-block" data-us="" ref={root} aria-busy={state.loading ? 'true' : 'false'} className={props.className}>
      {state.loading ? (
        <div data-slot="skeleton-placeholder" aria-hidden="true">
          {state.avatar ? (
            <span data-slot="skeleton" data-shape="circle"></span>
          ) : null}
          <div data-slot="skeleton-lines">
            {state.bars.map((bar) => (
              <span key={bar.id} data-slot="skeleton" style={{ '--skeleton-width': bar.width } as CSSProperties}></span>
            ))}
          </div>
        </div>
      ) : (
        <div data-slot="skeleton-content">{props.children}</div>
      )}
    </div>
  )
}
