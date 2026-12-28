// Generated from registry/photo-sphere/photo-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// Photographs all round a globe. Flick it and it spins on; press one and it comes to the front with its name.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createPhotoSphere, type SpherePhoto } from '@uispace/core/photo-sphere'

export interface PhotoSphereProps {
  items: SpherePhoto[]
  spin?: number
  label?: string
  onSelect?: (event: { item: SpherePhoto }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PhotoSphere(props: PhotoSphereProps) {
  const controller = createPhotoSphere({
    items: props.items,
    spin: props.spin,
    label: props.label,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.spin, (value) => controller.setSpin(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-sphere', controller: controller, agent: {'actions':{'pick':'Bring a photo to the front: pass its id.','clear':'Put it back.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="photo-sphere" role="group" data-us="" ref={root} aria-label={state().label} data-picked={state().picked ? '' : undefined} class={props.class}>
      <div data-slot="photo-sphere-ball">
        <For each={state().tiles} keyed={(t: any) => t.key}>
          {(t$: () => any) => (
            <button type="button" data-slot="photo-sphere-tile" data-at={t$().at} tabindex={t$().real ? 0 : -1} aria-hidden={t$().real ? undefined : 'true'} aria-label={t$().label} data-on={t$().on ? '' : undefined} onClick={() => controller.pick(t$().id, t$().at)} style={{ '--lon': t$().lon, '--lat': t$().lat }}>
              <img alt="" draggable="false" decoding="async" src={t$().image} />
            </button>
          )}
        </For>
      </div>
      <p data-slot="photo-sphere-label" role="status">{state().picked}</p>
    </div>
  )
}
