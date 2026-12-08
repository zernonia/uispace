'use client'
// Generated from registry/badge/badge.spec.mjs: edit the spec, then run `pnpm generate`.
// A small label for status, counts and tags.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createBadge, type BadgeVariant } from '@uiverse/core/badge'

export interface BadgeProps {
  variant?: BadgeVariant

  children?: ReactNode
}

export function Badge(props: BadgeProps) {
  const [controller] = useState(() => createBadge({ variant: props.variant }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setVariant(props.variant), [controller, props.variant])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="badge" ref={root} data-variant={state.variant ?? 'default'}>{props.children}</span>
  )
}
