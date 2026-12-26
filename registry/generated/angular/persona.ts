// Generated from registry/persona/persona.spec.mjs: edit the spec, then run `pnpm generate`.
// Turns any name into an avatar of its own that looks at your pointer, reacts to hover and press, and shows what a person or an agent is doing. 13 styles.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPersona, type PersonaStyle, type PersonaStatus, type PersonaTraits, type PersonaFrame, type PersonaFinish, type PersonaMotion } from '@uispace/core/persona'

@Component({
  selector: 'us-persona',
  host: { style: 'display: contents' },
  template: `
    <span data-slot="persona" data-us [attr.data-status]="state().status" [attr.class]="hostClass()" [style.--persona-size]="state().size">
      <img data-slot="persona-picture" draggable="false" [attr.src]="state().src" [attr.alt]="state().alt" />
    </span>
  `,
})
export class Persona {
  readonly name = input.required<string>()
  readonly variant = input<string | PersonaStyle>()
  readonly status = input<PersonaStatus>()
  readonly level = input<number>()
  readonly size = input<number>()
  readonly traits = input<PersonaTraits>()
  readonly brand = input<string>()
  readonly colors = input<string[]>()
  readonly frame = input<PersonaFrame>()
  readonly finish = input<PersonaFinish>()
  readonly ring = input<number>()
  readonly popOut = input<boolean>()
  readonly transparent = input<boolean>()
  readonly move = input<string>()
  readonly motion = input<PersonaMotion>()
  readonly gaze = input<number>()
  readonly hover = input<number>()
  readonly bounce = input<number>()
  readonly speed = input<number>()
  readonly decorative = input<boolean>()
  readonly moveEnd = output<{ move: string }>()
  /** The class on <us-persona>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPersona({
    name: undefined as unknown as string,
    variant: undefined,
    status: undefined,
    level: undefined,
    size: undefined,
    traits: undefined,
    brand: undefined,
    colors: undefined,
    frame: undefined,
    finish: undefined,
    ring: undefined,
    popOut: undefined,
    transparent: undefined,
    move: undefined,
    motion: undefined,
    gaze: undefined,
    hover: undefined,
    bounce: undefined,
    speed: undefined,
    decorative: undefined,
    onMoveEnd: (event) => this.moveEnd.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setName(this.name()))
    effect(() => this.controller.setVariant(this.variant()))
    effect(() => this.controller.setStatus(this.status()))
    effect(() => this.controller.setLevel(this.level()))
    effect(() => this.controller.setSize(this.size()))
    effect(() => this.controller.setTraits(this.traits()))
    effect(() => this.controller.setBrand(this.brand()))
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setFrame(this.frame()))
    effect(() => this.controller.setFinish(this.finish()))
    effect(() => this.controller.setRing(this.ring()))
    effect(() => this.controller.setPopOut(this.popOut()))
    effect(() => this.controller.setTransparent(this.transparent()))
    effect(() => this.controller.setMove(this.move()))
    effect(() => this.controller.setMotion(this.motion()))
    effect(() => this.controller.setGaze(this.gaze()))
    effect(() => this.controller.setHover(this.hover()))
    effect(() => this.controller.setBounce(this.bounce()))
    effect(() => this.controller.setSpeed(this.speed()))
    effect(() => this.controller.setDecorative(this.decorative()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="persona"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'persona', controller: this.controller, agent: {'actions':{'play':'Play a move: wink, nod, shake, hop, flip, twirl, squish, melt, burst, heart, star or dash (clay only)'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
