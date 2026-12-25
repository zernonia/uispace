// Breathing sphere: a sphere of dots that slowly inhales and exhales, its surface stirred by
// noise. Dots facing the pointer rise toward it; holding down makes it hold its breath.
import { BufferGeometry, BufferAttribute, Points, Vector3 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const COUNT = 5200

const VERTEX = /* glsl */ `
uniform vec3 uFocus;
uniform float uDpr;
varying float vLift;
void main() {
  vec3 n = normalize(position);
  float breath = sin(uTime * 1.1) * 0.06 * (1.0 - uPress);
  float stir = snoise(n * 2.2 + uTime * 0.25) * 0.14;
  float reach = pow(max(dot(n, uFocus), 0.0), 8.0) * 0.45 * uHover;
  float lift = stir + reach;
  vLift = lift;
  vec4 view = modelViewMatrix * vec4(n * (1.25 + breath + lift - uPress * 0.12), 1.0);
  gl_PointSize = (2.0 + lift * 10.0) * uDpr * (5.0 / -view.z);
  gl_Position = projectionMatrix * view;
}`

const FRAGMENT = /* glsl */ `
varying float vLift;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.3, d);
  vec3 color = ramp(clamp(vLift * 2.2 + 0.35, 0.0, 1.0));
  gl_FragColor = vec4(color, a);
}`

export function createBreathingSphere(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'breathing-sphere',
    (ctx) => {
      const pos = new Float32Array(COUNT * 3)
      const golden = Math.PI * (3 - Math.sqrt(5))
      for (let i = 0; i < COUNT; i++) {
        const y = 1 - (i / (COUNT - 1)) * 2
        const r = Math.sqrt(1 - y * y)
        pos.set([Math.cos(golden * i) * r, y, Math.sin(golden * i) * r], i * 3)
      }
      const geometry = new BufferGeometry()
      geometry.setAttribute('position', new BufferAttribute(pos, 3))
      const focus = { value: new Vector3(0, 0, 1) }
      const dpr = { value: 1 }
      const dots = new Points(geometry, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uFocus: focus, uDpr: dpr }))
      ctx.scene.add(dots)
      return {
        update(_dt, t) {
          // Seen from further off (a narrow box), the points keep most of their size or they'd vanish.
          dpr.value = Math.min(devicePixelRatio || 1, 2) * Math.max(1, ctx.camera.position.z / 5) ** 0.7
          const u = ctx.uniforms
          dots.rotation.y = t * 0.12
          dots.rotation.x = Math.sin(t * 0.2) * 0.2
          focus.value.set((u.uPointer.value.x - 0.5) * 2.4, (u.uPointer.value.y - 0.5) * 2.4, 1).normalize().applyQuaternion(dots.quaternion.clone().invert())
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 5 / aspect : 5
        },
      }
    },
    options,
  )
}
