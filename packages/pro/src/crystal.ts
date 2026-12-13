// Crystal: a brilliant-cut gem that bends light through its facets, splitting it into the
// theme's colours (each channel refracts a little differently), with sparkles flashing as
// facets catch the light. It turns toward the pointer; holding down spins it.
import { Mesh, PlaneGeometry, DoubleSide, BufferGeometry, BufferAttribute, Points, AdditiveBlending } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
vec3 room(vec3 d) {
  // What the gem sees: a dark room, a band of theme colour, and bright soft boxes.
  vec3 c = mix(uBg + 0.05, ramp(clamp(d.y * 0.5 + 0.5, 0.0, 1.0)) * 1.05, smoothstep(-0.8, 0.5, d.y));
  c += smoothstep(0.7, 0.97, sin(d.x * 7.0 + d.y * 3.0)) * 1.2;
  c += smoothstep(0.85, 0.98, sin(d.z * 9.0 - d.x * 4.0)) * 0.8;
  c += pow(max(dot(d, normalize(vec3(0.4, 0.8, 0.5))), 0.0), 24.0) * 2.5;
  c += pow(max(dot(d, normalize(vec3(-0.7, 0.1, 0.7))), 0.0), 40.0) * 1.5;
  return c;
}
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = -normalize(vView);
  // Dispersion: red, green and blue refract by slightly different amounts.
  float eta = 1.0 / 2.42;
  vec3 inside;
  inside.r = room(refract(v, n, eta * 0.97)).r;
  inside.g = room(refract(v, n, eta)).g;
  inside.b = room(refract(v, n, eta * 1.03)).b;
  // Light bouncing inside a brilliant cut comes back tinted by the facets.
  vec3 fire = loopRamp(dot(n, vec3(0.3, 0.7, 0.2)) * 2.0 + uTime * 0.04);
  inside = inside * mix(vec3(1.0), fire * 1.4, 0.7) * 1.25;
  // Scintillation: facets swing between dark and bright as the gem turns.
  inside *= 0.25 + 1.1 * pow(0.5 + 0.5 * sin(dot(n, vec3(9.0, 7.0, 5.0)) + uTime * 0.3), 1.6);
  vec3 outside = room(reflect(v, n));
  float fresnel = 0.08 + 0.92 * pow(1.0 - clamp(dot(n, -v), 0.0, 1.0), 4.0);
  vec3 color = mix(inside, outside, fresnel);
  gl_FragColor = vec4(color, 1.0);
}`

const GLOW = /* glsl */ `
varying vec2 vUv;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float a = exp(-d * d * 4.0) * (0.35 + uHover * 0.15);
  gl_FragColor = vec4(mix(uColor0, uColor1, 0.4) * a, a);
}`

const SPARK_VERTEX = /* glsl */ `
attribute float aSeed;
uniform float uDpr;
varying float vFlash;
void main() {
  float phase = fract(uTime * (0.35 + aSeed * 0.4) + aSeed * 7.0);
  vFlash = pow(max(0.0, 1.0 - abs(phase - 0.5) * 8.0), 2.0);
  vec4 view = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = (16.0 + aSeed * 22.0) * vFlash * uDpr;
  gl_Position = projectionMatrix * view;
}`

const SPARK_FRAGMENT = /* glsl */ `
varying float vFlash;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  // A four-pointed glint.
  float star = max(exp(-abs(c.x) * 40.0) * exp(-abs(c.y) * 6.0), exp(-abs(c.y) * 40.0) * exp(-abs(c.x) * 6.0));
  star += exp(-dot(c, c) * 60.0);
  gl_FragColor = vec4(vec3(1.0) * star * vFlash, star * vFlash);
}`

function brilliant() {
  // Rings from the culet (bottom point) up the pavilion, out to the girdle, across the crown
  // to the table. Every other ring is turned half a step, so the bands between rings break
  // into triangular facets, like a brilliant cut.
  const SIDES = 16
  const rings: [number, number][] = [[0, -1.05], [0.5, -0.62], [1.0, -0.1], [1.02, 0.0], [0.84, 0.2], [0.55, 0.4], [0, 0.42]]
  const point = (ring: number, side: number): [number, number, number] => {
    const [r, y] = rings[ring]
    const a = ((side + (ring % 2) * 0.5) / SIDES) * Math.PI * 2
    return [Math.cos(a) * r, y, Math.sin(a) * r]
  }
  const out: number[] = []
  for (let i = 0; i < rings.length - 1; i++)
    for (let j = 0; j < SIDES; j++) {
      const a0 = point(i, j)
      const a1 = point(i, j + 1)
      const b0 = point(i + 1, j)
      const b1 = point(i + 1, j + 1)
      // Lower ring turned less than the upper (odd rings are ahead by half a step).
      if (i % 2 === 0) out.push(...a0, ...b0, ...a1, ...a1, ...b0, ...b1)
      else out.push(...a0, ...b1, ...a1, ...a0, ...b0, ...b1)
    }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(out), 3))
  geometry.computeVertexNormals()
  return geometry
}

export function createCrystal(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'crystal',
    (ctx) => {
      const gem = new Mesh(brilliant(), material(ctx, { fragment: FRAGMENT }, {}, { transparent: false, side: DoubleSide }))
      gem.scale.setScalar(1.55)
      const glow = new Mesh(new PlaneGeometry(6, 6), material(ctx, { fragment: GLOW }, {}, { depthWrite: false, blending: AdditiveBlending }))
      glow.position.z = -1.5
      const seeds = new Float32Array(40).map(() => Math.random())
      const spots = new Float32Array(120)
      for (let i = 0; i < 40; i++) {
        const a = Math.random() * Math.PI * 2
        const y = Math.random() * 0.9 - 0.25
        const r = (1 - Math.abs(y) * 0.6) * 1.15
        spots.set([Math.cos(a) * r, y * 1.25, Math.sin(a) * r], i * 3)
      }
      const sparkGeometry = new BufferGeometry()
      sparkGeometry.setAttribute('position', new BufferAttribute(spots, 3))
      sparkGeometry.setAttribute('aSeed', new BufferAttribute(seeds, 1))
      const dpr = { value: 1 }
      const sparks = new Points(
        sparkGeometry,
        material(ctx, { vertex: SPARK_VERTEX, fragment: SPARK_FRAGMENT }, { uDpr: dpr }, { depthWrite: false, depthTest: false, blending: AdditiveBlending }),
      )
      gem.add(sparks)
      ctx.scene.add(glow, gem)
      let spin = 0
      return {
        update(dt, t) {
          dpr.value = Math.min(devicePixelRatio || 1, 2)
          const u = ctx.uniforms
          spin += dt * u.uPress.value * 6
          gem.rotation.set(0.42 - (u.uPointer.value.y - 0.5) * 0.7, t * 0.35 + spin + (u.uPointer.value.x - 0.5) * 1.4, Math.sin(t * 0.5) * 0.05)
          gem.position.y = Math.sin(t * 1.3) * 0.06
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 5.2 / aspect : 5.2
        },
      }
    },
    options,
  )
}
