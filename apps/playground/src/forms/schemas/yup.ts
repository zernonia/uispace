import { boolean, object, string } from 'yup'

export const schema = object({
  email: string()
    .required('Enter a valid email.')
    .email('Enter a valid email.'),
  plan: string().required('Pick a plan.'),
  terms: boolean()
    .oneOf([true], 'Accept the terms.'),
})
