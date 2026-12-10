// Dice roll: two dice on a felt tray. A click throws them: they tumble across the felt,
// bounce off the rim and settle on a random face. The pointer tilts the tray a little.
import { Mesh, BoxGeometry, PlaneGeometry, Group, Quaternion, Vector3, Euler } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'
import { shade, surface } from '@uiverse/scenes/three/shade'

const FELT = /* glsl */ `
void main() {
  vec2 p = vWorld.xz;
  float edge = smoothstep(3.6, 3.3, abs(p.x)) * smoothstep(2.4, 2.1, abs(p.y));
  vec3 felt = mix(uColor0, uBg, 0.45) * (0.9 + 0.1 * snoise(vec3(p * 20.0, 0.0)));
  vec3 wood = vec3(0.32, 0.18, 0.1);
  vec3 c = mix(wood, felt, edge) * (0.6 + 0.4 * smoothstep(5.0, 0.0, length(p)));
  gl_FragColor = vec4(c, 1.0);
}`

// Pips: the face is found from the local normal, then dots placed by count.
const PIPS = /* glsl */ `
float pip(vec2 q, vec2 c) { return smoothstep(0.13, 0.11, length(q - c)); }
float pips(vec3 p) {
  vec3 a = abs(p);
  vec2 q; float n;
  if (a.x > 0.49) { q = p.zy; n = p.x > 0.0 ? 1.0 : 6.0; }
  else if (a.y > 0.49) { q = p.xz; n = p.y > 0.0 ? 2.0 : 5.0; }
  else { q = p.xy; n = p.z > 0.0 ? 3.0 : 4.0; }
  q *= 2.0;
  float d = 0.0;
  if (n == 1.0 || n == 3.0 || n == 5.0) d += pip(q, vec2(0.0));
  if (n >= 2.0) d += pip(q, vec2(-0.5, -0.5)) + pip(q, vec2(0.5, 0.5));
  if (n >= 4.0) d += pip(q, vec2(-0.5, 0.5)) + pip(q, vec2(0.5, -0.5));
  if (n == 6.0) d += pip(q, vec2(-0.5, 0.0)) + pip(q, vec2(0.5, 0.0));
  return d;
}`

export function createDiceRoll(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'dice-roll',
    (ctx) => {
      const tray = new Mesh(new PlaneGeometry(9, 6.4), surface(ctx, FELT))
      tray.rotation.x = -Math.PI / 2
      const rig = new Group()
      rig.add(tray)
      ctx.scene.add(rig)
      const ivory = shade(ctx, { head: PIPS, color: 'mix(vec3(0.97, 0.95, 0.9), uColor0 * 0.6, pips(vLocal))', spec: 0.6 })
      const dice = [0, 1].map((i) => {
        const g = new BoxGeometry(1, 1, 1, 6, 6, 6)
        // Round the corners: pull each vertex toward a sphere a little.
        const p = g.attributes.position
        for (let k = 0; k < p.count; k++) {
          const v = new Vector3(p.getX(k), p.getY(k), p.getZ(k))
          const s = v.clone().normalize().multiplyScalar(0.62)
          v.lerp(s, Math.max(0, v.length() - 0.62) > 0 ? 0.18 : 0)
          p.setXYZ(k, v.x, v.y, v.z)
        }
        g.computeVertexNormals()
        const m = new Mesh(g, ivory)
        rig.add(m)
        return { m, pos: new Vector3(i ? 0.9 : -0.9, 0.5, 0), vel: new Vector3(), spin: new Vector3(), rest: new Quaternion().setFromEuler(new Euler(0, i * 0.6, 0)) }
      })
      ctx.camera.position.set(0, 6.5, 5.5)
      ctx.camera.lookAt(0, 0, 0.2)
      const q = new Quaternion()
      return {
        update(dt, t) {
          const u = ctx.uniforms
          for (const d of dice) {
            d.vel.y -= 25 * dt
            d.pos.addScaledVector(d.vel, dt)
            if (d.pos.y < 0.5) {
              d.pos.y = 0.5
              d.vel.y = Math.abs(d.vel.y) > 1.5 ? -d.vel.y * 0.45 : 0
              d.vel.x *= 0.82
              d.vel.z *= 0.82
              d.spin.multiplyScalar(0.7)
            }
            for (const [axis, lim] of [['x', 3.0], ['z', 1.8]] as const) {
              if (Math.abs(d.pos[axis]) > lim) {
                d.pos[axis] = Math.sign(d.pos[axis]) * lim
                d.vel[axis] *= -0.6
              }
            }
            const moving = d.spin.length() > 0.3 || d.pos.y > 0.52
            if (moving) {
              q.setFromAxisAngle(d.spin.clone().normalize(), d.spin.length() * dt)
              d.m.quaternion.premultiply(q)
            } else {
              // Settle flat on the nearest face.
              const e = new Euler().setFromQuaternion(d.m.quaternion)
              const snap = new Quaternion().setFromEuler(new Euler(Math.round(e.x / (Math.PI / 2)) * (Math.PI / 2), e.y, Math.round(e.z / (Math.PI / 2)) * (Math.PI / 2)))
              d.m.quaternion.slerp(snap, 1 - Math.exp(-dt * 10))
              d.spin.set(0, 0, 0)
            }
            d.m.position.copy(d.pos)
          }
          rig.rotation.x = (u.uPointer.value.y - 0.5) * -0.12 * u.uHover.value
          rig.rotation.z = (u.uPointer.value.x - 0.5) * -0.12 * u.uHover.value
          void t
        },
        press() {
          dice.forEach((d, i) => {
            d.pos.set(-2.6 + i * 0.5, 1.4 + i * 0.3, 1.2 - i * 0.8)
            d.vel.set(7 + Math.random() * 3, 6 + Math.random() * 3, -2 + Math.random() * 3)
            d.spin.set(Math.random() * 20 - 10, Math.random() * 20 - 10, Math.random() * 20 - 10)
          })
        },
        resize(aspect) {
          ctx.camera.position.setLength(aspect < 1.4 ? 9 * (1.4 / aspect) : 8.5)
          ctx.camera.lookAt(0, 0, 0.2)
        },
      }
    },
    options,
  )
}
