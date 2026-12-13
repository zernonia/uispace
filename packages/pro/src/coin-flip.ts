// Coin flip: a heavy gold coin spinning on its edge on a dark table, wobbling as it slows. A
// click tosses it high; it tumbles, lands, and settles with a ringing wobble.
import { Mesh, CylinderGeometry, PlaneGeometry, Group, Vector3 } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade, surface } from '@uispace/scenes/three/shade'

const TABLE = /* glsl */ `
uniform vec3 uCoin;
void main() {
  float r = length(vWorld.xz - uCoin.xz);
  vec3 c = uBg * 0.9 * (0.9 + 0.1 * smoothstep(8.0, 0.0, length(vWorld.xz)));
  // Soft shadow that shrinks as the coin rises.
  c *= 1.0 - smoothstep(1.4 + uCoin.y * 0.6, 0.0, r) * 0.55 / (1.0 + uCoin.y * 0.8);
  // Warm reflected light.
  c += mix(vec3(1.0, 0.75, 0.3), uColor1, 0.2) * exp(-r * 1.4) * 0.12;
  gl_FragColor = vec4(c, 1.0);
}`

export function createCoinFlip(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'coin-flip',
    (ctx) => {
      const coinPos = { value: new Vector3() }
      const table = new Mesh(new PlaneGeometry(40, 40), surface(ctx, TABLE, { uCoin: coinPos }))
      table.rotation.x = -Math.PI / 2
      ctx.scene.add(table)
      // Gold faces with a raised rim and a star, reeded edge.
      const gold = shade(ctx, {
        head: `vec3 gold(vec3 p) {
  vec3 lo = vec3(0.78, 0.55, 0.18), hi = vec3(1.0, 0.86, 0.48);
  float r = length(p.xz);
  if (abs(p.y) < 0.069) return mix(lo, hi, step(0.5, fract(atan(p.z, p.x) * 24.0)));
  // Raised rim, a ring of dots and a five-point star in the middle.
  float rim = smoothstep(0.84, 0.87, r);
  float dots = smoothstep(0.03, 0.02, length(vec2(r - 0.74, sin(atan(p.z, p.x) * 18.0) * 0.06)));
  float star = smoothstep(0.42, 0.4, r * (1.0 + 0.45 * sin(atan(p.z, p.x) * 5.0 + 1.57)));
  return mix(lo * 0.9, hi, 0.35 + rim * 0.5 + dots * 0.5 + star * 0.55);
}`,
        color: 'gold(vLocal)',
        spec: 1.6,
      })
      const coin = new Group()
      coin.add(new Mesh(new CylinderGeometry(1, 1, 0.14, 80), gold))
      ctx.scene.add(coin)
      ctx.camera.position.set(0, 3.2, 6)
      ctx.camera.lookAt(0, 0.6, 0)
      // A toy model: height with gravity, a spin about the coin's diameter, and a precessing
      // lean that grows as the spin slows.
      let y = 1
      let vy = 0
      let spin = 0
      let rate = 9
      let tumble = 0
      let tumbleRate = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          vy -= 18 * dt
          y += vy * dt
          if (y < 1) {
            y = 1
            vy = Math.abs(vy) > 2 ? -vy * 0.3 : 0
            tumbleRate *= 0.3
          }
          tumble += tumbleRate * dt
          if (y <= 1.001) tumble += (Math.round(tumble / Math.PI) * Math.PI - tumble) * (1 - Math.exp(-dt * 3))
          rate += (Math.max(4, 9 - (t % 12) * 0.4) + u.uHover.value * 2 - rate) * (1 - Math.exp(-dt * 1.5))
          spin += rate * dt
          const lean = 0.2 / Math.max(rate * 0.2, 0.6) + (u.uPointer.value.x - 0.5) * 0.3 * u.uHover.value
          coin.position.set(0, y, 0)
          coin.rotation.set(Math.PI / 2 + tumble, spin, lean)
          coinPos.value.set(0, y - 1, 0)
        },
        press() {
          vy = 11
          tumbleRate = 16 + Math.random() * 6
        },
        resize(aspect) {
          ctx.camera.position.setLength(aspect < 1.2 ? 7.5 / aspect : 6.8)
          ctx.camera.lookAt(0, 0.9, 0)
        },
      }
    },
    options,
  )
}
