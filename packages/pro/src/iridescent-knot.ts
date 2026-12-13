// Iridescent knot: a torus knot in thin-film colours, like oil on chrome. The pointer tilts
// it; holding down winds it up.
import { TorusKnotGeometry, Mesh } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec3 n = normalize(vNormal);
  float facing = clamp(dot(n, vView), 0.0, 1.0);
  // Interference: path length through the film shifts each channel's phase differently.
  float film = (1.0 - facing) * 2.2 + vUv.x * 3.0 + uTime * 0.12;
  vec3 rainbow = 0.5 + 0.5 * cos(TAU * (film + vec3(0.0, 0.33, 0.67)));
  vec3 tint = loopRamp(film * 0.5);
  vec3 color = mix(tint, rainbow, 0.35) * (0.35 + 0.75 * pow(1.0 - facing, 1.2));
  vec3 light = normalize(vec3(0.5, 0.8, 0.6));
  color += pow(max(dot(reflect(-light, n), vView), 0.0), 60.0) * 0.9;
  color += smoothstep(0.7, 1.0, 1.0 - facing) * tint * 0.5;
  gl_FragColor = vec4(color, 1.0);
}`

export function createIridescentKnot(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'iridescent-knot',
    (ctx) => {
      const knot = new Mesh(new TorusKnotGeometry(0.85, 0.28, 320, 48, 2, 3), material(ctx, { fragment: FRAGMENT }))
      ctx.scene.add(knot)
      let spin = 0
      return {
        update(dt) {
          const u = ctx.uniforms
          spin += dt * (0.35 + u.uPress.value * 2.2) * (u.uTime.value === 0 ? 0 : 1)
          knot.rotation.set(-(u.uPointer.value.y - 0.5) * 1.2 + 0.3, spin + (u.uPointer.value.x - 0.5) * 1.4, spin * 0.3)
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 5.2 / aspect : 5.2
        },
      }
    },
    options,
  )
}
