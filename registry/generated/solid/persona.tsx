// Generated from registry/persona/persona.spec.mjs: edit the spec, then run `pnpm generate`.
// Turns any name into an avatar of its own that looks at your pointer, reacts to hover and press, and shows what a person or an agent is doing. 13 styles.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createPersona, type PersonaStyle, type PersonaStatus, type PersonaTraits, type PersonaFrame, type PersonaFinish, type PersonaMotion } from '@uispace/core/persona'

export interface PersonaProps {
  name: string
  variant?: string | PersonaStyle
  status?: PersonaStatus
  level?: number
  size?: number
  traits?: PersonaTraits
  brand?: string
  colors?: string[]
  frame?: PersonaFrame
  finish?: PersonaFinish
  ring?: number
  popOut?: boolean
  transparent?: boolean
  move?: string
  motion?: PersonaMotion
  gaze?: number
  hover?: number
  bounce?: number
  speed?: number
  decorative?: boolean
  onMoveEnd?: (event: { move: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function Persona(props: PersonaProps) {
  const controller = createPersona({
    name: props.name,
    variant: props.variant,
    status: props.status,
    level: props.level,
    size: props.size,
    traits: props.traits,
    brand: props.brand,
    colors: props.colors,
    frame: props.frame,
    finish: props.finish,
    ring: props.ring,
    popOut: props.popOut,
    transparent: props.transparent,
    move: props.move,
    motion: props.motion,
    gaze: props.gaze,
    hover: props.hover,
    bounce: props.bounce,
    speed: props.speed,
    decorative: props.decorative,
    onMoveEnd: (event) => props.onMoveEnd?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.name, (value) => controller.setName(value))
  createEffect(() => props.variant, (value) => controller.setVariant(value))
  createEffect(() => props.status, (value) => controller.setStatus(value))
  createEffect(() => props.level, (value) => controller.setLevel(value))
  createEffect(() => props.size, (value) => controller.setSize(value))
  createEffect(() => props.traits, (value) => controller.setTraits(value))
  createEffect(() => props.brand, (value) => controller.setBrand(value))
  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.frame, (value) => controller.setFrame(value))
  createEffect(() => props.finish, (value) => controller.setFinish(value))
  createEffect(() => props.ring, (value) => controller.setRing(value))
  createEffect(() => props.popOut, (value) => controller.setPopOut(value))
  createEffect(() => props.transparent, (value) => controller.setTransparent(value))
  createEffect(() => props.move, (value) => controller.setMove(value))
  createEffect(() => props.motion, (value) => controller.setMotion(value))
  createEffect(() => props.gaze, (value) => controller.setGaze(value))
  createEffect(() => props.hover, (value) => controller.setHover(value))
  createEffect(() => props.bounce, (value) => controller.setBounce(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  createEffect(() => props.decorative, (value) => controller.setDecorative(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'persona', controller: controller, agent: {'actions':{'play':'Play a move: wink, nod, shake, hop, flip, twirl, squish, melt, burst, heart, star or dash (clay only)'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="persona" data-us="" ref={root} data-status={state().status} class={props.class} style={{ '--persona-size': state().size }}>
      <img data-slot="persona-picture" draggable="false" src={state().src} alt={state().alt} />
    </span>
  )
}
