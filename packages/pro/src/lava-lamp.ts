// Lava lamp: a retro lamp whose glowing wax rises in blobs, stretches, splits and sinks again
// inside the glass. The pointer warms the wax so it rises faster; a click sends up a big blob.
import { Mesh, LatheGeometry, Vector2, Group, CylinderGeometry, ConeGeometry } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'
import { shade, backdrop, surface } from '@uiverse/scenes/three/shade'

const ROOM = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  vec3 c = uBg * 0.7 + mix(uColor0, uColor1, 0.5) * exp(-length(p * vec2(1.6, 1.0)) * 3.0) * 0.25;
  gl_FragColor = vec4(c, 1.0);
}`

// The glass: rays marched through a field of moving metaballs inside the lamp's profile.
const GLASS = /* glsl */ `
uniform float uHeat;
uniform float uBurst;
float blobs(vec3 p) {
  float s = 0.0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float speed = (0.08 + fi * 0.017) * uHeat;
    float y = sin(uTime * speed * 6.0 + fi * 1.7) * 1.15;
    vec3 c = vec3(sin(fi * 2.3 + uTime * 0.2) * 0.16, y, cos(fi * 1.7 + uTime * 0.25) * 0.16);
    float r = 0.18 + 0.06 * sin(fi * 3.1 + uTime * 0.3);
    s += r * r / max(dot(p - c, p - c), 0.0001);
  }
  // The pool at the bottom, and a big blob on a click.
  s += 0.6 / max((p.y + 1.45) * (p.y + 1.45) * 6.0, 0.02);
  vec3 b = vec3(0.0, -1.2 + uBurst * 2.6, 0.0);
  s += uBurst * (1.0 - uBurst) * 0.6 / max(dot(p - b, p - b), 0.001);
  return s;
}
void main() {
  vec3 ro = cameraPosition;
  vec3 rd = normalize(vWorld - cameraPosition);
  vec3 n = normalize(vNormal);
  float fres = pow(1.0 - abs(dot(n, -rd)), 3.0);
  vec3 liquid = mix(uColor2, uBg, 0.2) * 0.35;
  vec3 col = liquid;
  // March from the glass surface inward.
  vec3 p = vWorld - vec3(0.0, 0.25, 0.0);
  float hit = 0.0;
  for (int i = 0; i < 40; i++) {
    float f = blobs(p);
    if (f > 1.0) { hit = 1.0; break; }
    p += rd * 0.04;
  }
  if (hit > 0.5) {
    vec2 e = vec2(0.02, 0.0);
    vec3 g = normalize(vec3(blobs(p + e.xyy) - blobs(p - e.xyy), blobs(p + e.yxy) - blobs(p - e.yxy), blobs(p + e.yyx) - blobs(p - e.yyx)));
    float rim = pow(1.0 - abs(dot(-g, rd)), 2.0);
    col = mix(uColor0, mix(uColor1, vec3(1.0, 0.9, 0.6), 0.4), smoothstep(-1.2, 1.0, p.y)) * (0.8 + rim * 0.8);
  }
  col += fres * 0.25 + pow(max(dot(reflect(rd, n), normalize(vec3(-0.5, 0.6, 0.6))), 0.0), 40.0) * 0.8;
  gl_FragColor = vec4(col, 1.0);
}`

export function createLavaLamp(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'lava-lamp',
    (ctx) => {
      backdrop(ctx, ROOM)
      const heat = { value: 1 }
      const burst = { value: 0 }
      const profile: Vector2[] = []
      for (let i = 0; i <= 30; i++) {
        const y = -1.6 + (i / 30) * 3.4
        const t = (y + 1.6) / 3.4
        profile.push(new Vector2(0.55 - Math.abs(t - 0.38) * 0.45 + 0.05, y))
      }
      const lamp = new Group()
      ctx.scene.add(lamp)
      const glass = new Mesh(new LatheGeometry(profile, 64), surface(ctx, GLASS, { uHeat: heat, uBurst: burst }))
      glass.position.y = 0.25
      const metal = shade(ctx, { color: 'mix(vec3(0.75), uColor0, 0.15)', spec: 1.4 })
      const base = new Mesh(new ConeGeometry(0.75, 1.3, 48, 1, true), metal)
      base.rotation.x = Math.PI
      base.position.y = -1.9
      const foot = new Mesh(new CylinderGeometry(0.85, 0.85, 0.1, 48), metal)
      foot.position.y = -2.55
      const cap = new Mesh(new ConeGeometry(0.33, 0.6, 48, 1, true), metal)
      cap.position.y = 2.15
      lamp.add(glass, base, foot, cap)
      ctx.camera.position.set(0, 0.2, 7.2)
      return {
        update(dt) {
          const u = ctx.uniforms
          heat.value += (1 + u.uHover.value * 0.8 - heat.value) * (1 - Math.exp(-dt))
          if (burst.value > 0) burst.value = Math.min(1, burst.value + dt * 0.25)
          if (burst.value >= 1) burst.value = 0
          lamp.rotation.y = (u.uPointer.value.x - 0.5) * 0.6 * u.uHover.value
        },
        press() {
          burst.value = 0.001
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 0.8 ? 7.2 / aspect * 0.8 : 7.2
        },
      }
    },
    options,
  )
}
