import { type } from 'arktype'

export const schema = type({
  email: type('string.email')
    .configure({ message: 'Enter a valid email.' }),
  plan: type('string > 0')
    .configure({ message: 'Pick a plan.' }),
  terms: type('true')
    .configure({ message: 'Accept the terms.' }),
})
