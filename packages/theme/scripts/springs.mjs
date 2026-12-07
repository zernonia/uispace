// Regenerates the --uv-spring-* tokens from UI SDK's public solveSpring.
// Usage: pnpm --filter @uiverse/theme springs  (prints CSS custom properties for src/tokens.css)
import { solveSpring } from '@ui-sdk/core/gesture'

const springs = { snappy: [0.3, 0.86], bouncy: [0.42, 0.62], gentle: [0.5, 0.92] } // [response s, damping ratio]
const round = (v) => String(Math.round(v * 1e4) / 1e4)

for (const [name, [response, damping]] of Object.entries(springs)) {
  const solver = solveSpring(response, damping, -100, 0) // displacement from target, in % of the move
  let duration = 0
  while (duration < 10_000 && !(Math.abs(solver.position(duration)) <= 0.15 && Math.abs(solver.velocity(duration)) <= 0.002)) duration++
  const stops = []
  for (let t = 0; t < duration; t += 1000 / 60) stops.push(round(1 + solver.position(t) / 100))
  stops.push('1')
  console.log(`--uv-spring-${name}: linear(${stops.join(', ')});`)
  console.log(`--uv-spring-${name}-duration: ${duration}ms;`)
}
