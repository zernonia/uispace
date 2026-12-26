'use client'
// Generated from registry/badge/badge.spec.mjs: edit the spec, then run `pnpm generate`.
// A small label for status, counts and tags.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createBadge, type BadgeVariant } from '@uispace/core/badge'

export interface BadgeProps {
  variant?: BadgeVariant

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Badge(props: BadgeProps) {
  const [controller] = useState(() => createBadge({ variant: props.variant }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setVariant(props.variant), [controller, props.variant])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'badge', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="badge" data-us="" ref={root} data-variant={state.variant ?? 'default'} className={props.className}>{props.children}</span>
  )
}
