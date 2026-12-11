import puppeteer from 'puppeteer-core'
const br = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const p = await br.newPage(); await p.setViewport({ width: 900, height: 620 })
await p.setCookie({ name: 'uv-theme', value: 'dark', url: 'http://localhost:4877' })
await p.goto('http://localhost:4877/preview/weather-card/?fw=react', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1200))
const btn = await p.$('[data-slot=controls] button')
for (const n of ['a', 'b', 'c']) { await btn.click(); await new Promise(r => setTimeout(r, 900)); }
await p.screenshot({ path: '/tmp/g-storm.png' })
await br.close()
