// Voxel text: your word built from little glossy blocks that tumble in from all directions and
// lock into place. The pointer pushes blocks out of the word like a magnet; a click blows the
// word apart and it rebuilds itself.
import { InstancedMesh, BoxGeometry, Object3D, Vector3 } from 'three'
import { threeEffect, type ThreeEffectOptions, type ThreeController } from '@uispace/scenes/three/effect'
import { shade } from '@uispace/scenes/three/shade'
import { textCells } from '@uispace/scenes/three/text'

export interface VoxelTextOptions extends ThreeEffectOptions {
  /** The word to build; short words read best. */
  text?: string
}

const MAX = 1400

export function createVoxelText(options: VoxelTextOptions = {}): ThreeController & { setText(text: string | undefined): void } {
  let text = options.text ?? 'uispace'
  let rebuild: (() => void) | undefined
  const controller = threeEffect(
    'voxel-text',
    (ctx) => {
      const mesh = new InstancedMesh(new BoxGeometry(0.9, 0.9, 0.9), shade(ctx, { color: 'ramp(clamp(vWorld.x * 0.035 + 0.5, 0.0, 1.0))', spec: 0.6 }), MAX)
      mesh.frustumCulled = false
      ctx.scene.add(mesh)
      let home: Vector3[] = []
      let pos: Vector3[] = []
      let vel: Vector3[] = []
      let spin: Vector3[] = []
      let span = 20
      const scatter = (p: Vector3) => p.set((Math.random() - 0.5) * 60, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 30 + 10)
      rebuild = () => {
        const { cells, width } = textCells(text, 20)
        const list = cells.slice(0, MAX)
        span = width
        home = list.map(([x, y]) => new Vector3(x, y, 0))
        pos = home.map(() => scatter(new Vector3()))
        vel = home.map(() => new Vector3())
        spin = home.map(() => new Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(8))
        mesh.count = home.length
        fit()
        ctx.wake()
      }
      const fit = () => {
        const h = Math.tan((ctx.camera.fov * Math.PI) / 360)
        ctx.camera.position.set(0, 0, Math.max((span * 0.62) / (h * ctx.aspect), 14 / h))
        ctx.camera.lookAt(0, 0, 0)
      }
      const dummy = new Object3D()
      const cursor = new Vector3()
      const d = new Vector3()
      rebuild()
      return {
        update(dt, t) {
          const u = ctx.uniforms
          const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
          cursor.set((u.uPointer.value.x - 0.5) * 2 * h * ctx.aspect, (u.uPointer.value.y - 0.5) * 2 * h, 0)
          for (let i = 0; i < home.length; i++) {
            if (ctx.still) {
              pos[i].copy(home[i])
              vel[i].set(0, 0, 0)
            }
            vel[i].addScaledVector(d.copy(home[i]).sub(pos[i]), dt * 28)
            d.copy(pos[i]).sub(cursor)
            const dist = d.length()
            if (dist < 5) vel[i].addScaledVector(d.setZ(Math.abs(d.z) + 2).normalize(), (5 - dist) * dt * 60 * u.uHover.value)
            vel[i].multiplyScalar(Math.exp(-dt * 5))
            pos[i].addScaledVector(vel[i], dt)
            const settle = Math.min(1, pos[i].distanceTo(home[i]) / 6)
            dummy.position.copy(pos[i])
            dummy.position.z += Math.sin(t * 2 + home[i].x * 0.3) * 0.15
            dummy.rotation.set(spin[i].x * settle, spin[i].y * settle, spin[i].z * settle)
            dummy.updateMatrix()
            mesh.setMatrixAt(i, dummy.matrix)
          }
          mesh.instanceMatrix.needsUpdate = true
          mesh.rotation.y = Math.sin(t * 0.4) * 0.12 + (u.uPointer.value.x - 0.5) * 0.3 * u.uHover.value
          mesh.rotation.x = (0.5 - u.uPointer.value.y) * 0.25 * u.uHover.value
        },
        press() {
          for (let i = 0; i < home.length; i++) vel[i].add(new Vector3(pos[i].x - cursor.x, pos[i].y - cursor.y, 8).normalize().multiplyScalar(40 + Math.random() * 30))
        },
        resize() {
          fit()
        },
      }
    },
    options,
  )
  return {
    ...controller,
    setText(next) {
      text = next || 'uispace'
      rebuild?.()
    },
  }
}
