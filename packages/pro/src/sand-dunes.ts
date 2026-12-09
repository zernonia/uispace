// Sand dunes: rolling dunes at golden hour, the camera gliding slowly over them while wind
// streams sand off the crests. The pointer steers the glide; holding down lifts the wind.
import { Mesh, PlaneGeometry, Vector2 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from './three/effect'

const VERTEX = /* glsl */ `
uniform vec2 uOffset;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vHeight;
float dune(vec2 p) {
  p += uOffset;
  float warp = snoise(vec3(p * 0.08, 0.0)) * 2.5;
  float ridge = 1.0 - abs(sin((p.x * 0.35 + p.y * 0.12 + warp)));
  ridge = pow(ridge, 1.6);
  return ridge * 1.2 + snoise(vec3(p * 0.05, 3.0)) * 1.4 + snoise(vec3(p * 0.6, uTime * 0.05)) * 0.04;
}
void main() {
  vec3 p = position;
  float e = 0.15;
  float h = dune(p.xz);
  vec3 n = normalize(vec3(dune(p.xz - vec2(e, 0.0)) - dune(p.xz + vec2(e, 0.0)), 2.0 * e, dune(p.xz - vec2(0.0, e)) - dune(p.xz + vec2(0.0, e))));
  p.y = h;
  vHeight = h;
  vNormal = n;
  vec4 world = modelMatrix * vec4(p, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`

const FRAGMENT = /* glsl */ `
uniform vec2 uOffset;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vHeight;
void main() {
  vec3 n = normalize(vNormal);
  vec3 sun = normalize(vec3(-0.8, 0.35, -0.5));
  float lit = max(dot(n, sun), 0.0);
  vec3 sand = mix(uColor1, vec3(1.0, 0.8, 0.55), 0.5);
  vec3 shade = mix(uColor0, uBg, 0.4);
  vec3 c = mix(shade, sand, smoothstep(0.0, 0.6, lit));
  // Fine ripples in the sand.
  float rip = sin((vWorld.x + uOffset.x) * 18.0 + snoise(vec3((vWorld.xz + uOffset) * 1.5, 0.0)) * 3.0);
  c *= 0.94 + rip * 0.06 * lit;
  // Wind-blown sand off the crests.
  float crest = smoothstep(0.7, 1.4, vHeight) * (0.3 + uPress * 0.7);
  c += crest * smoothstep(0.2, 0.8, snoise(vec3((vWorld.xz + uOffset) * vec2(3.0, 0.6) - vec2(uTime * 2.0, 0.0), uTime))) * 0.35;
  float dist = length(vWorld - cameraPosition);
  vec3 haze = mix(uColor2, vec3(1.0, 0.85, 0.7), 0.6);
  c = mix(c, haze, 1.0 - exp(-max(dist - 4.0, 0.0) * 0.06));
  gl_FragColor = vec4(c, 1.0);
}`

const SKY = /* glsl */ `
varying vec2 vUv;
void main() {
  vec3 top = mix(uBg, uColor0, 0.35);
  vec3 low = mix(uColor2, vec3(1.0, 0.85, 0.7), 0.6);
  // Meets the haze at the horizon, so far dunes fade into the sky.
  vec3 c = mix(low, top, smoothstep(0.7, 1.05, vUv.y));
  float d = length((vUv - vec2(0.25, 0.74)) * vec2(uResolution.x / uResolution.y, 1.0));
  c += vec3(1.0, 0.85, 0.6) * exp(-d * 9.0) * 0.8;
  gl_FragColor = vec4(c, 1.0);
}`

export function createSandDunes(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'sand-dunes',
    (ctx) => {
      const offset = { value: new Vector2() }
      const sky = new Mesh(new PlaneGeometry(2, 2), material(ctx, { vertex: `varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`, fragment: SKY }, {}, { depthWrite: false, transparent: false }))
      sky.frustumCulled = false
      sky.renderOrder = -1
      ctx.scene.add(sky)
      const geometry = new PlaneGeometry(110, 110, 240, 240)
      geometry.rotateX(-Math.PI / 2)
      const ground = new Mesh(geometry, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uOffset: offset }, { transparent: false }))
      ground.position.z = -40
      ctx.scene.add(ground)
      ctx.camera.position.set(0, 3.2, 6)
      ctx.camera.far = 120
      ctx.camera.updateProjectionMatrix()
      return {
        update(dt) {
          const u = ctx.uniforms
          offset.value.y -= dt * 1.2 * (0.4 + u.uPress.value)
          offset.value.x += dt * (u.uPointer.value.x - 0.5) * 3 * u.uHover.value + dt * 0.15
          ctx.camera.position.y = 3.2 + (u.uPointer.value.y - 0.5) * 1.2
          ctx.camera.lookAt(0, 0.8, -8)
        },
      }
    },
    options,
  )
}
