// Cloth flag: a silk banner pinned along one edge, rippling in the wind with soft light across
// its folds. The pointer sets the wind; holding down gusts.
import { Mesh, PlaneGeometry, DoubleSide, Group } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const VERTEX = /* glsl */ `
uniform float uWind;
varying vec3 vNormal;
varying vec2 vUv;
varying vec3 vView;
vec3 cloth(vec2 uv) {
  float pin = uv.x;
  float t = uTime * (1.6 + uWind * 2.5);
  float w = sin(uv.x * 7.0 - t * 2.0 + sin(uv.y * 3.0 + t * 0.7)) * 0.22 + snoise(vec3(uv * 2.5 - vec2(t * 0.6, 0.0), t * 0.2)) * 0.18;
  float z = w * pin * (0.6 + uWind);
  float sag = -pin * pin * 0.25 * (1.0 - uWind * 0.6);
  return vec3((uv.x - 0.5) * 4.2, (uv.y - 0.5) * 2.6 + sag, z);
}
void main() {
  vUv = uv;
  vec3 p = cloth(uv);
  float e = 0.01;
  vec3 n = normalize(cross(cloth(uv + vec2(e, 0.0)) - p, cloth(uv + vec2(0.0, e)) - p));
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  vNormal = normalize(normalMatrix * n);
  vView = normalize(-view.xyz);
  gl_Position = projectionMatrix * view;
}`

const FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying vec2 vUv;
varying vec3 vView;
void main() {
  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  // Three diagonal bands of the theme colours, woven texture on top.
  float band = vUv.x * 0.6 + vUv.y * 0.9;
  vec3 base = band < 0.5 ? uColor0 : band < 0.95 ? uColor1 : uColor2;
  float weave = 0.94 + 0.06 * sin(vUv.x * 600.0) * sin(vUv.y * 400.0);
  vec3 light = normalize(vec3(0.4, 0.6, 0.8));
  float diff = abs(dot(n, light));
  float sheen = pow(max(dot(reflect(-light, n), vView), 0.0), 18.0);
  vec3 c = base * (0.3 + diff * 0.85) * weave + sheen * 0.35;
  gl_FragColor = vec4(c, 1.0);
}`

const POLE = /* glsl */ `
varying vec3 vNormal;
void main() {
  float l = max(dot(normalize(vNormal), normalize(vec3(0.4, 0.6, 0.8))), 0.0);
  gl_FragColor = vec4(vec3(0.75) * (0.3 + l), 1.0);
}`

export function createClothFlag(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'cloth-flag',
    (ctx) => {
      const wind = { value: 0.3 }
      // Pinned at the pole: the group turns about the flag's left edge.
      const rig = new Group()
      rig.position.x = -2.1
      ctx.scene.add(rig)
      const flag = new Mesh(new PlaneGeometry(1, 1, 90, 60), material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uWind: wind }, { side: DoubleSide, transparent: false }))
      flag.position.x = 2.1
      rig.add(flag)
      const pole = new Mesh(new PlaneGeometry(0.07, 4.2), material(ctx, { fragment: POLE }, {}, { transparent: false, side: DoubleSide }))
      pole.position.set(-0.03, -0.4, 0)
      rig.add(pole)
      return {
        update(dt, t) {
          const u = ctx.uniforms
          const target = 0.25 + u.uPointer.value.x * 0.5 * u.uHover.value + u.uPress.value * 0.6 + Math.sin(t * 0.4) * 0.08
          wind.value += (target - wind.value) * (1 - Math.exp(-dt * 2))
          rig.rotation.y = -0.35 + (u.uPointer.value.x - 0.5) * 0.3
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1.2 ? 6.4 / aspect : 5.6
        },
      }
    },
    options,
  )
}
