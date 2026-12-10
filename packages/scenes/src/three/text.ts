// Turns a word into a grid of filled cells by drawing it on a small 2D canvas, for scenes that
// build letters out of blocks, particles or light.
export function textCells(text: string, rows = 22, font = '800 20px system-ui, sans-serif') {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  ctx.font = font
  const width = Math.max(1, Math.ceil(ctx.measureText(text).width) + 4)
  canvas.width = width
  canvas.height = rows
  ctx.font = font
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#fff'
  ctx.fillText(text, 2, rows / 2 + 1)
  const data = ctx.getImageData(0, 0, width, rows).data
  const cells: [number, number][] = []
  for (let y = 0; y < rows; y++) for (let x = 0; x < width; x++) if (data[(y * width + x) * 4 + 3] > 120) cells.push([x - width / 2, rows / 2 - y])
  return { cells, width, height: rows }
}
