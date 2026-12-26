'use client'
// Generated from registry/prose/prose.spec.mjs: edit the spec, then run `pnpm generate`.
// Readable typography for rich text you don't control: headings, lists, quotes, code and tables.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createProse } from '@uispace/core/prose'

export interface ProseProps {

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Prose(props: ProseProps) {
  const [controller] = useState(() => createProse({  }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'prose', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="prose" data-us="" ref={root} className={props.className}>{props.children}</div>
  )
}
