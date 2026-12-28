// The Forms page's examples: a sign-up form, plain and with each framework's form libraries. Sent
// empty, put right, and sent again, with a real mouse and keyboard.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'

import.meta.glob([
  '../../apps/playground/src/forms/**/*',
  '../../packages/core/src/components/toggle-group.ts',
  '../../registry/toggle-group/toggle-group.spec.mjs',
])

const EXAMPLES = {
  react: ['plain', 'react-hook-form', 'tanstack', 'formik', 'conform'],
  vue: ['plain', 'vee-validate', 'vuelidate', 'regle', 'tanstack'],
  svelte: ['plain', 'tanstack', 'felte'],
  solid: ['plain', 'formisch'],
  angular: ['plain', 'signal-forms', 'reactive-forms', 'formly'],
  web: ['plain', 'tanstack', 'zod'],
}

let t
beforeAll(async () => { t = await startBrowser() })
afterAll(() => t.close())

for (const [fw, ids] of Object.entries(EXAMPLES)) {
  for (const id of ids) {
    test(`${fw}: ${id}`, async () => {
      const { page, url, errors } = t
      errors.length = 0
      await page.goto(url(`components.html?fw=${fw}&c=form-example--${id}`))
      await page.waitForSelector('.signup button[type="submit"]')
      await wait(300)
      const read = () => page.evaluate(() => ({
        errors: [...document.querySelectorAll('.signup [data-slot="field-error"]')].filter((e) => e.checkVisibility() && e.textContent.trim()).length,
        invalid: document.querySelector('.signup input[type="email"]').getAttribute('aria-invalid'),
        email: document.querySelector('.signup input[type="email"]').value,
        said: document.querySelector('.signup [role="status"]').textContent.trim(),
      }))
      await page.click('.signup button[type="submit"]')
      await wait(300)
      let now = await read()
      // The plain form starts on a plan, so only the email and the terms are missing.
      assert.equal(now.errors, id === 'plain' ? 2 : 3)
      assert.equal(now.invalid, 'true')
      assert.equal(now.said, '')

      await page.click('.signup input[type="email"]')
      await page.keyboard.type('ada@lovelace.dev')
      await (await page.$$('.signup :is([data-slot="toggle-group-item"], [data-slot="radio"])'))[2].click()
      await page.click('.signup [data-slot="checkbox"]')
      await wait(300)
      now = await read()
      assert.equal(now.errors, 0)
      assert.equal(now.email, 'ada@lovelace.dev')

      await page.click('.signup button[type="submit"]')
      await wait(400)
      assert.match((await read()).said, id === 'react-hook-form' ? /signed up/ : /ada@lovelace\.dev is on the Company plan/)
      assert.deepEqual(errors, [])
    })
  }
}
