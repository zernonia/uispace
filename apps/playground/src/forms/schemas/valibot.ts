import * as v from 'valibot'

export const schema = v.object({
  email: v.pipe(
    v.string(),
    v.email('Enter a valid email.'),
  ),
  plan: v.pipe(
    v.string(),
    v.minLength(1, 'Pick a plan.'),
  ),
  terms: v.literal(true, 'Accept the terms.'),
})
