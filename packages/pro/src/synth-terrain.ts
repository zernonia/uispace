// Synth terrain: an endless wireframe landscape rolling toward a striped sun, valley in the
// middle. The pointer steers the camera; holding down speeds the ride.
import { PlaneGeometry, Mesh, CircleGeometry } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const VERTEX = /* glsl */ `
uniform float uTravel;
varying vec2 vGrid;
varying float vHeight;
varying float vDepth;
void main() {
  vec3 p = position;
  vec2 g = vec2(p.x, p.y + uTravel);
  float valley = smoothstep(0.6, 3.2, abs(p.x));
  float h = (snoise(vec3(g * 0.28, 0.0)) * 0.5 + 0.5) * 1.6 + snoise(vec3(g * 0.9, 3.0)) * 0.18;
  h *= valley;
  p.z = h;
  vGrid = g;
  vHeight = h;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  vDepth = -view.z;
  gl_Position = projectionMatrix * view;
}`

const FRAGMENT = /* glsl */ `
varying vec2 vGrid;
varying float vHeight;
varying float vDepth;
void main() {
  vec2 cell = abs(fract(vGrid) - 0.5);
  vec2 w = fwidth(vGrid) * 1.5;
  float lines = max(smoothstep(0.5 - w.x, 0.5, cell.x), smoothstep(0.5 - w.y, 0.5, cell.y));
  vec3 glow = mix(uColor0, uColor1, clamp(vHeight / 1.6, 0.0, 1.0));
  vec3 fill = uBg * 0.8 + glow * 0.06;
  vec3 color = mix(fill, glow * 1.4, lines);
  color = mix(color, uBg, smoothstep(4.0, 18.0, vDepth));
  gl_FragColor = vec4(color, 1.0);
}`

const SUN = /* glsl */ `
varying vec2 vUv;
void main() {
  float disc = smoothstep(0.5, 0.49, length(vUv - 0.5));
  // Bands cut out of the lower half, wider toward the horizon, drifting down.
  float y = vUv.y;
  float gap = (0.5 - y) * 1.3;
  float keep = y > 0.5 ? 1.0 : step(gap, fract(y * 11.0 + uTime * 0.35));
  vec3 color = mix(uColor2, uColor1, smoothstep(0.1, 0.9, y));
  gl_FragColor = vec4(color, disc * keep);
}`

export function createSynthTerrain(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'synth-terrain',
    (ctx) => {
      const travel = { value: 0 }
      const ground = new Mesh(new PlaneGeometry(14, 22, 112, 176), material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uTravel: travel }, { transparent: false }))
      ground.rotation.x = -Math.PI / 2
      ground.position.set(0, -1, -8)
      const sun = new Mesh(new CircleGeometry(3.2, 64), material(ctx, { fragment: SUN }, {}, { depthWrite: false }))
      sun.position.set(0, 1.4, -19)
      sun.renderOrder = -1
      ctx.scene.add(sun, ground)
      ctx.camera.far = 60
      ctx.camera.updateProjectionMatrix()
      return {
        update(dt) {
          const u = ctx.uniforms
          if (u.uTime.value !== 0) travel.value += dt * (1.6 + u.uPress.value * 5)
          const px = u.uPointer.value.x - 0.5
          const py = u.uPointer.value.y - 0.5
          ctx.camera.position.set(px * 1.6, 0.35 + py * 0.6, 4)
          ctx.camera.lookAt(px * 0.6, 0.1, -10)
          ctx.camera.rotation.z = -px * 0.12
        },
      }
    },
    options,
  )
}
