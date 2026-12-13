// Gear train: brass and steel gears meshing on a dark plate, each turning at the speed its
// teeth demand. The pointer drives the first gear (faster near it); a click reverses the train.
import { Mesh, ExtrudeGeometry, Shape, Group, CylinderGeometry, PlaneGeometry } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade, surface } from '@uispace/scenes/three/shade'

function gearShape(teeth: number, radius: number) {
  const s = new Shape()
  const depth = 0.16
  const steps = teeth * 4
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2
    const phase = i % 4
    const r = phase === 1 || phase === 2 ? radius + depth : radius
    if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r)
    else s.lineTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  const hole = new Shape()
  hole.absarc(0, 0, radius * 0.22, 0, Math.PI * 2, true)
  s.holes.push(hole)
  return s
}

const PLATE = /* glsl */ `
void main() {
  vec3 c = mix(uBg, uColor0, 0.12) * (0.85 + 0.15 * sin(vWorld.x * 60.0 + snoise(vec3(vWorld.xy * 2.0, 0.0)) * 3.0));
  c *= 0.7 + 0.3 * smoothstep(9.0, 0.0, length(vWorld.xy));
  gl_FragColor = vec4(c, 1.0);
}`

export function createGearTrain(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'gear-train',
    (ctx) => {
      ctx.scene.add(new Mesh(new PlaneGeometry(40, 30), surface(ctx, PLATE)))
      const brass = shade(ctx, { color: 'vec3(0.8, 0.6, 0.28) * (0.85 + 0.15 * sin(length(vLocal.xy) * 40.0))', spec: 1.2 })
      const steel = shade(ctx, { color: 'mix(vec3(0.7), uColor0, 0.25) * (0.85 + 0.15 * sin(length(vLocal.xy) * 40.0))', spec: 1.4 })
      const accent = shade(ctx, { color: 'uColor1', spec: 0.8 })
      // Gears laid out so each meshes with the one before: centre distance = r1 + r2 + depth.
      const spec = [
        { teeth: 18, r: 1.4, x: -2.6, y: 0.2, m: brass },
        { teeth: 10, r: 0.78, x: 0, y: 0, m: steel },
        { teeth: 24, r: 1.85, x: 0, y: 0, m: brass },
        { teeth: 8, r: 0.62, x: 0, y: 0, m: accent },
        { teeth: 14, r: 1.1, x: 0, y: 0, m: steel },
      ]
      const angles = [0, -0.5, 0.6, -0.9, 0.4]
      for (let i = 1; i < spec.length; i++) {
        const p = spec[i - 1]
        const d = p.r + spec[i].r + 0.18
        spec[i].x = p.x + Math.cos(angles[i]) * d
        spec[i].y = p.y + Math.sin(angles[i]) * d
      }
      const gears = spec.map((g, i) => {
        const geo = new ExtrudeGeometry(gearShape(g.teeth, g.r), { depth: 0.3, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 })
        const group = new Group()
        group.add(new Mesh(geo, g.m))
        const axle = new Mesh(new CylinderGeometry(g.r * 0.18, g.r * 0.18, 0.5, 20), steel)
        axle.rotation.x = Math.PI / 2
        group.add(axle)
        group.position.set(g.x, g.y, 0.05)
        ctx.scene.add(group)
        // Offset every other gear by half a tooth so the teeth interlock.
        return { group, ratio: 0, offset: i % 2 ? Math.PI / g.teeth : 0, teeth: g.teeth }
      })
      // Each gear turns opposite its neighbour, at the inverse ratio of teeth.
      gears.forEach((g, i) => (g.ratio = (i % 2 ? -1 : 1) * (gears[0].teeth / g.teeth)))
      const cx = spec.reduce((s, g) => s + g.x, 0) / spec.length
      const cy = spec.reduce((s, g) => s + g.y, 0) / spec.length
      ctx.camera.position.set(cx, cy - 2, 11)
      ctx.camera.lookAt(cx, cy, 0)
      let angle = 0
      let dir = 1
      let speed = 0.4
      return {
        update(dt) {
          const u = ctx.uniforms
          speed += (0.4 + u.uHover.value * (1.4 - Math.hypot(u.uPointer.value.x - 0.5, u.uPointer.value.y - 0.5) * 2) - speed) * (1 - Math.exp(-dt * 2))
          angle += dt * speed * dir
          for (const g of gears) g.group.rotation.z = angle * g.ratio + g.offset
          ctx.camera.position.x = cx + (u.uPointer.value.x - 0.5) * 2 * u.uHover.value
          ctx.camera.lookAt(cx, cy, 0)
        },
        press() {
          dir = -dir
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1.3 ? 12 / aspect * 1.3 : 12
        },
      }
    },
    options,
  )
}
