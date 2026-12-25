// Vinyl player: a turntable seen from above at an angle. The record's grooves catch a moving
// sheen as it spins; a click lifts or drops the tonearm, and the platter spins up or winds
// down. The pointer tilts the deck.
import { Mesh, CylinderGeometry, BoxGeometry, Group, SphereGeometry } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade, backdrop, surface } from '@uispace/scenes/three/shade'

const RECORD = /* glsl */ `
uniform float uSpin;
void main() {
  vec2 p = vLocal.xz;
  float r = length(p);
  float a = atan(p.y, p.x) + uSpin;
  // Grooves, a label in the middle and a sheen that stays put as the record turns.
  float grooves = 0.5 + 0.5 * sin(r * 260.0);
  vec3 vinyl = vec3(0.03) + grooves * 0.02;
  vec3 n = normalize(vec3(cos(atan(p.y, p.x)) * sin(r * 260.0) * 0.06, 1.0, sin(atan(p.y, p.x)) * sin(r * 260.0) * 0.06));
  vec3 v = normalize(cameraPosition - vWorld);
  vec3 h = normalize(normalize(vec3(-0.5, 0.8, 0.6)) + v);
  float sheen = pow(max(dot(n, h), 0.0), 60.0) * 1.2 + pow(abs(sin(atan(p.y, p.x) * 2.0 + 0.6)), 30.0) * 0.25 * step(0.42, r);
  vec3 c = vinyl + sheen * mix(uColor1, vec3(1.0), 0.6);
  float label = smoothstep(0.42, 0.41, r);
  vec3 paper = mix(uColor0, uColor2, step(0.0, sin(a * 1.0)) * 0.0 + smoothstep(0.2, 0.4, r)) * (0.85 + 0.15 * step(0.5, fract(a / 6.2831 * 8.0)));
  c = mix(c, paper, label);
  c = mix(c, vec3(0.8), smoothstep(0.025, 0.02, r));
  gl_FragColor = vec4(c, 1.0);
}`

const BG = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  vec3 c = mix(uBg * 0.7, mix(uBg, uColor0, 0.3), smoothstep(0.9, 0.0, length(p)));
  gl_FragColor = vec4(c, 1.0);
}`

export function createVinylPlayer(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'vinyl-player',
    (ctx) => {
      backdrop(ctx, BG)
      const spin = { value: 0 }
      const deck = new Group()
      ctx.scene.add(deck)
      const plinth = new Mesh(new BoxGeometry(5, 0.4, 3.8), shade(ctx, { color: 'mix(vec3(0.45, 0.28, 0.16), vec3(0.6, 0.38, 0.22), sin(vWorld.x * 18.0 + sin(vWorld.z * 4.0) * 3.0) * 0.5 + 0.5)', spec: 0.35 }))
      plinth.position.y = -0.2
      deck.add(plinth)
      const platter = new Mesh(new CylinderGeometry(1.62, 1.62, 0.12, 80), shade(ctx, { color: 'vec3(0.7)', spec: 0.9 }))
      platter.position.set(-0.6, 0.06, 0)
      deck.add(platter)
      const record = new Mesh(new CylinderGeometry(1.5, 1.5, 0.03, 120), surface(ctx, RECORD, { uSpin: spin }))
      record.position.set(-0.6, 0.135, 0)
      deck.add(record)
      const metal = shade(ctx, { color: 'vec3(0.8)', spec: 1.0 })
      const pivot = new Group()
      pivot.position.set(1.6, 0.25, -1.2)
      deck.add(pivot)
      pivot.add(new Mesh(new CylinderGeometry(0.2, 0.24, 0.3, 24), metal))
      const arm = new Mesh(new CylinderGeometry(0.035, 0.035, 2.4, 12), metal)
      arm.rotation.z = Math.PI / 2
      arm.position.set(-1.2, 0.18, 0)
      const head = new Mesh(new BoxGeometry(0.34, 0.08, 0.18), shade(ctx, { color: 'uColor0', spec: 0.6 }))
      head.position.set(-2.45, 0.12, 0)
      const weight = new Mesh(new CylinderGeometry(0.12, 0.12, 0.25, 16), metal)
      weight.rotation.z = Math.PI / 2
      weight.position.set(0.35, 0.18, 0)
      pivot.add(arm, head, weight)
      for (const [x, z] of [[1.9, 1.2], [1.4, 1.2]]) {
        const knob = new Mesh(new CylinderGeometry(0.14, 0.14, 0.12, 20), shade(ctx, { color: 'uColor1', spec: 0.5 }))
        knob.position.set(x, 0.06, z)
        deck.add(knob)
      }
      const led = new Mesh(new SphereGeometry(0.05, 10, 8), shade(ctx, { color: 'vec3(0.2)', emit: 'mix(vec3(0.0), uColor2 * 2.0, uPlay)', head: 'uniform float uPlay;' }, { uPlay: { value: 1 } }))
      led.position.set(2.2, 0.03, 1.5)
      deck.add(led)
      const play = (led.material as { uniforms: Record<string, { value: number }> }).uniforms.uPlay
      ctx.camera.position.set(0, 5.2, 5.4)
      ctx.camera.lookAt(0, -0.2, 0)
      let playing = true
      let rate = 1
      let swing = 0
      return {
        update(dt) {
          const u = ctx.uniforms
          rate += ((playing ? 1 : 0) - rate) * (1 - Math.exp(-dt * (playing ? 3 : 1.2)))
          spin.value -= dt * rate * 3.5
          play.value = rate
          // The arm swings in over the record when playing and rests at the side when not.
          swing += ((playing ? 0.38 : 0) - swing) * (1 - Math.exp(-dt * 3))
          pivot.rotation.y = swing
          pivot.position.y = 0.25 + (playing ? 0 : 0.08) * (1 - swing / 0.38)
          deck.rotation.x = (u.uPointer.value.y - 0.5) * -0.3 * u.uHover.value
          deck.rotation.y = (u.uPointer.value.x - 0.5) * 0.5 * u.uHover.value
        },
        press() {
          playing = !playing
        },
        resize(aspect) {
          ctx.camera.position.setLength(7.6 * Math.max(1, 1.45 / aspect))
        },
      }
    },
    options,
  )
}
