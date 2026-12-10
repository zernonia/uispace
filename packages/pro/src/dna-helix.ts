// DNA helix: a double helix of glossy beads and rungs, turning slowly. The pointer tilts
// it; holding down unwinds the twist.
import { InstancedMesh, SphereGeometry, CylinderGeometry, Object3D, Group, Vector3, Quaternion, InstancedBufferAttribute } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const PAIRS = 28

const VERTEX = /* glsl */ `
attribute float aShade;
varying vec3 vNormal;
varying vec3 vView;
varying float vShade;
void main() {
  vShade = aShade;
  vec4 world = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
  vView = normalize(-world.xyz);
  gl_Position = projectionMatrix * world;
}`

const FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying float vShade;
void main() {
  vec3 n = normalize(vNormal);
  float facing = clamp(dot(n, vView), 0.0, 1.0);
  vec3 base = ramp(vShade);
  vec3 light = normalize(vec3(-0.4, 0.8, 0.6));
  float diffuse = max(dot(n, light), 0.0);
  float spec = pow(max(dot(reflect(-light, n), vView), 0.0), 40.0);
  vec3 color = base * (0.25 + diffuse * 0.8) + spec * 0.8 + pow(1.0 - facing, 3.0) * base * 0.8;
  gl_FragColor = vec4(color, 1.0);
}`

export function createDnaHelix(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'dna-helix',
    (ctx) => {
      const mat = material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, {}, { transparent: false })
      const beads = new InstancedMesh(new SphereGeometry(0.11, 20, 14), mat, PAIRS * 2)
      const rungs = new InstancedMesh(new CylinderGeometry(0.025, 0.025, 1, 10), mat, PAIRS)
      const shadeBeads = new Float32Array(PAIRS * 2)
      const shadeRungs = new Float32Array(PAIRS)
      for (let i = 0; i < PAIRS; i++) {
        shadeBeads[i * 2] = 0.05
        shadeBeads[i * 2 + 1] = 0.95
        shadeRungs[i] = 0.5
      }
      beads.geometry.setAttribute('aShade', new InstancedBufferAttribute(shadeBeads, 1))
      rungs.geometry.setAttribute('aShade', new InstancedBufferAttribute(shadeRungs, 1))
      const helix = new Group()
      helix.add(beads, rungs)
      ctx.scene.add(helix)
      const dummy = new Object3D()
      const a = new Vector3()
      const b = new Vector3()
      const up = new Vector3(0, 1, 0)
      let twist = 1
      const layout = () => {
        for (let i = 0; i < PAIRS; i++) {
          const y = (i / (PAIRS - 1) - 0.5) * 4.2
          const angle = i * 0.42 * twist
          a.set(Math.cos(angle) * 0.6, y, Math.sin(angle) * 0.6)
          b.set(-a.x, y, -a.z)
          dummy.position.copy(a)
          dummy.quaternion.identity()
          dummy.scale.setScalar(1)
          dummy.updateMatrix()
          beads.setMatrixAt(i * 2, dummy.matrix)
          dummy.position.copy(b)
          dummy.updateMatrix()
          beads.setMatrixAt(i * 2 + 1, dummy.matrix)
          dummy.position.copy(a).add(b).multiplyScalar(0.5)
          dummy.quaternion.copy(new Quaternion().setFromUnitVectors(up, b.clone().sub(a).normalize()))
          dummy.scale.set(1, a.distanceTo(b) - 0.18, 1)
          dummy.updateMatrix()
          rungs.setMatrixAt(i, dummy.matrix)
        }
        beads.instanceMatrix.needsUpdate = true
        rungs.instanceMatrix.needsUpdate = true
      }
      layout()
      return {
        update(dt, t) {
          const u = ctx.uniforms
          const target = 1 - u.uPress.value * 0.85
          if (Math.abs(target - twist) > 0.0005) {
            twist += (target - twist) * (1 - Math.exp(-dt * 8))
            layout()
          }
          helix.rotation.set(-(u.uPointer.value.y - 0.5) * 0.8, t * 0.5, 0.35 + (u.uPointer.value.x - 0.5) * 0.6)
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 5.5 / aspect : 5.5
        },
      }
    },
    options,
  )
}
