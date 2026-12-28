import * as z from 'zod'

export const schema = z.object({
  email: z.email('Enter an email like ada@lovelace.dev.'),
  plan: z.string().min(1, 'Pick a plan.'),
  terms: z.boolean().refine((on) => on, 'Accept the terms to go on.'),
})
