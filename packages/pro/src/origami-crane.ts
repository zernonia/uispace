// Origami crane: a folded paper crane gliding in a slow circle, its wings beating, against a
// soft paper sky with a few cranes far behind. The pointer tilts its flight; a click makes it
// flap harder and climb.
import { Mesh, BufferGeometry, BufferAttribute, Group, InstancedMesh, Object3D } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade, backdrop } from '@uispace/scenes/three/shade'

const SKY = /* glsl */ `
varying vec2 vUv;
void main() {
  vec3 c = mix(mix(uColor2, vec3(1.0, 0.92, 0.85), 0.6), mix(uColor0, vec3(1.0), 0.35), vUv.y);
  // Paper fibres.
  c *= 0.97 + 0.03 * snoise(vec3(vUv * uResolution / 6.0, 0.0));
  gl_FragColor = vec4(c, 1.0);
}`

/** The crane: body, neck, tail and two wings as flat folded panels. Wings are separate meshes. */
function panels(list: number[][][]) {
  const v: number[] = []
  for (const [a, b, c] of list) v.push(...a, ...b, ...c)
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(v), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array((v.length / 3) * 2), 2))
  g.computeVertexNormals()
  return g
}

export function createOrigamiCrane(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'origami-crane',
    (ctx) => {
      backdrop(ctx, SKY)
      const paper = shade(ctx, { color: 'mix(uColor0, vec3(1.0), 0.15)', flat: true, double: true, spec: 0.05 })
      const paper2 = shade(ctx, { color: 'mix(uColor0, uColor1, 0.4)', flat: true, double: true, spec: 0.05 })
      const body = panels([
        // Body: a diamond keel.
        [[0, 0, 0.5], [0, -0.35, 0], [0.12, 0.05, 0]], [[0, 0, 0.5], [-0.12, 0.05, 0], [0, -0.35, 0]],
        [[0, 0, -0.5], [0.12, 0.05, 0], [0, -0.35, 0]], [[0, 0, -0.5], [0, -0.35, 0], [-0.12, 0.05, 0]],
        // Neck up and forward, with the folded head; tail up and back.
        [[0, 0, 0.4], [0.03, 0, 0.5], [0, 0.9, 1.05]], [[0, 0, 0.4], [0, 0.9, 1.05], [-0.03, 0, 0.5]],
        [[0, 0.9, 1.05], [0.02, 0.85, 1.1], [0, 0.72, 1.32]],
        [[0, 0, -0.4], [0, 0.85, -1.1], [0.03, 0, -0.5]], [[0, 0, -0.4], [-0.03, 0, -0.5], [0, 0.85, -1.1]],
      ])
      const wing = (s: number) => panels([[[0, 0.05, 0.32], [0, 0.05, -0.32], [s * 1.25, 0.15, -0.15]], [[0, 0.05, 0.32], [s * 1.25, 0.15, -0.15], [s * 0.6, 0.1, 0.35]]])
      const crane = new Group()
      crane.add(new Mesh(body, paper))
      const left = new Group()
      const right = new Group()
      left.add(new Mesh(wing(-1), paper2))
      right.add(new Mesh(wing(1), paper2))
      crane.add(left, right)
      const flight = new Group()
      flight.add(crane)
      ctx.scene.add(flight)
      // A few small cranes far off.
      const far = new InstancedMesh(body, paper2, 7)
      const dummy = new Object3D()
      ctx.scene.add(far)
      ctx.camera.position.set(0, 0.5, 6)
      let beat = 1
      let lift = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          beat += (1 + u.uPress.value * 1.8 - beat) * (1 - Math.exp(-dt * 3))
          const flap = Math.sin(t * 3.2 * beat) * 0.55 * beat
          left.rotation.z = -flap
          right.rotation.z = flap
          lift += (u.uPress.value * 0.8 - lift) * (1 - Math.exp(-dt * 2))
          // A gentle circle, rising and falling with the wingbeat.
          const a = t * 0.35
          crane.position.set(Math.sin(a) * 1.6, Math.sin(t * 3.2 * beat - 1) * 0.08 + lift, Math.cos(a) * 0.6)
          crane.rotation.set(-0.1 - lift * 0.4, a + Math.PI / 2 + (u.uPointer.value.x - 0.5) * 0.8 * u.uHover.value, Math.cos(a) * 0.3 + (u.uPointer.value.y - 0.5) * 0.3 * u.uHover.value)
          for (let i = 0; i < 7; i++) {
            const b = t * 0.12 + i * 0.9
            dummy.position.set(((b * 1.3) % 16) - 8, 1.2 + Math.sin(i * 2.1) * 1.1, -8 - i)
            dummy.rotation.set(0, Math.PI / 2, 0)
            dummy.scale.setScalar(0.5)
            dummy.updateMatrix()
            far.setMatrixAt(i, dummy.matrix)
          }
          far.instanceMatrix.needsUpdate = true
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 6.5 / aspect : 6
        },
      }
    },
    options,
  )
}
