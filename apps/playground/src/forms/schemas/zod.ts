import * as z from 'zod'

export const schema = z.object({
  email: z.email('Enter a valid email.'),
  plan: z.string().min(1, 'Pick a plan.'),
  terms: z.literal(true, 'Accept the terms.'),
})
