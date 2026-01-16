import * as z from 'zod'

export const LupaPasswordFormSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  captcha: z.string().min(1, 'Captcha is required'),
})
