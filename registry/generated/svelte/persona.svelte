<script lang="ts">
  // Generated from registry/persona/persona.spec.mjs: edit the spec, then run `pnpm generate`.
  // Turns any name into an avatar of its own that looks at your pointer, reacts to hover and press, and shows what a person or an agent is doing. 13 styles.
  import { onMount, untrack } from 'svelte'
  import { createPersona, type PersonaStyle, type PersonaStatus, type PersonaTraits, type PersonaFrame, type PersonaFinish, type PersonaMotion } from '@uispace/core/persona'

  let { name, variant, status, level, size, traits, brand, colors, frame, finish, ring, popOut, transparent, move, motion, gaze, hover, bounce, speed, decorative, onmoveend, class: className }: {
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
    onmoveend?: (event: { move: string }) => void
    class?: string
  } = $props()

  const controller = createPersona({
    name: untrack(() => name),
    variant: untrack(() => variant),
    status: untrack(() => status),
    level: untrack(() => level),
    size: untrack(() => size),
    traits: untrack(() => traits),
    brand: untrack(() => brand),
    colors: untrack(() => colors),
    frame: untrack(() => frame),
    finish: untrack(() => finish),
    ring: untrack(() => ring),
    popOut: untrack(() => popOut),
    transparent: untrack(() => transparent),
    move: untrack(() => move),
    motion: untrack(() => motion),
    gaze: untrack(() => gaze),
    hover: untrack(() => hover),
    bounce: untrack(() => bounce),
    speed: untrack(() => speed),
    decorative: untrack(() => decorative),
    onMoveEnd: (event) => onmoveend?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setName(name))
  $effect(() => controller.setVariant(variant))
  $effect(() => controller.setStatus(status))
  $effect(() => controller.setLevel(level))
  $effect(() => controller.setSize(size))
  $effect(() => controller.setTraits(traits))
  $effect(() => controller.setBrand(brand))
  $effect(() => controller.setColors(colors))
  $effect(() => controller.setFrame(frame))
  $effect(() => controller.setFinish(finish))
  $effect(() => controller.setRing(ring))
  $effect(() => controller.setPopOut(popOut))
  $effect(() => controller.setTransparent(transparent))
  $effect(() => controller.setMove(move))
  $effect(() => controller.setMotion(motion))
  $effect(() => controller.setGaze(gaze))
  $effect(() => controller.setHover(hover))
  $effect(() => controller.setBounce(bounce))
  $effect(() => controller.setSpeed(speed))
  $effect(() => controller.setDecorative(decorative))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'persona', controller: controller, agent: {'actions':{'play':'Play a move: wink, nod, shake, hop, flip, twirl, squish, melt, burst, heart, star or dash (clay only)'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="persona" data-us="" bind:this={root} data-status={view.status} class={className} style:--persona-size={view.size}>
  <img data-slot="persona-picture" draggable="false" src={view.src} alt={view.alt} />
</span>
