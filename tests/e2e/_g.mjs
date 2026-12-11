import puppeteer from 'puppeteer-core'
const br = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--hide-scrollbars'] })
const p = await br.newPage(); await p.setViewport({ width: 900, height: 620, deviceScaleFactor: 1 })
await p.setCookie({ name: 'uv-theme', value: 'dark', url: 'http://localhost:4877' })
for (const id of process.argv.slice(2)) {
  await p.goto(`http://localhost:4877/preview/${id}/?fw=react`, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500))
  await p.screenshot({ path: `/tmp/g-${id}.png` })
}
await br.close()
