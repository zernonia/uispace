// Jellyfish: translucent jellyfish pulsing through deep water, their bells contracting to push
// them along while long tentacles trail behind. They drift toward the pointer; a click makes
// them all pulse at once.
import { Mesh, SphereGeometry, Group, BufferGeometry, BufferAttribute, LineSegments, AdditiveBlending, PlaneGeometry, Vector3 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const JELLIES = 5
const TENTACLES = 10
const SEGMENTS = 14

const BELL_VERTEX = /* glsl */ `
uniform float uBeat;
varying vec3 vNormal;
varying vec3 vView;
varying float vRim;
void main() {
  vec3 p = position;
  // A bell: squash the hemisphere and flare the rim; contract it on the beat.
  float rim = 1.0 - clamp(p.y, 0.0, 1.0);
  p.xz *= 1.0 - uBeat * 0.28 * rim + rim * rim * 0.15;
  p.y *= 0.75 + uBeat * 0.15;
  p.y -= rim * rim * 0.12 * (1.0 + uBeat);
  vRim = rim;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-view.xyz);
  gl_Position = projectionMatrix * view;
}`

const BELL = /* glsl */ `
uniform float uHue;
varying vec3 vNormal;
varying vec3 vView;
varying float vRim;
void main() {
  vec3 n = normalize(vNormal);
  float fres = pow(1.0 - abs(dot(n, vView)), 2.0);
  vec3 c = mix(uColor0, uColor1, uHue) * (0.25 + fres * 1.2) + mix(uColor2, vec3(1.0), 0.5) * smoothstep(0.7, 1.0, vRim) * 0.6;
  float a = 0.25 + fres * 0.6;
  gl_FragColor = vec4(c * a, a);
}`

const LINE = /* glsl */ `
varying vec2 vUv;
void main() {
  gl_FragColor = vec4(mix(uColor1, vec3(1.0), 0.3) * 0.35, 0.35);
}`

const WATER = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  vec3 c = mix(uBg * 0.7, mix(uColor0, uBg, 0.6), smoothstep(-0.6, 0.6, p.y));
  // Shafts of light from above, and specks of drifting plankton.
  float rays = smoothstep(0.3, 1.0, fbm(vec3(p.x * 3.0 + p.y * 0.8, uTime * 0.05, 0.0)) * 0.5 + 0.5) * smoothstep(-0.4, 0.5, p.y);
  c += mix(uColor2, vec3(1.0), 0.5) * rays * 0.12;
  float speck = step(0.997, hash12(floor((vUv + vec2(0.0, uTime * 0.004)) * uResolution / 3.0)));
  c += speck * 0.25;
  gl_FragColor = vec4(c, 1.0);
}`

export function createJellyfish(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'jellyfish',
    (ctx) => {
      const water = new Mesh(new PlaneGeometry(2, 2), material(ctx, { vertex: `varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`, fragment: WATER }, {}, { depthWrite: false, transparent: false }))
      water.frustumCulled = false
      water.renderOrder = -1
      ctx.scene.add(water)
      const bellGeometry = new SphereGeometry(0.5, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2)
      const jellies = Array.from({ length: JELLIES }, (_, i) => {
        const beat = { value: 0 }
        const m = material(ctx, { vertex: BELL_VERTEX, fragment: BELL }, {}, { blending: AdditiveBlending, depthWrite: false })
        m.uniforms = { ...m.uniforms, uBeat: beat, uHue: { value: i / (JELLIES - 1) } }
        const group = new Group()
        group.add(new Mesh(bellGeometry, m))
        const lines = new Float32Array(TENTACLES * SEGMENTS * 6)
        const geometry = new BufferGeometry()
        geometry.setAttribute('position', new BufferAttribute(lines, 3))
        const tentacles = new LineSegments(geometry, material(ctx, { fragment: LINE }, {}, { blending: AdditiveBlending, depthWrite: false }))
        tentacles.frustumCulled = false
        ctx.scene.add(group, tentacles)
        const size = 0.6 + Math.random() * 0.6
        group.scale.setScalar(size)
        return { group, beat, lines, geometry, size, phase: Math.random() * 6, pos: new Vector3((i - (JELLIES - 1) / 2) * 1.7, (Math.random() - 0.5) * 2, -Math.random() * 2), vel: new Vector3(), trail: [] as Vector3[] }
      })
      const goal = new Vector3()
      let kick = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
          goal.set((u.uPointer.value.x - 0.5) * 2 * h * ctx.aspect, (u.uPointer.value.y - 0.5) * 2 * h, 0)
          kick *= Math.exp(-dt * 3)
          for (const j of jellies) {
            const cycle = (t * 0.7 + j.phase) % 1
            const pulse = Math.max(Math.exp(-cycle * 5), kick)
            j.beat.value = pulse
            // Each beat pushes it up its axis; it sinks a little between beats.
            j.vel.y += pulse * dt * 1.6 - dt * 0.25
            j.vel.addScaledVector(new Vector3().subVectors(goal, j.pos).setZ(0), dt * 0.25 * u.uHover.value)
            j.vel.multiplyScalar(Math.exp(-dt * 1.5))
            j.pos.addScaledVector(j.vel, dt)
            if (j.pos.y > h + 1.5) j.pos.y = -h - 1.5
            if (j.pos.y < -h - 2) j.pos.y = h + 1
            j.group.position.copy(j.pos)
            j.group.rotation.z = -j.vel.x * 0.4
            // Tentacles: each a chain hanging from the rim, swaying behind the bell.
            let k = 0
            for (let a = 0; a < TENTACLES; a++) {
              const ang = (a / TENTACLES) * Math.PI * 2
              let prev = new Vector3(Math.cos(ang) * 0.42 * j.size, -0.05, Math.sin(ang) * 0.42 * j.size).add(j.pos)
              for (let s = 0; s < SEGMENTS; s++) {
                const f = s / SEGMENTS
                const next = new Vector3(
                  prev.x + Math.sin(t * 1.5 + s * 0.5 + a) * 0.04 * f - j.vel.x * 0.05,
                  prev.y - 0.13 * j.size - j.vel.y * 0.04,
                  prev.z + Math.cos(t * 1.2 + s * 0.4 + a) * 0.03 * f,
                )
                j.lines.set([prev.x, prev.y, prev.z, next.x, next.y, next.z], k)
                k += 6
                prev = next
              }
            }
            j.geometry.attributes.position.needsUpdate = true
          }
        },
        press() {
          kick = 1
        },
      }
    },
    options,
  )
}
