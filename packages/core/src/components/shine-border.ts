// Shine border: a light that runs around the border of whatever is inside. Pure CSS
// (a rotating conic gradient); the controller only has nothing to do.
const NONE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})

export function createShineBorder(_options: Record<string, never> = {}) {
  return { getState: () => NONE, subscribe: (_listener: () => void) => () => {}, mount(_root?: HTMLElement) {}, destroy() {} }
}
