// The Scene functions page: the engine under every WebGL and Three.js scene (@uispace/scenes).
// Same rules as core-functions.mjs; `file` prints a file of apps/playground/src/own, which the
// page also runs.
const BG = '@uispace/scenes/shader-background'
const FX = '@uispace/scenes/three/effect'
const SHADE = '@uispace/scenes/three/shade'
const GL = '@uispace/scenes/gl'
export default [
  { id: 'shader', title: 'A shader on a canvas', icon: 'webgl', text: 'The short way: write one fragment shader and get a component’s controller back. No Three.js involved.', items: [
    { name: 'shaderBackground, HEADER', from: BG, dom: true, sig: '(slot: string, fragment: string, { color?, animate? }) => { mount, setColor, destroy }', text: '`slot` is the `data-slot` of the canvas to draw on. Start your shader with `HEADER`, which declares `uv`, `size`, `time`, `pointer`, `hover`, `color` and `bg`, and write to `outColor`. With `animate: false` it draws only when the pointer moves.', file: 'ripples' },
  ] },
  { id: 'three', title: 'A Three.js scene', icon: 'gem', text: 'Say what is in the scene and how it changes. The camera, sizing, theme colours, pointer, reduced motion and clean-up are done for you. The examples import `three`, so add it to your project.', items: [
    { name: 'threeEffect', from: FX, dom: true, sig: '(slug: string, build: (ctx) => { update?, press?, resize? }, { colors?, speed? }) => { mount, setColors, setSpeed, destroy }', text: '`build` runs once, when the canvas first comes on screen. It gets the `scene`, `camera`, `uniforms` and `pointer`, and gives back what to do each frame, on a click and on a new shape. Anything you add to the scene is freed for you. If your entrance takes over a second, check `ctx.still` and put things in place at once.', file: 'sunflower' },
    { name: 'shade', from: SHADE, dom: true, sig: '(ctx, { color, spec?, emit?, alpha?, flat?, double?, head? }, uniforms?) => ShaderMaterial', text: 'A softly lit material whose colour is a line of GLSL. `emit` adds light of its own, `flat` gives facets, and it works on instanced meshes too.', code: `import { IcosahedronGeometry, Mesh } from 'three'
import { threeEffect } from '${FX}'
import { shade } from '${SHADE}'

export const createGem = () => threeEffect('gem', (ctx) => {
  const gem = new Mesh(new IcosahedronGeometry(1.2, 1), shade(ctx, { color: 'ramp(vUv.y)', emit: 'uColor1 * uHover * 0.2', flat: true }))
  ctx.scene.add(gem)
  return { update: (dt) => { gem.rotation.y += dt * 0.4 } }
})` },
    { name: 'fullscreenShader', from: FX, dom: true, sig: '(fragment: string, uniforms?) => (ctx) => Effect', text: 'A flat shader that fills the canvas, to pass to `threeEffect` in place of a scene. Over `shaderBackground` it adds three theme colours, presses, speed and the noise functions below.', code: `import { fullscreenShader, threeEffect } from '${FX}'

export const createMist = () => threeEffect('mist', fullscreenShader(\`
  varying vec2 vUv;
  void main() {
    float n = fbm(vec3(centred(vUv) * 2.0, uTime * 0.05)) * 0.5 + 0.5;
    gl_FragColor = vec4(mix(uBg, ramp(n), 0.6), 1.0);
  }\`))` },
    { name: 'backdrop', from: SHADE, dom: true, sig: '(ctx, fragment: string, uniforms?) => Mesh', text: 'A shader behind everything else in the scene, such as a sky.', code: `import { threeEffect } from '${FX}'
import { backdrop } from '${SHADE}'

export const createDusk = () => threeEffect('dusk', (ctx) => {
  backdrop(ctx, 'varying vec2 vUv;\\nvoid main() { gl_FragColor = vec4(mix(uBg, uColor0, vUv.y * 0.5), 1.0); }')
})` },
    { name: 'surface, material', from: SHADE, dom: true, sig: '(ctx, fragment, uniforms?, params?) => ShaderMaterial, (ctx, { vertex?, fragment }, uniforms?, params?) => ShaderMaterial', text: 'A material with a shader of your own. `surface` hands it the position, normal and view (`vWorld`, `vLocal`, `vNormal`, `vView`, `vUv`); `material`, from `three/effect`, lets you write the vertex shader as well. Uniforms you add are shared by the whole scene, so give them names of their own.', code: `import { Mesh, SphereGeometry } from 'three'
import { material, threeEffect } from '${FX}'
import { surface } from '${SHADE}'

export const createPlanet = () => threeEffect('planet', (ctx) => {
  const land = surface(ctx, 'void main() { gl_FragColor = vec4(ramp(snoise(vLocal * 1.6) * 0.5 + 0.5), 1.0); }')
  const air = material(ctx, { fragment: 'varying vec3 vNormal;\\nvarying vec3 vView;\\nvoid main() { gl_FragColor = vec4(uColor1, pow(1.0 - max(dot(vNormal, vView), 0.0), 3.0)); }' })
  ctx.scene.add(new Mesh(new SphereGeometry(1.2, 64, 48), land), new Mesh(new SphereGeometry(1.28, 64, 48), air))
})` },
    { name: 'textCells', from: '@uispace/scenes/three/text', dom: true, sig: '(text: string, rows?: number, font?: string) => { cells: [x, y][], width, height }', text: 'A word as a grid of filled cells, centred on zero, to build it out of blocks or particles. `rows` is how many cells tall it is.', code: `import { textCells } from '@uispace/scenes/three/text'

const { cells, width } = textCells('hello', 18)
console.log(cells.length, 'blocks over', width, 'columns')` },
  ] },
  { id: 'glsl', title: 'In your GLSL', icon: 'braces', text: 'Every shader made with the Three.js functions above can use these without importing anything. The text is also exported as `HEADER` from `@uispace/scenes/three/glsl`.', table: [
    ['`uTime`, `uResolution`', 'Seconds at the scene’s speed, and the size in pixels'],
    ['`uPointer`, `uHover`, `uPress`', 'The pointer (0 to 1, y up), and how far a hover or a press has eased in'],
    ['`uColor0`, `uColor1`, `uColor2`, `uBg`', 'The theme’s primary, its two partners and the background, or your `colors`'],
    ['`ramp(t)`, `loopRamp(t)`', 'A colour along those three; the second comes back round to the first'],
    ['`snoise(p)`, `fbm(p)`', '3D noise from about -1 to 1, smooth or with detail'],
    ['`hash12(p)`, `hash22(p)`', 'A random number, or two, for a 2D position'],
    ['`centred(uv)`', 'Coordinates from the middle, not stretched by the canvas’s shape'],
  ], items: [] },
  { id: 'stage', title: 'The stage underneath', icon: 'layers', text: 'For WebGL of your own from the first line. Browsers allow about 16 WebGL contexts a page; a stage shares one between all of them, runs only on screen, and halves its resolution on a machine that can’t keep up.', items: [
    { name: 'createStage', from: GL, dom: true, sig: '(canvas, make: (scene) => { frame, resize?, destroy? }, onTheme?: () => void) => { scene, wake, destroy }', text: '`frame` draws; return `false` to rest until you call `wake`. `onTheme` runs when the page’s colours change, so read yours again there. The context is shared, so set the WebGL state you need in every frame.', code: `import { createStage, cssColor, fullscreen, FULLSCREEN_VERTEX, program, rgb } from '${GL}'

const FRAGMENT = \`#version 300 es
precision highp float;
in vec2 uv;
out vec4 result;
uniform vec3 color;
uniform float time;
void main() { result = vec4(color * (0.6 + 0.4 * sin(uv.x * 9.0 + time)), 1.0); }\`

const canvas = document.querySelector('canvas')!
const read = () => rgb(cssColor(canvas, '--ui-primary', 'blue'), canvas)
let color = read()

const stage = createStage(canvas, () => {
  let shader: ReturnType<typeof program> | undefined
  let quad: ReturnType<typeof fullscreen> | undefined
  return {
    frame({ gl, time }) {
      shader ??= program(gl, FULLSCREEN_VERTEX, FRAGMENT) // first: it may ask for another frame
      quad ??= fullscreen(gl, shader.program)
      shader.use()
      gl.uniform3f(shader.uniform('color'), ...color)
      gl.uniform1f(shader.uniform('time'), time)
      quad.draw()
    },
    destroy() { quad?.destroy(); shader?.destroy() },
  }
}, () => { color = read(); stage.wake() })` },
    { name: 'program', from: GL, dom: true, sig: '(gl, vertex: string, fragment: string) => { program, use, uniform, destroy }', text: 'Compiles a pair of shaders without holding up the page. Inside `frame` it stops that frame until they are ready, so call it before anything else. If a shader is wrong it throws the browser’s message.', code: `import { FULLSCREEN_VERTEX, program } from '${GL}'

const gl = document.createElement('canvas').getContext('webgl2')!
const shader = program(gl, FULLSCREEN_VERTEX, '#version 300 es\\nprecision highp float;\\nout vec4 c;\\nvoid main() { c = vec4(1.0); }')
shader.use()` },
    { name: 'fullscreen, FULLSCREEN_VERTEX', from: GL, dom: true, sig: '(gl, program: WebGLProgram) => { draw, destroy }, string', text: 'Two triangles over the whole canvas, and the vertex shader that goes with them. It gives your fragment shader `uv`, from 0 to 1 with y up.', code: `import { fullscreen, FULLSCREEN_VERTEX, program } from '${GL}'

export function paint(gl: WebGL2RenderingContext, fragment: string) {
  const shader = program(gl, FULLSCREEN_VERTEX, fragment)
  const quad = fullscreen(gl, shader.program)
  shader.use()
  quad.draw()
}` },
    { name: 'rgb, cssColor', from: GL, dom: true, sig: '(color: string, el?: Element) => [r, g, b], (el: Element, variable: string, fallback: string) => string', text: 'A CSS colour as three numbers from 0 to 1, for a uniform, and the value of a CSS variable on an element. Pass the element to `rgb` as well, so a dark panel on a light page gets its own colours.', code: `import { cssColor, rgb } from '${GL}'

const panel = document.querySelector('.panel')!
const [r, g, b] = rgb(cssColor(panel, '--ui-primary', 'oklch(0.55 0.2 277)'), panel)
console.log(r, g, b)` },
  ] },
]
