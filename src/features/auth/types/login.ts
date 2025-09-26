import { z } from "zod"

export interface LoginFormData {
  mobile: string
  otp: string
}

export const LoginSchema = z.object({
  mobile: z.string().min(10).max(10),
  otp: z.string().min(6).max(6),
})


