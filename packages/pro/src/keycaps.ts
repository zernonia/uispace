// Keycaps: a slice of a mechanical keyboard. Keys sink as the pointer passes over them and
// spring back up, their legends glowing; a click sends a ripple of keypresses across the board.
import { InstancedMesh, BoxGeometry, Object3D, InstancedBufferAttribute, Mesh, Raycaster, Plane, Vector2, Vector3 } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'
import { shade } from '@uiverse/scenes/three/shade'

const COLS = 14
const ROWS = 5

export function createKeycaps(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'keycaps',
    (ctx) => {
      // A keycap: a box tapered at the top in the vertex step, with a glowing legend dot.
      const cap = new BoxGeometry(0.9, 0.5, 0.9, 1, 1, 1)
      cap.translate(0, 0.25, 0)
      const tint = new Float32Array(COLS * ROWS)
      const press = new Float32Array(COLS * ROWS)
      cap.setAttribute('aTint', new InstancedBufferAttribute(tint, 1))
      const down = new InstancedBufferAttribute(press, 1)
      cap.setAttribute('aDown', down)
      const mat = shade(ctx, {
        color: 'mix(mix(vec3(0.92), uBg * 1.5 + 0.1, step(0.5, vTint)), uColor0, step(0.85, vTint)) * (1.0 - vDown * 0.15)',
        spec: 0.25,
        emit: 'mix(uColor1, vec3(1.0), 0.3) * smoothstep(0.12, 0.08, length(vLocal.xz - vec2(-0.2, 0.2))) * step(0.45, vLocal.y) * (0.4 + vDown * 1.6)',
      })
      mat.vertexShader = mat.vertexShader
        .replace('varying vec3 vLocal;', 'varying vec3 vLocal;\nattribute float aTint;\nattribute float aDown;\nvarying float vTint;\nvarying float vDown;')
        .replace('vLocal = position;', 'vLocal = position;\n  vTint = aTint;\n  vDown = aDown;\n  vec3 position = position;\n  position.xz *= 1.0 - step(0.45, position.y) * 0.18;\n  position.y -= aDown * 0.32 * step(0.0, position.y);')
      mat.fragmentShader = mat.fragmentShader.replace('varying vec3 vLocal;', 'varying vec3 vLocal;\nvarying float vTint;\nvarying float vDown;')
      const keys = new InstancedMesh(cap, mat, COLS * ROWS)
      keys.frustumCulled = false
      const dummy = new Object3D()
      const cells: [number, number][] = []
      for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < COLS; c++) {
          const k = r * COLS + c
          const x = c - (COLS - 1) / 2 + (r % 2) * 0.25
          const z = r - (ROWS - 1) / 2
          cells.push([x, z])
          tint[k] = c === 0 || c === COLS - 1 || r === ROWS - 1 ? 0.6 : Math.random() < 0.06 ? 0.9 : 0.2
          dummy.position.set(x, 0, z)
          dummy.updateMatrix()
          keys.setMatrixAt(k, dummy.matrix)
        }
      const plate = new Mesh(new BoxGeometry(COLS + 0.8, 0.3, ROWS + 0.6), shade(ctx, { color: 'mix(uBg, uColor0, 0.25)', spec: 0.5 }))
      plate.position.y = -0.15
      ctx.scene.add(plate, keys)
      ctx.camera.position.set(0, 9, 8)
      ctx.camera.lookAt(0, 0, 0.4)
      const ray = new Raycaster()
      const top = new Plane(new Vector3(0, 1, 0), -0.5)
      const hit = new Vector3(99, 0, 99)
      const ndc = new Vector2()
      const vel = new Float32Array(COLS * ROWS)
      let wave = -99
      return {
        update(dt) {
          const u = ctx.uniforms
          ndc.set(ctx.pointer.tx * 2 - 1, ctx.pointer.ty * 2 - 1)
          ray.setFromCamera(ndc, ctx.camera)
          if (!ray.ray.intersectPlane(top, hit)) hit.set(99, 0, 99)
          wave += dt * 14
          for (let k = 0; k < cells.length; k++) {
            const [x, z] = cells[k]
            const under = u.uHover.value > 0.3 && Math.abs(hit.x - x) < 0.5 && Math.abs(hit.z - z) < 0.5 ? 1 : 0
            const ring = Math.abs(Math.hypot(x - hit.x, z - hit.z) - wave) < 0.7 ? 1 : 0
            const target = Math.max(under, ring)
            // A stiff spring, so keys snap down and bounce back up.
            vel[k] += (target - press[k]) * 900 * dt
            vel[k] *= Math.exp(-dt * 22)
            press[k] = Math.min(1.05, Math.max(-0.1, press[k] + vel[k] * dt))
          }
          down.needsUpdate = true
          keys.rotation.y = plate.rotation.y = (u.uPointer.value.x - 0.5) * 0.15 * u.uHover.value
        },
        press() {
          wave = 0
        },
        resize(aspect) {
          ctx.camera.position.setLength(aspect < 1.6 ? 13 * (1.6 / aspect) : 12)
          ctx.camera.lookAt(0, 0, 0.4)
        },
      }
    },
    options,
  )
}
