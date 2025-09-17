import z from "zod";

export interface SignUpFormData {
  firstName: string;
  lastName: string;
    mobileNumber: string;
    emailId: string;
    agreeToTerms: boolean;
}

export const SignUpSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  mobileNumber: z.number("Mobile number must be a number").min(1000000000, "Mobile number is required").max(9999999999, "Mobile number must be 10 digits"),
  emailId: z.string().email("Invalid email address"),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
});
