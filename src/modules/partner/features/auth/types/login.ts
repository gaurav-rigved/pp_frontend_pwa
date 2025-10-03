import { z } from 'zod';

export interface LoginFormData {
  mobile: string;
  otp: string;
}

export const LoginSchema = z.object({
  mobile: z
    .string()
    .regex(/^[0-9]{10}$/, 'Mobile number must be 10 digits')
    .min(1, 'Mobile number is required'),
  otp: z.string().min(6, 'OTP must be 6 digits').max(6, 'OTP must be 6 digits'),
});
