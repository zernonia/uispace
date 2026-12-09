// Sakura: cherry blossom petals drifting down through soft light, tumbling as they fall. The
// pointer's breeze blows them aside; a click sends a gust through the whole air.
import { InstancedMesh, PlaneGeometry, Object3D, Vector3, InstancedBufferAttribute, DoubleSide, Mesh } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from './three/effect'

const COUNT = 320

const VERTEX = /* glsl */ `
attribute float aTint;
varying vec2 vUv;
varying float vTint;
varying float vLight;
void main() {
  vUv = uv;
  vTint = aTint;
  vec3 n = normalize(mat3(instanceMatrix) * vec3(0.0, 0.0, 1.0));
  vLight = abs(n.z) * 0.5 + abs(n.y) * 0.5;
  // Curl the petal a little.
  vec3 p = position;
  p.z += (p.x * p.x) * 0.6;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
}`

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
varying float vTint;
varying float vLight;
void main() {
  // A petal: a rounded teardrop with a notch at the tip.
  vec2 p = vUv - vec2(0.5, 0.15);
  float w = 0.32 * sin(clamp(vUv.y, 0.0, 1.0) * 3.1416 * 0.85 + 0.25);
  float inside = step(abs(p.x), w) * step(0.0, p.y) * step(p.y, 0.8);
  float notch = 1.0 - smoothstep(0.0, 0.06, 0.06 - length(vUv - vec2(0.5, 0.97)) );
  if (inside * notch < 0.5) discard;
  vec3 pink = mix(vec3(1.0, 0.82, 0.88), mix(uColor1, vec3(1.0, 0.7, 0.8), 0.6), vTint);
  pink = mix(pink, vec3(1.0, 0.45, 0.6), smoothstep(0.35, 0.0, vUv.y) * 0.5);
  gl_FragColor = vec4(pink * (0.65 + vLight * 0.5), 1.0);
}`

const SKY = /* glsl */ `
varying vec2 vUv;
void main() {
  vec3 c = mix(mix(uColor2, vec3(1.0, 0.85, 0.9), 0.55), mix(uColor0, uBg, 0.35), smoothstep(0.0, 1.2, vUv.y + vUv.x * 0.2));
  c += vec3(1.0, 0.9, 0.8) * exp(-length(vUv - vec2(0.15, 0.95)) * 3.0) * 0.4;
  gl_FragColor = vec4(c, 1.0);
}`

export function createSakura(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'sakura',
    (ctx) => {
      const sky = new Mesh(new PlaneGeometry(2, 2), material(ctx, { vertex: `varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`, fragment: SKY }, {}, { depthWrite: false, transparent: false }))
      sky.frustumCulled = false
      sky.renderOrder = -1
      ctx.scene.add(sky)
      const petal = new PlaneGeometry(0.16, 0.2, 6, 1)
      petal.setAttribute('aTint', new InstancedBufferAttribute(new Float32Array(COUNT).map(() => Math.random()), 1))
      const mesh = new InstancedMesh(petal, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, {}, { side: DoubleSide, transparent: false }), COUNT)
      mesh.frustumCulled = false
      ctx.scene.add(mesh)
      const items = Array.from({ length: COUNT }, () => ({
        p: new Vector3((Math.random() - 0.5) * 10, Math.random() * 7 - 3.5, (Math.random() - 0.5) * 4),
        v: new Vector3(),
        spin: new Vector3(Math.random() * 3, Math.random() * 3, Math.random() * 3),
        fall: 0.35 + Math.random() * 0.4,
      }))
      const dummy = new Object3D()
      const cursor = new Vector3()
      let gust = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
          cursor.set((u.uPointer.value.x - 0.5) * 2 * h * ctx.aspect, (u.uPointer.value.y - 0.5) * 2 * h, 0)
          gust *= Math.exp(-dt * 0.9)
          for (let i = 0; i < COUNT; i++) {
            const it = items[i]
            it.v.x += (Math.sin(t * 0.7 + it.p.y * 0.6) * 0.3 + 0.25 + gust * 4 - it.v.x) * dt
            it.v.y += (-it.fall - it.v.y) * dt * 2
            const dx = it.p.x - cursor.x
            const dy = it.p.y - cursor.y
            const d2 = dx * dx + dy * dy
            if (d2 < 2.5) {
              const f = (2.5 - d2) * 3 * u.uHover.value * dt
              it.v.x += dx * f
              it.v.y += dy * f
            }
            it.p.addScaledVector(it.v, dt)
            if (it.p.y < -4) { it.p.y = 4; it.p.x = (Math.random() - 0.7) * 10 }
            if (it.p.x > 6) it.p.x = -6
            if (it.p.x < -6) it.p.x = 6
            dummy.position.copy(it.p)
            dummy.rotation.set(it.spin.x * t, it.spin.y * t * 0.7, it.spin.z * t * 0.5)
            dummy.updateMatrix()
            mesh.setMatrixAt(i, dummy.matrix)
          }
          mesh.instanceMatrix.needsUpdate = true
        },
        press() {
          gust = 1
        },
      }
    },
    options,
  )
}
