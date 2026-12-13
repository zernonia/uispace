// Card fan: a hand of glossy cards fanned out in 3D. The card under the pointer rises out of the
// fan and turns toward you; a click shuffles the hand, the cards riffling into a new order.
import { Mesh, BoxGeometry, Group, Vector3 } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade, backdrop } from '@uispace/scenes/three/shade'

const N = 7

const FELT = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  vec3 c = mix(mix(uBg, uColor0, 0.18), uBg * 0.6, smoothstep(0.1, 0.9, length(p)));
  c *= 0.96 + 0.04 * snoise(vec3(vUv * uResolution / 3.0, 0.0));
  gl_FragColor = vec4(c, 1.0);
}`

export function createCardFan(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'card-fan',
    (ctx) => {
      backdrop(ctx, FELT)
      const fan = new Group()
      fan.position.y = -1.6
      ctx.scene.add(fan)
      const cards = Array.from({ length: N }, (_, i) => {
        const hue = i / (N - 1)
        const face = shade(ctx, {
          head: `float card(vec2 p) { return step(abs(p.x), 0.6) * step(abs(p.y), 0.9); }`,
          // A face with a big suit-like mark and corner pips, tinted along the hand.
          color: `mix(vec3(0.97), ramp(${hue.toFixed(3)}), smoothstep(0.32, 0.3, length(vLocal.xy * vec2(1.0, 0.8))) + smoothstep(0.07, 0.05, length(vLocal.xy - vec2(-0.42, 0.68))) + smoothstep(0.07, 0.05, length(vLocal.xy - vec2(0.42, -0.68)))) * (vLocal.z > 0.0 ? 1.0 : 0.0) + (vLocal.z > 0.0 ? vec3(0.0) : mix(uColor0, uColor2, step(0.5, fract((vLocal.x + vLocal.y) * 6.0))) * 0.7)`,
          spec: 0.8,
        })
        const card = new Mesh(new BoxGeometry(1.4, 2.1, 0.02), face)
        const holder = new Group()
        holder.add(card)
        fan.add(holder)
        return { holder, card, slot: i, lift: 0 }
      })
      const tmp = new Vector3()
      let shuffle = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          shuffle = Math.max(0, shuffle - dt * 1.6)
          // Which card is under the pointer: the nearest along the fan's arc.
          const pick = u.uHover.value > 0.3 ? Math.round((u.uPointer.value.x * 1.2 - 0.1) * (N - 1)) : -1
          for (const c of cards) {
            const s = c.slot
            const angle = ((s - (N - 1) / 2) / N) * 1.6
            const target = pick === s ? 1 : 0
            c.lift += (target - c.lift) * (1 - Math.exp(-dt * 8))
            const riffle = Math.sin(shuffle * Math.PI) * (s % 2 ? 1 : -1)
            c.holder.rotation.z = -angle + riffle * 0.6
            c.holder.position.set(riffle * 1.6, 0, s * 0.03)
            c.card.position.set(0, 2.4 + c.lift * 0.6, c.lift * 0.4)
            c.card.rotation.set(-c.lift * 0.15, Math.sin(t * 0.8 + s) * 0.05, angle * c.lift)
          }
          fan.rotation.x = -0.25 + (0.5 - u.uPointer.value.y) * 0.2 * u.uHover.value
          fan.getWorldPosition(tmp)
        },
        press() {
          shuffle = 1
          // A new order, applied halfway through the riffle.
          setTimeout(() => {
            const order = cards.map((c) => c.slot).sort(() => Math.random() - 0.5)
            cards.forEach((c, i) => (c.slot = order[i]))
          }, 300)
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1.2 ? 8 / aspect : 7.5
        },
      }
    },
    options,
  )
}
