// Light ribbons: silky bands of light weaving across, twisting so they flash bright face-on
// and thin to a line edge-on. They bend toward the pointer; holding down makes them dance.
import { BufferGeometry, BufferAttribute, Mesh, AdditiveBlending, DoubleSide } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const RIBBONS = 7
const STEPS = 260

const VERTEX = /* glsl */ `
attribute float aRibbon;
attribute float aSide;
uniform vec2 uCursor;
varying float vFacing;
varying float vRibbon;
varying float vAlong;
void main() {
  float s = position.x;
  float k = aRibbon;
  float t = uTime * (0.45 + uPress * 0.8);
  float y = sin(s * 0.7 + t + k * 0.9) * 0.55 + sin(s * 1.6 - t * 0.8 + k * 2.1) * 0.22 + (k - ${(RIBBONS - 1) / 2}.0) * 0.09;
  // Bend toward the pointer near its x.
  y = mix(y, uCursor.y + (k - ${(RIBBONS - 1) / 2}.0) * 0.05, exp(-pow(s - uCursor.x, 2.0) * 0.8) * uHover * 0.85);
  float twist = s * 0.9 + t * 1.3 + k * 0.7;
  float width = 0.09 + 0.05 * sin(s * 0.5 + k);
  vec3 p = vec3(s, y, 0.0) + vec3(0.0, cos(twist), sin(twist)) * width * aSide;
  vFacing = abs(cos(twist));
  vRibbon = k / ${RIBBONS - 1}.0;
  vAlong = s;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`

const FRAGMENT = /* glsl */ `
varying float vFacing;
varying float vRibbon;
varying float vAlong;
void main() {
  vec3 color = ramp(fract(vRibbon * 0.8 + vAlong * 0.04 + uTime * 0.02));
  float glow = 0.15 + pow(vFacing, 3.0) * 0.9;
  float fade = smoothstep(4.2, 2.6, abs(vAlong));
  gl_FragColor = vec4(color * glow * fade, glow * fade);
}`

export function createLightRibbons(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'light-ribbons',
    (ctx) => {
      const n = RIBBONS * (STEPS + 1) * 2
      const pos = new Float32Array(n * 3)
      const ribbon = new Float32Array(n)
      const side = new Float32Array(n)
      const index: number[] = []
      let v = 0
      for (let k = 0; k < RIBBONS; k++) {
        const start = v
        for (let i = 0; i <= STEPS; i++) {
          const s = (i / STEPS) * 9 - 4.5
          for (const sd of [-1, 1]) {
            pos[v * 3] = s
            ribbon[v] = k
            side[v] = sd
            v++
          }
          if (i < STEPS) {
            const a = start + i * 2
            index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
          }
        }
      }
      const geometry = new BufferGeometry()
      geometry.setAttribute('position', new BufferAttribute(pos, 3))
      geometry.setAttribute('aRibbon', new BufferAttribute(ribbon, 1))
      geometry.setAttribute('aSide', new BufferAttribute(side, 1))
      geometry.setIndex(index)
      const cursor = { value: { x: 0, y: 0 } }
      const ribbons = new Mesh(geometry, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uCursor: cursor }, { blending: AdditiveBlending, depthWrite: false, side: DoubleSide }))
      ribbons.frustumCulled = false
      ctx.scene.add(ribbons)
      return {
        update() {
          const u = ctx.uniforms
          const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
          cursor.value = { x: (u.uPointer.value.x - 0.5) * 2 * h * ctx.aspect, y: (u.uPointer.value.y - 0.5) * 2 * h }
        },
        resize(aspect) {
          ribbons.scale.x = Math.max(0.6, aspect / 1.6)
        },
      }
    },
    options,
  )
}
