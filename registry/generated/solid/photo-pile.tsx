// Generated from registry/photo-pile/photo-pile.spec.mjs: edit the spec, then run `pnpm generate`.
// Prints scattered on a table. Pick one up, throw it and it slides to a stop; one press lays them all out in rows.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createPhotoPile, type PilePhoto } from '@uispace/core/photo-pile'

export interface PhotoPileProps {
  photos: PilePhoto[]
  label?: string
  onPick?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PhotoPile(props: PhotoPileProps) {
  const controller = createPhotoPile({
    photos: props.photos,
    label: props.label,
    onPick: (event) => props.onPick?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.photos, (value) => controller.setPhotos(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-pile', controller: controller, agent: {'actions':{'toggle':'Lay the photos out in rows, or scatter them.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="photo-pile" role="group" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <div data-slot="photo-pile-table">
        <For each={state().photos} keyed={(p: any) => p.id}>
          {(p$: () => any) => (
            <figure data-slot="photo-pile-print" tabindex="0" role="group" data-id={p$().id} aria-label={p$().label} style={{ '--i': p$().i }}>
              <img draggable="false" decoding="async" src={p$().image} alt={p$().alt} />
              <Show when={p$().caption}>
                <figcaption aria-hidden="true">{p$().caption}</figcaption>
              </Show>
            </figure>
          )}
        </For>
      </div>
      <button type="button" data-slot="photo-pile-tidy" onClick={() => controller.toggle()}>{state().tidy ? 'Scatter' : 'Tidy up'}</button>
    </section>
  )
}
