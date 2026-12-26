// Generated from registry/skeleton/skeleton.spec.mjs: edit the spec, then run `pnpm generate`.
// A shimmering placeholder shaped like what is loading; the real content fades in when it arrives.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSkeleton } from '@uispace/core/skeleton'

export interface SkeletonProps {
  loading?: boolean
  lines?: number
  avatar?: boolean

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Skeleton(props: SkeletonProps) {
  const controller = createSkeleton({
    loading: props.loading,
    lines: props.lines,
    avatar: props.avatar,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.loading, (value) => controller.setLoading(value))
  createEffect(() => props.lines, (value) => controller.setLines(value))
  createEffect(() => props.avatar, (value) => controller.setAvatar(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'skeleton', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="skeleton-block" data-us="" ref={root} aria-busy={state().loading ? 'true' : 'false'} class={props.class}>
      <Show when={state().loading} fallback={<div data-slot="skeleton-content">{props.children}</div>}>
        <div data-slot="skeleton-placeholder" aria-hidden="true">
          <Show when={state().avatar}>
            <span data-slot="skeleton" data-shape="circle"></span>
          </Show>
          <div data-slot="skeleton-lines">
            <For each={state().bars} keyed={(bar: any) => bar.id}>
              {(bar$: () => any) => (
                <span data-slot="skeleton" style={{ '--skeleton-width': bar$().width }}></span>
              )}
            </For>
          </div>
        </div>
      </Show>
    </div>
  )
}
