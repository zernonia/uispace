// Retro TV: a chunky old television set on a side table, its curved screen flickering with
// colour bars, static and rolling scanlines. The pointer turns the set; a click changes the
// channel with a burst of snow.
import { Mesh, BoxGeometry, CylinderGeometry, Group, PlaneGeometry, SphereGeometry } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade, backdrop, surface } from '@uispace/scenes/three/shade'

const ROOM = /* glsl */ `
varying vec2 vUv;
uniform float uChannel;
void main() {
  vec2 p = centred(vUv);
  vec3 c = mix(uBg * 0.7, mix(uBg, uColor0, 0.25), vUv.y);
  // The screen's glow on the wall behind.
  c += loopRamp(uChannel * 0.3) * exp(-length(p - vec2(0.0, 0.05)) * 3.5) * 0.25;
  gl_FragColor = vec4(c, 1.0);
}`

const SCREEN = /* glsl */ `
uniform float uChannel;
uniform float uSnow;
void main() {
  // Barrel distortion like a curved tube.
  vec2 uv = vUv * 2.0 - 1.0;
  uv *= 1.0 + dot(uv, uv) * 0.08;
  vec2 q = uv * 0.5 + 0.5;
  float ch = mod(floor(uChannel), 3.0);
  vec3 img;
  if (ch < 0.5) {
    // Colour bars.
    float bar = floor(q.x * 7.0);
    img = loopRamp(bar / 7.0) * (q.y > 0.25 ? 1.0 : 0.4 + 0.4 * step(0.5, fract(q.x * 14.0)));
  } else if (ch < 1.5) {
    // A slow plasma show.
    img = loopRamp(fbm(vec3(q * 3.0, uTime * 0.3)) + uTime * 0.05) * 1.1;
  } else {
    // A bouncing logo on a dark field.
    vec2 b = vec2(abs(fract(uTime * 0.13) * 2.0 - 1.0), abs(fract(uTime * 0.17) * 2.0 - 1.0)) * 0.7 + 0.15;
    float logo = smoothstep(0.1, 0.09, length((q - b) * vec2(1.0, 1.4)));
    img = mix(uBg * 0.6, loopRamp(floor(uTime * 0.3) * 0.33), logo);
  }
  float noise = hash12(floor(q * vec2(220.0, 160.0)) + floor(uTime * 30.0));
  img = mix(img, vec3(noise), uSnow * 0.9 + 0.04);
  float scan = 0.85 + 0.15 * sin(q.y * 400.0);
  float roll = 0.9 + 0.1 * smoothstep(0.0, 0.05, abs(fract(q.y - uTime * 0.12) - 0.5));
  float edge = smoothstep(1.0, 0.92, max(abs(uv.x), abs(uv.y)));
  vec3 c = img * scan * roll * edge;
  c += pow(max(1.0 - length(uv - vec2(-0.4, 0.4)), 0.0), 6.0) * 0.25;
  gl_FragColor = vec4(c, 1.0);
}`

export function createRetroTv(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'retro-tv',
    (ctx) => {
      const channel = { value: 0 }
      const snow = { value: 0 }
      backdrop(ctx, ROOM, { uChannel: channel })
      const set = new Group()
      ctx.scene.add(set)
      const wood = shade(ctx, { color: 'mix(vec3(0.42, 0.24, 0.14), vec3(0.55, 0.33, 0.2), sin(vWorld.x * 30.0 + sin(vWorld.y * 9.0) * 2.0) * 0.5 + 0.5)', spec: 0.25 })
      const plastic = shade(ctx, { color: 'mix(uBg, vec3(0.75), 0.6)', spec: 0.4 })
      const dark = shade(ctx, { color: 'vec3(0.06)', spec: 0.3 })
      const cabinet = new Mesh(new BoxGeometry(3.2, 2.4, 2.2), wood)
      set.add(cabinet)
      const bezel = new Mesh(new BoxGeometry(2.3, 1.85, 0.1), plastic)
      bezel.position.set(-0.35, 0, 1.12)
      set.add(bezel)
      const screen = new Mesh(new PlaneGeometry(2.05, 1.6, 1, 1), surface(ctx, SCREEN, { uChannel: channel, uSnow: snow }))
      screen.position.set(-0.35, 0, 1.18)
      set.add(screen)
      const panel = new Mesh(new BoxGeometry(0.6, 1.85, 0.1), plastic)
      panel.position.set(1.18, 0, 1.12)
      set.add(panel)
      const knobs: Mesh[] = []
      for (const y of [0.5, 0.05]) {
        const knob = new Mesh(new CylinderGeometry(0.16, 0.16, 0.14, 20), dark)
        knob.rotation.x = Math.PI / 2
        knob.position.set(1.18, y, 1.22)
        set.add(knob)
        knobs.push(knob)
      }
      for (let i = 0; i < 5; i++) {
        const slot = new Mesh(new BoxGeometry(0.4, 0.03, 0.02), dark)
        slot.position.set(1.18, -0.35 - i * 0.1, 1.18)
        set.add(slot)
      }
      // Rabbit-ear antenna.
      for (const s of [-1, 1]) {
        const ear = new Mesh(new CylinderGeometry(0.015, 0.015, 1.6, 8), plastic)
        ear.position.set(s * 0.45, 1.9, -0.2)
        ear.rotation.z = -s * 0.5
        set.add(ear)
        const tip = new Mesh(new SphereGeometry(0.05, 10, 8), plastic)
        tip.position.set(s * 0.82, 2.58, -0.2)
        set.add(tip)
      }
      const mount = new Mesh(new SphereGeometry(0.22, 16, 10), dark)
      mount.position.set(0, 1.22, -0.2)
      set.add(mount)
      const table = new Mesh(new BoxGeometry(4.2, 0.16, 2.8), wood)
      table.position.y = -1.28
      set.add(table)
      for (const [x, z] of [[-1.8, -1.1], [1.8, -1.1], [-1.8, 1.1], [1.8, 1.1]]) {
        const leg = new Mesh(new CylinderGeometry(0.06, 0.04, 1.6, 10), dark)
        leg.position.set(x, -2.1, z)
        set.add(leg)
      }
      ctx.camera.position.set(0, 0.6, 8)
      let turn = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          turn += ((u.uPointer.value.x - 0.5) * 1.0 * u.uHover.value + Math.sin(t * 0.25) * 0.2 - turn) * (1 - Math.exp(-dt * 3))
          set.rotation.y = turn
          snow.value = Math.max(snow.value * Math.exp(-dt * 3), u.uPress.value * 0.5)
          knobs[0].rotation.y = channel.value * 1.2
        },
        press() {
          channel.value += 1
          snow.value = 1
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1.2 ? 9 / aspect : 8
          ctx.camera.lookAt(0, -0.1, 0)
        },
      }
    },
    options,
  )
}
