// Paper boat: a folded paper boat bobbing on a puddle in the rain, rings spreading wherever
// drops land. The pointer drops rain where it is; a click sends a wave that rocks the boat.
import { Mesh, PlaneGeometry, BufferGeometry, BufferAttribute, Vector4, Vector3, Raycaster, Plane, Vector2, Group } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade, backdrop } from '@uispace/scenes/three/shade'

const DROPS = 24

const WATER_VERTEX = /* glsl */ `
uniform vec4 uDrops[${DROPS}];
varying vec3 vWorld;
varying float vRing;
float rings(vec2 p) {
  float h = 0.0;
  for (int i = 0; i < ${DROPS}; i++) {
    float age = uTime - uDrops[i].w;
    float r = length(p - uDrops[i].xz);
    float wave = sin((r - age * 1.6) * 18.0) * exp(-age * 1.4) * smoothstep(age * 1.6 + 0.12, age * 1.6, r) * smoothstep(0.0, 0.05, age);
    h += wave * uDrops[i].y;
  }
  return h;
}
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  float h = rings(w.xz) * 0.03;
  w.y += h;
  vRing = h;
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`

const WATER = /* glsl */ `
varying vec3 vWorld;
varying float vRing;
void main() {
  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  vec3 v = normalize(cameraPosition - vWorld);
  vec3 r = reflect(-v, n);
  vec3 sky = mix(mix(uBg, uColor0, 0.4), mix(uColor2, vec3(1.0), 0.4), smoothstep(0.0, 1.0, r.y));
  float fres = 0.1 + 0.9 * pow(1.0 - max(dot(n, v), 0.0), 4.0);
  vec3 c = mix(uBg * 0.5, sky, fres) + vRing * 6.0;
  float far = smoothstep(4.0, 16.0, length(vWorld - cameraPosition));
  c = mix(c, mix(uBg, uColor0, 0.3), far * 0.8);
  gl_FragColor = vec4(c, 1.0);
}`

const SKY = /* glsl */ `
varying vec2 vUv;
void main() {
  vec3 c = mix(mix(uBg, uColor0, 0.3), mix(uBg, uColor0, 0.15) * 0.8, vUv.y);
  // Streaks of rain.
  vec2 g = vUv * vec2(90.0, 6.0) + vec2(vUv.y * 8.0, uTime * 5.0);
  float streak = step(0.985, hash12(floor(g))) * fract(g.y);
  gl_FragColor = vec4(c + streak * 0.12, 1.0);
}`

/** A paper boat from flat panels: two sloped hull sides, two ends and the sail. */
function boatGeometry() {
  const v: number[] = []
  const tri = (a: number[], b: number[], c: number[]) => v.push(...a, ...b, ...c)
  const L = 1.1, W = 0.38, H = 0.32
  const bl = [-0.6, 0, 0], br = [0.6, 0, 0]
  const tl = [-L, H, -W], tr = [L, H, -W], fl = [-L, H, W], fr = [L, H, W]
  // Hull sides (from the keel line up to the gunwales) and the pointed ends.
  tri(bl, br, tr); tri(bl, tr, tl)
  tri(br, bl, fl); tri(br, fl, fr)
  tri(bl, tl, fl); tri(br, fr, tr)
  // The sail: a tall triangle in the middle, folded in two.
  const top = [0, 1.05, 0]
  tri([-0.55, H, 0], [0, H, -0.18], top); tri([0, H, -0.18], [0.55, H, 0], top)
  tri([0.55, H, 0], [0, H, 0.18], top); tri([0, H, 0.18], [-0.55, H, 0], top)
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(v), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array((v.length / 3) * 2), 2))
  g.computeVertexNormals()
  return g
}

export function createPaperBoat(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'paper-boat',
    (ctx) => {
      backdrop(ctx, SKY)
      const drops = { value: Array.from({ length: DROPS }, () => new Vector4(0, 0, 0, -99)) }
      const water = new Mesh(new PlaneGeometry(30, 30, 220, 220), material(ctx, { vertex: WATER_VERTEX, fragment: WATER }, { uDrops: drops }, { transparent: false }))
      water.rotation.x = -Math.PI / 2
      ctx.scene.add(water)
      const boat = new Group()
      boat.add(new Mesh(boatGeometry(), shade(ctx, { color: 'mix(vec3(0.96, 0.95, 0.9), uColor1, 0.12) * (0.92 + 0.08 * sin(vWorld.x * 40.0))', flat: true, double: true, spec: 0.05 })))
      ctx.scene.add(boat)
      ctx.camera.position.set(0, 2.6, 5.2)
      ctx.camera.lookAt(0, 0.3, 0)
      const ray = new Raycaster()
      const flat = new Plane(new Vector3(0, 1, 0), 0)
      const hit = new Vector3()
      const ndc = new Vector2()
      let next = 0
      let rain = 0
      let rock = 0
      let rockV = 0
      const drop = (x: number, z: number, size = 1) => drops.value[next++ % DROPS].set(x, size, z, ctx.uniforms.uTime.value)
      return {
        update(dt, t) {
          const u = ctx.uniforms
          rain += dt
          // Steady rain everywhere, heavier under the pointer.
          while (rain > 0.12) {
            rain -= 0.12
            drop((Math.random() - 0.5) * 10, (Math.random() - 0.7) * 8, 0.7)
            if (u.uHover.value > 0.5) {
              ndc.set(ctx.pointer.tx * 2 - 1, ctx.pointer.ty * 2 - 1)
              ray.setFromCamera(ndc, ctx.camera)
              if (ray.ray.intersectPlane(flat, hit)) drop(hit.x + (Math.random() - 0.5) * 0.4, hit.z + (Math.random() - 0.5) * 0.4, 1.2)
            }
          }
          rockV += (-rock * 30 - rockV * 3) * dt
          rock += rockV * dt
          boat.position.set(Math.sin(t * 0.2) * 0.4, Math.sin(t * 1.3) * 0.03, Math.cos(t * 0.17) * 0.3)
          boat.rotation.set(Math.sin(t * 1.1) * 0.05 + rock, t * 0.08, Math.sin(t * 0.9) * 0.06 + rock * 0.5)
        },
        resize(aspect) {
          ctx.camera.position.set(0, 2.6, 5.2).multiplyScalar(Math.max(1, 0.95 / aspect))
          ctx.camera.lookAt(0, 0.3, 0)
        },
        press() {
          drop(boat.position.x + 0.8, boat.position.z, 4)
          rockV += 2.5
        },
      }
    },
    options,
  )
}
