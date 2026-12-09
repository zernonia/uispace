// Lanterns: paper sky lanterns rising slowly through a night sky over a dark hill, each
// glowing and flickering. They drift with the pointer's breeze; a click lets more go.
import { InstancedMesh, CylinderGeometry, Object3D, InstancedBufferAttribute, Mesh, PlaneGeometry, BufferGeometry, BufferAttribute, Points, AdditiveBlending } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from './three/effect'

const COUNT = 70

const VERTEX = /* glsl */ `
attribute float aSeed;
varying vec2 vUv;
varying float vSeed;
varying vec3 vNormal;
void main() {
  vUv = uv;
  vSeed = aSeed;
  vNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
}`

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
varying float vSeed;
varying vec3 vNormal;
void main() {
  float flicker = 0.85 + 0.15 * sin(uTime * (7.0 + vSeed * 5.0) + vSeed * 40.0) * sin(uTime * 3.1 + vSeed * 9.0);
  // Brightest low down near the flame, paper ribs across.
  float glow = mix(1.3, 0.55, vUv.y) * flicker;
  float ribs = 0.9 + 0.1 * smoothstep(0.4, 0.5, abs(fract(vUv.y * 4.0) - 0.5));
  vec3 paper = mix(vec3(1.0, 0.55, 0.2), mix(uColor2, vec3(1.0, 0.7, 0.4), 0.6), vSeed);
  float rim = 1.0 - abs(normalize(vNormal).z);
  vec3 c = paper * glow * ribs * (1.0 - rim * 0.4);
  gl_FragColor = vec4(c, 1.0);
}`

const HALO_VERTEX = /* glsl */ `
attribute float aSize;
varying float vA;
void main() {
  vA = aSize;
  vec4 view = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * 160.0 / -view.z;
  gl_Position = projectionMatrix * view;
}`
const HALO = /* glsl */ `
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = exp(-d * d * 14.0) * 0.35 * step(0.001, vA);
  gl_FragColor = vec4(vec3(1.0, 0.6, 0.25) * a, a);
}`

const SKY = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  vec3 c = mix(mix(uColor0, uBg, 0.5) * 0.9, uBg * 0.6, smoothstep(-0.2, 0.5, p.y));
  float stars = step(0.996, hash12(floor(vUv * uResolution / 2.0))) * (0.5 + 0.5 * sin(uTime * 2.0 + vUv.x * 80.0));
  c += stars * 0.6 * smoothstep(-0.1, 0.3, p.y);
  float hill = -0.32 + sin(p.x * 2.2) * 0.05 + snoise(vec3(p.x * 3.0, 0.0, 0.0)) * 0.03;
  c = mix(c, uBg * 0.25, smoothstep(hill + 0.003, hill - 0.003, p.y));
  gl_FragColor = vec4(c, 1.0);
}`

export function createLanterns(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'lanterns',
    (ctx) => {
      const sky = new Mesh(new PlaneGeometry(2, 2), material(ctx, { vertex: `varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`, fragment: SKY }, {}, { depthWrite: false, transparent: false }))
      sky.frustumCulled = false
      sky.renderOrder = -1
      ctx.scene.add(sky)
      const shape = new CylinderGeometry(0.16, 0.12, 0.34, 16, 1, true)
      const seeds = new Float32Array(COUNT).map(() => Math.random())
      shape.setAttribute('aSeed', new InstancedBufferAttribute(seeds, 1))
      const mesh = new InstancedMesh(shape, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, {}, { transparent: false }), COUNT)
      mesh.frustumCulled = false
      ctx.scene.add(mesh)
      const haloPos = new Float32Array(COUNT * 3)
      const haloSize = new Float32Array(COUNT)
      const halos = new BufferGeometry()
      halos.setAttribute('position', new BufferAttribute(haloPos, 3))
      halos.setAttribute('aSize', new BufferAttribute(haloSize, 1))
      const glow = new Points(halos, material(ctx, { vertex: HALO_VERTEX, fragment: HALO }, {}, { blending: AdditiveBlending, depthWrite: false }))
      glow.frustumCulled = false
      ctx.scene.add(glow)
      // Each lantern: where it started, how far up it is, how fast it rises.
      const items = Array.from({ length: COUNT }, (_, i) => ({ x: (Math.random() - 0.5) * 9, z: -Math.random() * 8, y: Math.random() * 10, rise: 0.25 + Math.random() * 0.25, live: i < 45 }))
      const dummy = new Object3D()
      let breeze = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          breeze += ((u.uPointer.value.x - 0.5) * 1.6 * u.uHover.value - breeze) * (1 - Math.exp(-dt * 1.5))
          for (let i = 0; i < COUNT; i++) {
            const l = items[i]
            if (l.live) {
              l.y += l.rise * dt
              l.x += (breeze + Math.sin(t * 0.5 + i) * 0.15) * dt
              if (l.y > 10) { l.y = 0; l.x = (Math.random() - 0.5) * 9 }
            }
            dummy.position.set(l.x, l.y - 3.2, l.z)
            dummy.rotation.set(Math.sin(t + i) * 0.08, t * 0.2 + i, breeze * -0.15)
            dummy.scale.setScalar(l.live ? 1 : 0)
            dummy.updateMatrix()
            mesh.setMatrixAt(i, dummy.matrix)
            haloPos.set([dummy.position.x, dummy.position.y - 0.05, dummy.position.z], i * 3)
            haloSize[i] = l.live ? 1.4 + Math.sin(t * 6 + i) * 0.15 : 0
          }
          mesh.instanceMatrix.needsUpdate = true
          halos.attributes.position.needsUpdate = true
          halos.attributes.aSize.needsUpdate = true
        },
        press() {
          // Let the next few go from the hill, near where the pointer is.
          let n = 0
          for (const l of items) {
            if (n >= 6) break
            if (!l.live || l.y > 7) {
              l.live = true
              l.y = 0.2
              l.x = (ctx.pointer.tx - 0.5) * 8 + (Math.random() - 0.5)
              l.z = -Math.random() * 3
              n++
            }
          }
        },
      }
    },
    options,
  )
}
