// Particle morph: thousands of points that flow between shapes (sphere, torus, helix, cube).
// A click moves on to the next shape; the pointer pushes particles aside.
import { BufferGeometry, BufferAttribute, Points, AdditiveBlending, Vector3 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const COUNT = 7000

const VERTEX = /* glsl */ `
attribute vec3 aFrom;
attribute vec3 aTo;
attribute float aSeed;
uniform float uMorph;
uniform vec3 uCursor;
uniform float uDpr;
varying float vSeed;
varying float vGlow;
void main() {
  // Each particle leaves at its own moment, so the change ripples through the shape.
  float k = smoothstep(aSeed * 0.45, 0.55 + aSeed * 0.45, uMorph);
  vec3 p = mix(aFrom, aTo, k);
  // Mid-flight they bloom outward a little.
  p *= 1.0 + sin(k * 3.14159) * 0.35;
  p += 0.04 * vec3(snoise(p * 2.0 + uTime * 0.4), snoise(p * 2.0 + 7.0 + uTime * 0.4), snoise(p * 2.0 + 13.0));
  vec4 world = modelMatrix * vec4(p, 1.0);
  vec3 away = world.xyz - uCursor;
  float d = length(away.xy);
  float push = uHover * smoothstep(0.7, 0.0, d) * 0.28;
  world.xy += normalize(away.xy + 1e-4) * push;
  vGlow = push * 2.0;
  vSeed = aSeed;
  vec4 view = viewMatrix * world;
  gl_PointSize = (2.2 + aSeed * 2.0) * uDpr * (5.0 / -view.z);
  gl_Position = projectionMatrix * view;
}`

const FRAGMENT = /* glsl */ `
varying float vSeed;
varying float vGlow;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  vec3 color = ramp(vSeed) + vGlow;
  gl_FragColor = vec4(color * a, a * 0.9);
}`

function shapes() {
  const sphere = new Float32Array(COUNT * 3)
  const torus = new Float32Array(COUNT * 3)
  const helix = new Float32Array(COUNT * 3)
  const cube = new Float32Array(COUNT * 3)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < COUNT; i++) {
    const y = 1 - (i / (COUNT - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    sphere.set([Math.cos(golden * i) * r * 1.3, y * 1.3, Math.sin(golden * i) * r * 1.3], i * 3)
    const u = Math.random() * Math.PI * 2
    const v = Math.random() * Math.PI * 2
    torus.set([(1.1 + 0.38 * Math.cos(v)) * Math.cos(u), 0.38 * Math.sin(v), (1.1 + 0.38 * Math.cos(v)) * Math.sin(u)], i * 3)
    const s = i / COUNT
    const strand = i % 2 ? Math.PI : 0
    const a = s * Math.PI * 7 + strand
    helix.set([Math.cos(a) * 0.6 + (Math.random() - 0.5) * 0.08, (s - 0.5) * 3, Math.sin(a) * 0.6 + (Math.random() - 0.5) * 0.08], i * 3)
    const face = i % 6
    const c = [Math.random() * 2 - 1, Math.random() * 2 - 1]
    const axis = face >> 1
    const side = face & 1 ? 1 : -1
    const q = [0, 0, 0]
    q[axis] = side
    q[(axis + 1) % 3] = c[0]
    q[(axis + 2) % 3] = c[1]
    cube.set(q.map((n) => n * 0.95), i * 3)
  }
  return [sphere, torus, helix, cube]
}

export function createParticleMorph(options: ThreeEffectOptions = {}) {
  const list = shapes()
  let index = 0
  return threeEffect(
    'particle-morph',
    (ctx) => {
      const geometry = new BufferGeometry()
      const from = new BufferAttribute(list[index].slice(), 3)
      const to = new BufferAttribute(list[index].slice(), 3)
      const seed = new Float32Array(COUNT).map(() => Math.random())
      geometry.setAttribute('position', new BufferAttribute(list[index].slice(), 3))
      geometry.setAttribute('aFrom', from)
      geometry.setAttribute('aTo', to)
      geometry.setAttribute('aSeed', new BufferAttribute(seed, 1))
      const morph = { value: 1 }
      const cursor = { value: new Vector3(0, 0, 10) }
      const dpr = { value: 1 }
      const points = new Points(
        geometry,
        material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uMorph: morph, uCursor: cursor, uDpr: dpr }, { blending: AdditiveBlending, depthWrite: false }),
      )
      points.frustumCulled = false
      ctx.scene.add(points)
      return {
        update(dt, t) {
          // Seen from further off (a narrow box), the points keep most of their size or they'd vanish.
          dpr.value = Math.min(devicePixelRatio || 1, 2) * Math.max(1, ctx.camera.position.z / 5) ** 0.7
          morph.value = Math.min(1, morph.value + dt * 0.55)
          const u = ctx.uniforms
          points.rotation.y = t * 0.2 + (u.uPointer.value.x - 0.5) * 0.6
          points.rotation.x = -(u.uPointer.value.y - 0.5) * 0.5
          // Pointer on the z = 0 plane, in world units.
          const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
          cursor.value.set((u.uPointer.value.x - 0.5) * 2 * h * ctx.aspect, (u.uPointer.value.y - 0.5) * 2 * h, 0)
        },
        resize(aspect) {
          ctx.camera.position.z = 5 * Math.max(1, 0.9 / aspect)
        },
        press() {
          // Start the next flight from wherever the particles are now (close enough: the
          // previous target, since flights are short).
          from.array.set(list[index])
          index = (index + 1) % list.length
          to.array.set(list[index])
          from.needsUpdate = to.needsUpdate = true
          morph.value = 0
        },
      }
    },
    options,
  )
}
