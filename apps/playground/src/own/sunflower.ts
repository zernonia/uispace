import { InstancedMesh, Object3D, SphereGeometry } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade } from '@uispace/scenes/three/shade'

const SEEDS = 260
const TURN = Math.PI * (3 - Math.sqrt(5)) // the angle a sunflower puts between seeds

// Draws on <canvas data-slot="sunflower-canvas">. Colours, light and dark, speed, the pointer
// and freeing memory are the engine's job: this only says what is in the scene.
export const createSunflower = (options: ThreeEffectOptions = {}) =>
  threeEffect('sunflower', (ctx) => {
    const { scene, camera, uniforms } = ctx
    // ramp(0…1) runs through the three theme colours; vLocal and vWorld are positions.
    const seeds = new InstancedMesh(
      new SphereGeometry(0.1, 20, 14),
      shade(ctx, { color: 'ramp(length(vWorld.xy) / 2.1)', spec: 0.5 }),
      SEEDS,
    )
    seeds.frustumCulled = false
    scene.add(seeds)
    const seed = new Object3D()

    return {
      update(_dt, time) {
        const { x, y } = uniforms.uPointer.value
        for (let i = 0; i < SEEDS; i++) {
          const far = Math.sqrt(i / SEEDS) * 2
          const at = i * TURN + time * 0.05
          seed.position.set(Math.cos(at) * far, Math.sin(at) * far, Math.sin(far * 4 - time * 1.4) * 0.22)
          seed.scale.setScalar(0.45 + far * 0.45)
          seed.updateMatrix()
          seeds.setMatrixAt(i, seed.matrix)
        }
        seeds.instanceMatrix.needsUpdate = true
        seeds.rotation.set((0.5 - y) * 0.9 - 0.5, (x - 0.5) * 0.9, 0)
      },
      // Step back when the box is narrow, so nothing is cut off.
      resize(aspect) {
        camera.position.z = aspect < 1 ? 6.6 / aspect : 6.6
      },
    }
  }, options)
