// Torii at dusk: a vermilion shrine gate standing in still water, mist low on the surface,
// paper lanterns floating past and the moon rising behind. The pointer swings the view around
// the gate; a click lights the lanterns brighter.
import { Mesh, BoxGeometry, CylinderGeometry, Group, PlaneGeometry, InstancedMesh, Object3D, SphereGeometry } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade, backdrop, surface } from '@uispace/scenes/three/shade'

const SKY = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  vec3 c = mix(mix(uColor2, vec3(1.0, 0.6, 0.45), 0.45), mix(uBg, uColor0, 0.35), smoothstep(-0.05, 0.5, p.y));
  float moon = length(p - vec2(0.28, 0.2));
  c += vec3(1.0, 0.95, 0.85) * (smoothstep(0.075, 0.07, moon) + exp(-moon * 9.0) * 0.25);
  // Distant hills.
  float hill = 0.02 + sin(p.x * 3.0 + 1.0) * 0.03 + snoise(vec3(p.x * 4.0, 0.0, 2.0)) * 0.02;
  c = mix(c, mix(uBg, uColor0, 0.3) * 0.7, smoothstep(hill + 0.002, hill - 0.002, p.y) * step(0.0, p.y));
  gl_FragColor = vec4(c, 1.0);
}`

const WATER = /* glsl */ `
void main() {
  vec2 q = vWorld.xz;
  float ripple = snoise(vec3(q * vec2(0.6, 2.4), uTime * 0.25)) * 0.5 + 0.5;
  vec3 sky = mix(mix(uColor2, vec3(1.0, 0.6, 0.45), 0.45), mix(uBg, uColor0, 0.35), smoothstep(-6.0, -30.0, vWorld.z));
  vec3 c = sky * (0.45 + ripple * 0.25);
  // The gate's red reflection, broken by the ripples.
  float gate = smoothstep(1.4, 0.0, abs(vWorld.x + (ripple - 0.5) * 0.3)) * smoothstep(-4.0, 0.0, vWorld.z) * smoothstep(3.0, 0.0, vWorld.z);
  c = mix(c, vec3(0.6, 0.12, 0.08), gate * 0.35);
  // Mist hanging over the water.
  float mist = fbm(vec3(q * 0.25 + vec2(uTime * 0.05, 0.0), 1.0)) * 0.5 + 0.5;
  c = mix(c, mix(uColor2, vec3(1.0), 0.6), smoothstep(0.45, 0.9, mist) * 0.35);
  float far = smoothstep(4.0, 26.0, length(vWorld - cameraPosition));
  c = mix(c, mix(uColor2, vec3(1.0, 0.7, 0.55), 0.45), far * 0.7);
  gl_FragColor = vec4(c, 1.0);
}`

export function createToriiDusk(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'torii-dusk',
    (ctx) => {
      backdrop(ctx, SKY)
      const glow = { value: 0.6 }
      const water = new Mesh(new PlaneGeometry(80, 80), surface(ctx, WATER))
      water.rotation.x = -Math.PI / 2
      ctx.scene.add(water)
      const red = shade(ctx, { color: 'vec3(0.78, 0.16, 0.09) * (0.8 + 0.2 * smoothstep(-1.0, 2.0, vWorld.y))', spec: 0.15 })
      const black = shade(ctx, { color: 'vec3(0.06)', spec: 0.2 })
      const gate = new Group()
      for (const x of [-1.1, 1.1]) {
        const post = new Mesh(new CylinderGeometry(0.11, 0.13, 3.2, 20), red)
        post.position.set(x, 1.2, 0)
        gate.add(post)
        const foot = new Mesh(new CylinderGeometry(0.15, 0.15, 0.25, 20), black)
        foot.position.set(x, -0.3, 0)
        gate.add(foot)
      }
      const nuki = new Mesh(new BoxGeometry(2.7, 0.14, 0.12), red)
      nuki.position.y = 2.2
      const kasagi = new Mesh(new BoxGeometry(3.3, 0.16, 0.22), black)
      kasagi.position.y = 2.95
      const shimaki = new Mesh(new BoxGeometry(3.0, 0.14, 0.2), red)
      shimaki.position.y = 2.78
      const gakuzuka = new Mesh(new BoxGeometry(0.12, 0.5, 0.1), red)
      gakuzuka.position.y = 2.5
      gate.add(nuki, kasagi, shimaki, gakuzuka)
      // Upswept ends of the top beam.
      for (const s of [-1, 1]) {
        const tip = new Mesh(new BoxGeometry(0.4, 0.14, 0.22), black)
        tip.position.set(s * 1.75, 3.0, 0)
        tip.rotation.z = s * 0.25
        gate.add(tip)
      }
      ctx.scene.add(gate)
      // Floating lanterns: little glowing spheres drifting past on the water.
      const N = 14
      const lanterns = new InstancedMesh(new SphereGeometry(0.09, 16, 10), shade(ctx, { color: 'vec3(1.0, 0.6, 0.25)', emit: 'vec3(1.0, 0.55, 0.2) * uGlow', head: 'uniform float uGlow;' }, { uGlow: glow }), N)
      lanterns.frustumCulled = false
      ctx.scene.add(lanterns)
      const seeds = Array.from({ length: N }, () => ({ x: (Math.random() - 0.5) * 14, z: Math.random() * 8 - 4, s: 0.15 + Math.random() * 0.2 }))
      const dummy = new Object3D()
      let angle = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          angle += ((u.uPointer.value.x - 0.5) * 1.2 * u.uHover.value + Math.sin(t * 0.1) * 0.15 - angle) * (1 - Math.exp(-dt * 2))
          // Far enough back that a narrow box still holds the whole gate.
          const away = 9 * Math.max(1, 0.95 / ctx.aspect)
          ctx.camera.position.set(Math.sin(angle) * away, 1.3 + (u.uPointer.value.y - 0.5) * 0.8, Math.cos(angle) * away)
          ctx.camera.lookAt(0, 1.3, 0)
          glow.value += (0.6 + u.uPress.value * 1.4 - glow.value) * (1 - Math.exp(-dt * 4))
          seeds.forEach((l, i) => {
            l.x += l.s * dt
            if (l.x > 7) l.x = -7
            dummy.position.set(l.x, 0.08 + Math.sin(t * 2 + i) * 0.02, l.z)
            dummy.updateMatrix()
            lanterns.setMatrixAt(i, dummy.matrix)
          })
          lanterns.instanceMatrix.needsUpdate = true
        },
        press() {
          glow.value = 2.5
        },
      }
    },
    options,
  )
}
