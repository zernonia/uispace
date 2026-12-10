// Isometric city: a block of towers with windows lighting up as dusk falls, seen from above
// at an angle and turning slowly. The pointer turns the city; a click sends a wave of lights
// out across it.
import { InstancedMesh, BoxGeometry, Object3D, InstancedBufferAttribute, Mesh, PlaneGeometry } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const N = 14

const VERTEX = /* glsl */ `
attribute vec3 aTower;
varying vec3 vLocal;
varying vec3 vNormal;
varying vec3 vTower;
void main() {
  vLocal = position * vec3(1.0, aTower.y, 1.0);
  vTower = aTower;
  vNormal = normal;
  vec3 p = position;
  p.y *= aTower.y;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
}`

const FRAGMENT = /* glsl */ `
uniform float uWave;
varying vec3 vLocal;
varying vec3 vNormal;
varying vec3 vTower;
void main() {
  vec3 n = normalize(vNormal);
  float side = n.y > 0.5 ? 1.0 : n.x > 0.5 ? 0.7 : n.z > 0.5 ? 0.5 : 0.35;
  vec3 wall = mix(uBg * 1.6 + 0.04, mix(uColor0, uBg, 0.6), vTower.z) * side;
  // Windows on the walls: a grid of cells, each lit or dark, switching on over time.
  vec2 cell = n.y > 0.5 ? vec2(0.0) : vec2((abs(n.x) > 0.5 ? vLocal.z : vLocal.x) * 5.0, vLocal.y * 6.0);
  vec2 f = fract(cell);
  float win = step(0.2, f.x) * step(f.x, 0.75) * step(0.25, f.y) * step(f.y, 0.75);
  float id = hash12(floor(cell) + vTower.xz * 37.0);
  float dist = length(vTower.xz);
  float on = step(id, 0.35 + 0.25 * sin(uTime * 0.2 + vTower.x)) + exp(-pow(dist - uWave, 2.0) * 0.8);
  vec3 lamp = mix(mix(uColor2, vec3(1.0, 0.8, 0.5), 0.6), uColor1, step(0.8, id));
  vec3 c = wall + lamp * win * clamp(on, 0.0, 1.0) * (n.y > 0.5 ? 0.0 : 1.0) * 0.95;
  if (n.y > 0.5) c += uColor1 * 0.06;
  gl_FragColor = vec4(c, 1.0);
}`

const GROUND = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 g = abs(fract(vUv * ${N + 4}.0) - 0.5);
  float road = smoothstep(0.42, 0.46, max(g.x, g.y));
  float fade = smoothstep(0.5, 0.2, length(vUv - 0.5));
  vec3 c = mix(uBg * 0.8, mix(uColor0, uBg, 0.3) * 0.6, road) * fade;
  gl_FragColor = vec4(c, 1.0);
}`

export function createIsometricCity(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'isometric-city',
    (ctx) => {
      const ground = new Mesh(new PlaneGeometry(N + 4, N + 4), material(ctx, { fragment: GROUND }, {}, { transparent: false }))
      ground.rotation.x = -Math.PI / 2
      const box = new BoxGeometry(0.72, 1, 0.72)
      box.translate(0, 0.5, 0)
      const towers = new Float32Array(N * N * 3)
      const wave = { value: -10 }
      const city = new InstancedMesh(box, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uWave: wave }, { transparent: false }), N * N)
      const dummy = new Object3D()
      for (let i = 0; i < N; i++)
        for (let j = 0; j < N; j++) {
          const k = i * N + j
          const x = i - (N - 1) / 2
          const z = j - (N - 1) / 2
          const centre = Math.exp(-(x * x + z * z) / 30)
          const h = 0.4 + Math.random() * 1.2 + centre * (2 + Math.random() * 4)
          towers.set([x, h, Math.random()], k * 3)
          dummy.position.set(x, 0, z)
          dummy.updateMatrix()
          city.setMatrixAt(k, dummy.matrix)
        }
      box.setAttribute('aTower', new InstancedBufferAttribute(towers, 3))
      city.frustumCulled = false
      const rig = new Object3D()
      rig.add(ground, city)
      ctx.scene.add(rig)
      ctx.camera.position.set(14, 13, 14)
      ctx.camera.lookAt(0, 1.2, 0)
      ctx.camera.fov = 30
      ctx.camera.far = 100
      ctx.camera.updateProjectionMatrix()
      return {
        update(dt, t) {
          const u = ctx.uniforms
          rig.rotation.y += ((t * 0.06 + (u.uPointer.value.x - 0.5) * 0.9 * u.uHover.value) - rig.rotation.y) * (1 - Math.exp(-dt * 3))
          wave.value += dt * 9
        },
        press() {
          wave.value = 0
        },
        resize(aspect) {
          ctx.camera.position.setLength(aspect < 1.2 ? 26 / aspect : 24)
        },
      }
    },
    options,
  )
}
