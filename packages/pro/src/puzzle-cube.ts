// Puzzle cube: a 3×3 twisty cube with coloured stickers that turns one layer at a time on its
// own, the twists easing in and out. The pointer turns the whole cube; a click twists faster.
import { Mesh, BoxGeometry, Group, Object3D, Vector3, Quaternion, BufferAttribute } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade } from '@uispace/scenes/three/shade'

// Sticker colours by face, from the theme and three fixed partners.
const FACE = /* glsl */ `
vec3 face(vec3 n) {
  vec3 a = abs(n);
  if (a.x > a.y && a.x > a.z) return n.x > 0.0 ? uColor0 : vec3(0.95);
  if (a.y > a.z) return n.y > 0.0 ? uColor1 : vec3(1.0, 0.82, 0.2);
  return n.z > 0.0 ? uColor2 : vec3(0.95, 0.45, 0.15);
}`

export function createPuzzleCube(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'puzzle-cube',
    (ctx) => {
      const cube = new Group()
      ctx.scene.add(cube)
      // Each cubie's stickers come from its home face normals, stored in the geometry's local
      // space, so they travel with the cubie as layers turn.
      const mat = shade(ctx, {
        head: FACE,
        color: 'mix(vec3(0.05), face(normalize(mat3(1.0) * vLocalNormal)), step(0.08, 0.5 - max(abs(vLocalUv.x - 0.5), abs(vLocalUv.y - 0.5))) * vOuter)',
        spec: 0.45,
      })
      // shade() gives vUv and vLocal; the sticker test needs the face's own uv and whether it
      // faces out, which come in as attributes below.
      mat.vertexShader = mat.vertexShader
        .replace('varying vec3 vLocal;', 'varying vec3 vLocal;\nattribute float aOuter;\nvarying float vOuter;\nvarying vec3 vLocalNormal;\nvarying vec2 vLocalUv;')
        .replace('vLocal = position;', 'vLocal = position;\n  vOuter = aOuter;\n  vLocalNormal = aHome;\n  vLocalUv = uv;')
        .replace('attribute float aOuter;', 'attribute float aOuter;\nattribute vec3 aHome;')
      mat.fragmentShader = mat.fragmentShader.replace('varying vec3 vLocal;', 'varying vec3 vLocal;\nvarying float vOuter;\nvarying vec3 vLocalNormal;\nvarying vec2 vLocalUv;')
      const cubies: Mesh[] = []
      for (let x = -1; x <= 1; x++)
        for (let y = -1; y <= 1; y++)
          for (let z = -1; z <= 1; z++) {
            const g = new BoxGeometry(0.96, 0.96, 0.96)
            const n = g.attributes.normal
            const outer = new Float32Array(n.count)
            const home = new Float32Array(n.count * 3)
            for (let i = 0; i < n.count; i++) {
              const nx = n.getX(i), ny = n.getY(i), nz = n.getZ(i)
              outer[i] = (nx > 0.5 && x === 1) || (nx < -0.5 && x === -1) || (ny > 0.5 && y === 1) || (ny < -0.5 && y === -1) || (nz > 0.5 && z === 1) || (nz < -0.5 && z === -1) ? 1 : 0
              home.set([nx, ny, nz], i * 3)
            }
            g.setAttribute('aOuter', new BufferAttribute(outer, 1))
            g.setAttribute('aHome', new BufferAttribute(home, 3))
            const m = new Mesh(g, mat)
            m.position.set(x, y, z)
            cube.add(m)
            cubies.push(m)
          }
      const pivot = new Object3D()
      cube.add(pivot)
      const axes = [new Vector3(1, 0, 0), new Vector3(0, 1, 0), new Vector3(0, 0, 1)]
      let move: { axis: Vector3; layer: number; dir: number; t: number; members: Mesh[] } | undefined
      let wait = 0.4
      let pace = 1
      const start = () => {
        const axis = axes[Math.floor(Math.random() * 3)]
        const layer = Math.floor(Math.random() * 3) - 1
        const members = cubies.filter((c) => Math.round(c.position.dot(axis)) === layer)
        pivot.rotation.set(0, 0, 0)
        pivot.updateMatrixWorld()
        for (const c of members) pivot.attach(c)
        move = { axis, layer, dir: Math.random() < 0.5 ? 1 : -1, t: 0, members }
      }
      const finish = () => {
        if (!move) return
        for (const c of move.members) {
          cube.attach(c)
          c.position.set(Math.round(c.position.x), Math.round(c.position.y), Math.round(c.position.z))
          // Snap to the nearest quarter turn so errors never build up.
          const e = c.rotation
          e.set(Math.round(e.x / (Math.PI / 2)) * (Math.PI / 2), Math.round(e.y / (Math.PI / 2)) * (Math.PI / 2), Math.round(e.z / (Math.PI / 2)) * (Math.PI / 2))
        }
        move = undefined
      }
      const q = new Quaternion()
      // From the corner at once: three faces show, also in a single still frame.
      cube.rotation.set(0.5, 0.6, 0)
      return {
        update(dt, t) {
          const u = ctx.uniforms
          pace += (1 + u.uPress.value * 3 - pace) * (1 - Math.exp(-dt * 4))
          if (!move) {
            wait -= dt * pace
            if (wait <= 0) start()
          } else {
            move.t = Math.min(1, move.t + dt * 1.8 * pace)
            const e = move.t < 0.5 ? 4 * move.t ** 3 : 1 - (-2 * move.t + 2) ** 3 / 2
            pivot.quaternion.copy(q.setFromAxisAngle(move.axis, e * move.dir * Math.PI / 2))
            if (move.t >= 1) {
              finish()
              wait = 0.25
            }
          }
          cube.rotation.x += (0.5 + (0.5 - u.uPointer.value.y) * 0.8 * u.uHover.value - cube.rotation.x) * (1 - Math.exp(-dt * 3))
          cube.rotation.y += (0.6 + t * 0.25 + (u.uPointer.value.x - 0.5) * 1.2 * u.uHover.value - cube.rotation.y) * (1 - Math.exp(-dt * 3))
        },
        press() {
          wait = 0
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 9.5 / aspect : 9.5
        },
      }
    },
    options,
  )
}
