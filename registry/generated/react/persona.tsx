'use client'
// Generated from registry/persona/persona.spec.mjs: edit the spec, then run `pnpm generate`.
// Turns any name into an avatar of its own that looks at your pointer, reacts to hover and press, and shows what a person or an agent is doing. 13 styles.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  className?: string
}

export function Persona(props: PersonaProps) {
  const [controller] = useState(() => createPersona({ name: props.name, variant: props.variant, status: props.status, level: props.level, size: props.size, traits: props.traits, brand: props.brand, colors: props.colors, frame: props.frame, finish: props.finish, ring: props.ring, popOut: props.popOut, transparent: props.transparent, move: props.move, motion: props.motion, gaze: props.gaze, hover: props.hover, bounce: props.bounce, speed: props.speed, decorative: props.decorative }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onMoveEnd: props.onMoveEnd })
  })
  useEffect(() => controller.setName(props.name), [controller, props.name])
  useEffect(() => controller.setVariant(props.variant), [controller, props.variant])
  useEffect(() => controller.setStatus(props.status), [controller, props.status])
  useEffect(() => controller.setLevel(props.level), [controller, props.level])
  useEffect(() => controller.setSize(props.size), [controller, props.size])
  useEffect(() => controller.setTraits(props.traits), [controller, props.traits])
  useEffect(() => controller.setBrand(props.brand), [controller, props.brand])
  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setFrame(props.frame), [controller, props.frame])
  useEffect(() => controller.setFinish(props.finish), [controller, props.finish])
  useEffect(() => controller.setRing(props.ring), [controller, props.ring])
  useEffect(() => controller.setPopOut(props.popOut), [controller, props.popOut])
  useEffect(() => controller.setTransparent(props.transparent), [controller, props.transparent])
  useEffect(() => controller.setMove(props.move), [controller, props.move])
  useEffect(() => controller.setMotion(props.motion), [controller, props.motion])
  useEffect(() => controller.setGaze(props.gaze), [controller, props.gaze])
  useEffect(() => controller.setHover(props.hover), [controller, props.hover])
  useEffect(() => controller.setBounce(props.bounce), [controller, props.bounce])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => controller.setDecorative(props.decorative), [controller, props.decorative])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'persona', controller: controller, agent: {'actions':{'play':'Play a move: wink, nod, shake, hop, flip, twirl, squish, melt, burst, heart, star or dash (clay only)'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="persona" data-us="" ref={root} data-status={state.status} className={props.className} style={{ '--persona-size': state.size } as CSSProperties}>
      <img data-slot="persona-picture" draggable="false" src={state.src} alt={state.alt} />
    </span>
  )
}
