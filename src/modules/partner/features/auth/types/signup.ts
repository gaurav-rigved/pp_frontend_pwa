import z from 'zod';

export interface SignUpFormData {
  firstName: string;
  lastName: string;
  mobileNumber: string;
  emailId: string;
  agreeToTerms: boolean;
}

export const SignUpSchema = z.object({
  firstName: z
    .string()
    .regex(/^[a-zA-Z]+$/, 'First name must contain only letters')
    .min(1, 'First name is required'),
  lastName: z
    .string()
    .regex(/^[a-zA-Z]+$/, 'Last name must contain only letters')
    .min(1, 'Last name is required'),
  mobileNumber: z
    .string()
    .regex(/^[0-9]{10}$/, 'Mobile number must be 10 digits')
    .min(1, 'Mobile number is required'),
  emailId: z.string().email('Invalid email address'),
  agreeToTerms: z.boolean().refine(val => val === true, {
    message: 'You must agree to the terms and conditions',
  }),
});
