import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { type LoginFormData } from "../types/login";
import { Link } from "react-router-dom";

interface OtpFormProps {
    data: LoginFormData;
    setData: React.Dispatch<React.SetStateAction<LoginFormData>>;
    errors: Partial<Record<keyof LoginFormData, string>>;
    resendTimer: number;
    verifyOtpMutation: {
        mutate: (params: { mobile: string; otp: string }) => void;
        isPending: boolean;
        error: Error | null;
    };
    resendOtpMutation: {
        mutate: (mobile: string) => void;
        isPending: boolean;
        error: Error | null;
    };
    verifyOtp: () => void;
    handleResendOtp: () => void;
}

export default function OtpForm({
    data,
    setData,
    errors,
    resendTimer,
    verifyOtpMutation,
    resendOtpMutation,
    verifyOtp,
    handleResendOtp
}: OtpFormProps) {
    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        verifyOtp();
    };

    return (
        <form onSubmit={onSubmit} className="space-y-3">
            <div className="space-y-2">
                <Label className="text-xs">Enter OTP</Label>
                <p className="text-[11px] text-muted-foreground">Please enter OTP sent to your email or mobile</p>

                {/* Framed OTP group to match screenshot */}
                <div className="rounded-md border border-input bg-input/20 px-3 py-3">
                    <div className="flex items-center justify-between gap-3">
                        <InputOTP
                            maxLength={6}
                            value={data.otp}
                            onChange={(val) => setData((p) => ({ ...p, otp: val.replace(/\D/g, "").slice(0, 6) }))}
                            aria-invalid={!!errors.otp}
                            aria-describedby={errors.otp ? "otp-error" : undefined}
                            containerClassName="w-full"
                            disabled={verifyOtpMutation.isPending || resendOtpMutation.isPending}
                        >
                            <InputOTPGroup className="gap-2">
                                <InputOTPSlot index={0} className="h-9 w-9" aria-invalid={!!errors.otp} />
                                <InputOTPSlot index={1} className="h-9 w-9" aria-invalid={!!errors.otp} />
                                <InputOTPSlot index={2} className="h-9 w-9" aria-invalid={!!errors.otp} />
                                <InputOTPSlot index={3} className="h-9 w-9" aria-invalid={!!errors.otp} />
                                <InputOTPSlot index={4} className="h-9 w-9" aria-invalid={!!errors.otp} />
                                <InputOTPSlot index={5} className="h-9 w-9" aria-invalid={!!errors.otp} />
                            </InputOTPGroup>
                        </InputOTP>

                        {/* Dynamic resend timer */}
                        <div className="shrink-0">
                            {resendTimer > 0 ? (
                                <span className="text-[11px] text-muted-foreground">Resend in: {resendTimer}s</span>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleResendOtp}
                                    disabled={resendOtpMutation.isPending}
                                    className="text-[11px] text-primary hover:underline disabled:opacity-50"
                                >
                                    Resend OTP
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {errors.otp && (
                    <p id="otp-error" className="text-xs text-destructive">{errors.otp}</p>
                )}
            </div>

            <Button type="submit" className="w-full mt-2 h-9 text-[13px]" disabled={verifyOtpMutation.isPending}>
                {verifyOtpMutation.isPending ? (
                    <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Verifying...
                    </>
                ) : (
                    "Verify mobile number"
                )}
            </Button>

            <div className="text-xs text-muted-foreground pt-2">
                Join us as EduFund Partner. <Link to="/signup" className="underline text-primary">Sign up</Link>
            </div>
        </form>
    );
}
