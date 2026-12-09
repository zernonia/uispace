// Constellation: stars drifting in depth, joined by faint lines when they come close, like a
// living network. Stars near the pointer light up and link to it; a click sends out a pulse.
import { BufferGeometry, BufferAttribute, Points, LineSegments, AdditiveBlending, Vector3, DynamicDrawUsage } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from './three/effect'

const COUNT = 170
const LINK = 1.6
const MAX = COUNT * 6

const STAR_VERTEX = /* glsl */ `
attribute float aGlow;
uniform float uDpr;
varying float vGlow;
void main() {
  vGlow = aGlow;
  vec4 view = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = (9.0 + aGlow * 14.0) * uDpr * (5.0 / -view.z);
  gl_Position = projectionMatrix * view;
}`
const STAR = /* glsl */ `
varying float vGlow;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = exp(-d * d * 40.0) + exp(-d * d * 8.0) * 0.3 * vGlow;
  vec3 c = mix(mix(uColor0, vec3(1.0), 0.5), uColor1, vGlow);
  gl_FragColor = vec4(c * a, a);
}`
const LINE_VERTEX = /* glsl */ `
attribute float aAlpha;
varying float vAlpha;
varying float vDepth;
void main() {
  vAlpha = aAlpha;
  vec4 view = modelViewMatrix * vec4(position, 1.0);
  vDepth = smoothstep(9.0, 3.0, -view.z);
  gl_Position = projectionMatrix * view;
}`
const LINE = /* glsl */ `
varying float vAlpha;
varying float vDepth;
void main() {
  vec3 c = mix(uColor0, uColor2, vAlpha);
  float a = vAlpha * (0.45 + vDepth * 0.8);
  gl_FragColor = vec4(c * a, a);
}`

export function createConstellation(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'constellation',
    (ctx) => {
      const pos = new Float32Array(COUNT * 3)
      const vel = new Float32Array(COUNT * 3).map(() => (Math.random() - 0.5) * 0.25)
      for (let i = 0; i < COUNT; i++) pos.set([(Math.random() - 0.5) * 9, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 4], i * 3)
      const glow = new Float32Array(COUNT)
      const stars = new BufferGeometry()
      stars.setAttribute('position', new BufferAttribute(pos, 3).setUsage(DynamicDrawUsage))
      stars.setAttribute('aGlow', new BufferAttribute(glow, 1).setUsage(DynamicDrawUsage))
      const dpr = { value: 1 }
      const points = new Points(stars, material(ctx, { vertex: STAR_VERTEX, fragment: STAR }, { uDpr: dpr }, { blending: AdditiveBlending, depthWrite: false }))
      points.frustumCulled = false
      const linePos = new Float32Array(MAX * 6)
      const lineAlpha = new Float32Array(MAX * 2)
      const lines = new BufferGeometry()
      lines.setAttribute('position', new BufferAttribute(linePos, 3).setUsage(DynamicDrawUsage))
      lines.setAttribute('aAlpha', new BufferAttribute(lineAlpha, 1).setUsage(DynamicDrawUsage))
      const web = new LineSegments(lines, material(ctx, { vertex: LINE_VERTEX, fragment: LINE }, {}, { blending: AdditiveBlending, depthWrite: false }))
      web.frustumCulled = false
      ctx.scene.add(web, points)
      const cursor = new Vector3()
      let pulse = -1
      return {
        update(dt) {
          const u = ctx.uniforms
          dpr.value = Math.min(devicePixelRatio || 1, 2)
          const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
          cursor.set((u.uPointer.value.x - 0.5) * 2 * h * ctx.aspect, (u.uPointer.value.y - 0.5) * 2 * h, 0)
          if (pulse >= 0) pulse += dt * 6
          if (pulse > 12) pulse = -1
          for (let i = 0; i < COUNT; i++) {
            for (let k = 0; k < 3; k++) {
              const lim = [4.8, 2.8, 2.2][k]
              pos[i * 3 + k] += vel[i * 3 + k] * dt * (1 + u.uPress.value * 3)
              if (Math.abs(pos[i * 3 + k]) > lim) vel[i * 3 + k] *= -1
            }
            const dx = pos[i * 3] - cursor.x
            const dy = pos[i * 3 + 1] - cursor.y
            const d = Math.hypot(dx, dy)
            let g = Math.max(0, 1 - d / 1.8) * u.uHover.value
            if (pulse >= 0) g = Math.max(g, Math.exp(-((d - pulse) ** 2) * 2))
            glow[i] += (g - glow[i]) * (1 - Math.exp(-dt * 8))
          }
          let n = 0
          for (let i = 0; i < COUNT && n < MAX; i++)
            for (let j = i + 1; j < COUNT && n < MAX; j++) {
              const d = Math.hypot(pos[i * 3] - pos[j * 3], pos[i * 3 + 1] - pos[j * 3 + 1], pos[i * 3 + 2] - pos[j * 3 + 2])
              if (d > LINK) continue
              const a = (1 - d / LINK) * (0.35 + Math.max(glow[i], glow[j]) * 0.9)
              linePos.set([pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]], n * 6)
              lineAlpha[n * 2] = lineAlpha[n * 2 + 1] = a
              n++
            }
          // Lines from the pointer to the stars near it.
          for (let i = 0; i < COUNT && n < MAX; i++) {
            if (glow[i] < 0.3 || u.uHover.value < 0.2) continue
            linePos.set([cursor.x, cursor.y, 0, pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]], n * 6)
            lineAlpha[n * 2] = lineAlpha[n * 2 + 1] = glow[i] * 0.6
            n++
          }
          lines.setDrawRange(0, n * 2)
          lines.attributes.position.needsUpdate = true
          lines.attributes.aAlpha.needsUpdate = true
          stars.attributes.position.needsUpdate = true
          stars.attributes.aGlow.needsUpdate = true
          points.rotation.y = web.rotation.y = Math.sin(ctx.uniforms.uTime.value * 0.05) * 0.15
        },
        press() {
          pulse = 0
        },
      }
    },
    options,
  )
}
