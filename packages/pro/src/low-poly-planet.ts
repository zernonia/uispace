// Low-poly planet: a faceted little world with seas, land and snowy peaks, a drifting cloud
// layer and a glowing atmosphere. The pointer turns it; holding down spins it faster.
import { IcosahedronGeometry, Mesh, Group, BackSide, AdditiveBlending } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const SURFACE_VERTEX = /* glsl */ `
flat varying float vHeight;
varying vec3 vView;
float terrain(vec3 n) {
  float h = snoise(n * 1.6 + 3.0) * 0.6 + snoise(n * 3.4 + 9.0) * 0.28 + snoise(n * 7.0) * 0.1;
  return h;
}
void main() {
  vec3 n = normalize(position);
  float h = terrain(n);
  float land = max(h, 0.0);
  vHeight = h;
  vec3 p = n * (1.0 + land * 0.16);
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  vView = view.xyz;
  gl_Position = projectionMatrix * view;
}`

const SURFACE_FRAGMENT = /* glsl */ `
flat varying float vHeight;
varying vec3 vView;
void main() {
  // Flat facets: the face normal from screen-space derivatives.
  vec3 n = normalize(cross(dFdx(vView), dFdy(vView)));
  vec3 light = normalize(vec3(-0.6, 0.5, 0.7));
  float diffuse = max(dot(n, light), 0.0);
  float h = vHeight;
  vec3 deep = mix(uBg, uColor0, 0.55);
  vec3 shallow = mix(uColor0, uColor2, 0.35);
  vec3 sand = mix(uColor1, vec3(1.0), 0.45);
  vec3 grass = mix(uColor2, uColor1, 0.3);
  vec3 rock = mix(uColor1, uBg, 0.45);
  vec3 c = h < -0.25 ? deep : h < 0.0 ? shallow : h < 0.06 ? sand : h < 0.32 ? grass : h < 0.48 ? rock : vec3(0.95);
  vec3 color = c * (0.22 + diffuse * 0.95);
  color += pow(max(dot(reflect(-light, n), normalize(-vView)), 0.0), 30.0) * (h < 0.0 ? 0.5 : 0.08);
  gl_FragColor = vec4(color, 1.0);
}`

const CLOUD_VERTEX = /* glsl */ `
varying vec3 vObject;
varying vec3 vNormal;
void main() {
  vObject = normalize(position);
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`

const CLOUD_FRAGMENT = /* glsl */ `
varying vec3 vObject;
varying vec3 vNormal;
void main() {
  // Sampled by direction on the sphere, so there is no seam.
  float c = smoothstep(0.12, 0.5, fbm(vObject * 2.2 + vec3(0.0, 0.0, uTime * 0.04)));
  float light = max(dot(normalize(vNormal), normalize(vec3(-0.6, 0.5, 0.7))), 0.0) * 0.8 + 0.2;
  gl_FragColor = vec4(vec3(light), c * 0.7);
}`

const ATMOSPHERE_FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
void main() {
  float rim = pow(1.0 - abs(dot(normalize(vNormal), vView)), 2.5);
  vec3 color = mix(uColor2, uColor0, 0.4) * rim * 1.3;
  gl_FragColor = vec4(color, rim);
}`

export function createLowPolyPlanet(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'low-poly-planet',
    (ctx) => {
      const world = new Group()
      const surface = new Mesh(new IcosahedronGeometry(1, 5), material(ctx, { vertex: SURFACE_VERTEX, fragment: SURFACE_FRAGMENT }, {}, { transparent: false }))
      const clouds = new Mesh(new IcosahedronGeometry(1.2, 4), material(ctx, { vertex: CLOUD_VERTEX, fragment: CLOUD_FRAGMENT }, {}, { depthWrite: false }))
      const air = new Mesh(new IcosahedronGeometry(1.34, 4), material(ctx, { fragment: ATMOSPHERE_FRAGMENT }, {}, { side: BackSide, blending: AdditiveBlending, depthWrite: false }))
      world.add(surface, clouds)
      ctx.scene.add(air, world)
      let spin = 0
      return {
        update(dt) {
          const u = ctx.uniforms
          if (u.uTime.value !== 0) spin += dt * (0.18 + u.uPress.value * 1.6)
          world.rotation.set(0.25 - (u.uPointer.value.y - 0.5) * 0.8, spin + (u.uPointer.value.x - 0.5) * 1.4, 0.2)
          clouds.rotation.y = spin * 0.3
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 4.8 / aspect : 4.8
        },
      }
    },
    options,
  )
}
