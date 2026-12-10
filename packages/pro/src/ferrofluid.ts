// Ferrofluid: a glossy black drop of magnetic fluid that grows spikes toward the pointer,
// like a magnet held close. Holding down pulls harder.
import { IcosahedronGeometry, Mesh, Vector3 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const SPIKES = 150

function directions() {
  const list: Vector3[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < SPIKES; i++) {
    const y = 1 - (i / (SPIKES - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    list.push(new Vector3(Math.cos(golden * i) * r, y, Math.sin(golden * i) * r))
  }
  return list
}

const VERTEX = /* glsl */ `
uniform vec3 uSpikes[${SPIKES}];
uniform vec3 uMagnet;
uniform float uPull;
varying vec3 vNormal;
varying vec3 vView;
float lift(vec3 n) {
  float h = snoise(n * 2.0 + uTime * 0.3) * 0.04;
  float near = max(dot(n, uMagnet), 0.0);
  float reach = 0.05 + pow(near, 2.0) * uPull * 1.3;
  for (int i = 0; i < ${SPIKES}; i++) {
    float c = dot(n, uSpikes[i]);
    // A cone: height falls linearly with the angle from the spike's axis.
    float spike = pow(max(0.0, 1.0 - acos(clamp(c, -1.0, 1.0)) / 0.15), 1.3);
    float strength = pow(max(dot(uSpikes[i], uMagnet), 0.0), 2.0);
    h = max(h, spike * reach * (0.3 + strength * 1.2));
  }
  return h;
}
vec3 shape(vec3 n) { return n * (1.0 + lift(n)); }
void main() {
  vec3 n = normalize(position);
  vec3 t = normalize(cross(n, abs(n.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 b = cross(n, t);
  float e = 0.008;
  vec3 a = shape(n);
  vec3 dn = normalize(cross(shape(normalize(n + t * e)) - a, shape(normalize(n + b * e)) - a));
  vec4 world = modelViewMatrix * vec4(a, 1.0);
  vNormal = normalize(normalMatrix * dn);
  vView = normalize(-world.xyz);
  gl_Position = projectionMatrix * world;
}`

const FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
vec3 studio(vec3 d) {
  vec3 c = mix(uBg * 0.3, mix(uColor0, uColor1, 0.5) * 0.8, smoothstep(-0.3, 0.8, d.y));
  c += smoothstep(0.85, 0.98, dot(d, normalize(vec3(-0.5, 0.7, 0.5)))) * 1.6;
  c += smoothstep(0.9, 0.99, dot(d, normalize(vec3(0.8, 0.1, 0.4)))) * uColor1 * 1.2;
  return c;
}
void main() {
  vec3 n = normalize(vNormal);
  vec3 r = reflect(-vView, n);
  float fresnel = 0.05 + 0.95 * pow(1.0 - max(dot(n, vView), 0.0), 4.0);
  vec3 color = vec3(0.015) + studio(r) * (fresnel * 1.2 + 0.25);
  gl_FragColor = vec4(color, 1.0);
}`

export function createFerrofluid(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'ferrofluid',
    (ctx) => {
      const magnet = { value: new Vector3(0, 0, 1) }
      const pull = { value: 0 }
      const drop = new Mesh(
        new IcosahedronGeometry(1, 64),
        material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uSpikes: { value: directions() }, uMagnet: magnet, uPull: pull }, { transparent: false }),
      )
      ctx.scene.add(drop)
      return {
        update(dt, t) {
          const u = ctx.uniforms
          drop.rotation.set(Math.sin(t * 0.2) * 0.2, t * 0.12, 0)
          const target = 0.15 + u.uHover.value * 0.45 + u.uPress.value * 0.45
          pull.value += (target - pull.value) * (1 - Math.exp(-dt * 5))
          magnet.value
            .set((u.uPointer.value.x - 0.5) * 2.6, (u.uPointer.value.y - 0.5) * 2.6, 1)
            .normalize()
            .applyQuaternion(drop.quaternion.clone().invert())
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 5.2 / aspect : 5.2
        },
      }
    },
    options,
  )
}
