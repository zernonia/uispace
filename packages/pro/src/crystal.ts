// Crystal: a faceted gem that splits light into the theme's colours, with a glowing cage of
// edges around it. It turns toward the pointer; holding down spins it.
import { OctahedronGeometry, Mesh, EdgesGeometry, LineSegments, IcosahedronGeometry } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from './three/effect'

const FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec3 n = normalize(vNormal);
  float facing = clamp(dot(n, vView), 0.0, 1.0);
  // Each facet catches a different slice of the spectrum, shifted per channel (dispersion).
  float k = dot(n, normalize(vec3(0.3, 0.8, 0.5))) * 1.6 + uTime * 0.05;
  vec3 split = vec3(loopRamp(k).r, loopRamp(k + 0.04).g, loopRamp(k + 0.08).b);
  vec3 light = normalize(vec3(-0.3, 0.9, 0.5));
  float spec = pow(max(dot(reflect(-light, n), vView), 0.0), 30.0);
  float sparkle = pow(max(dot(reflect(-normalize(vec3(0.7, -0.2, 0.7)), n), vView), 0.0), 90.0);
  vec3 color = split * (0.55 + 0.9 * pow(1.0 - facing, 0.8)) + (spec + sparkle) * 1.2;
  gl_FragColor = vec4(color, 0.82);
}`

const EDGE = /* glsl */ `
varying vec2 vUv;
void main() { gl_FragColor = vec4(uColor1, 0.35 + uHover * 0.35); }`

export function createCrystal(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'crystal',
    (ctx) => {
      const gem = new Mesh(new OctahedronGeometry(1.1, 0), material(ctx, { fragment: FRAGMENT }))
      gem.scale.y = 1.35
      const cage = new LineSegments(new EdgesGeometry(new IcosahedronGeometry(1.75, 1)), material(ctx, { fragment: EDGE }, {}, { depthWrite: false }))
      ctx.scene.add(gem, cage)
      let spin = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          spin += dt * u.uPress.value * 6
          gem.rotation.set(-(u.uPointer.value.y - 0.5) * 0.9, t * 0.4 + spin + (u.uPointer.value.x - 0.5) * 1.5, 0)
          gem.position.y = Math.sin(t * 1.3) * 0.06
          cage.rotation.set(t * 0.07, -t * 0.1 - spin * 0.3, 0)
          cage.scale.setScalar(1 + u.uHover.value * 0.06)
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 5.4 / aspect : 5.4
        },
      }
    },
    options,
  )
}
