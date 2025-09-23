import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

import { LoginSchema, type LoginFormData } from "../types/login";

export default function LoginForm() {
    const [stage, setStage] = useState<"mobile" | "otp">("mobile");
    const [data, setData] = useState<LoginFormData>({ mobile_number: "", otp: "" });
    const [errors, setErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({});

    const MobileSchema = LoginSchema.pick({ mobile_number: true });
    const OtpSchema = LoginSchema.pick({ otp: true });

    const validate = (mode: "mobile" | "otp") => {
        if (mode === "mobile") {
            const parsed = MobileSchema.safeParse({ mobile_number: data.mobile_number });
            if (parsed.success) {
                setErrors((e) => ({ ...e, mobile_number: undefined }));
                return true;
            }
            const flat = parsed.error.flatten();
            setErrors((e) => ({ ...e, mobile_number: flat.fieldErrors.mobile_number?.[0] }));
            return false;
        } else {
            const parsed = OtpSchema.safeParse({ otp: data.otp });
            if (parsed.success) {
                setErrors((e) => ({ ...e, otp: undefined }));
                return true;
            }
            const flat = parsed.error.flatten();
            setErrors((e) => ({ ...e, otp: flat.fieldErrors.otp?.[0] }));
            return false;
        }
    };

    const onMobileSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const ok = validate("mobile");
        if (!ok) return;
        setStage("otp");
    };

    const onOtpSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const ok = validate("otp");
        if (!ok) return;
        console.log("Verify OTP", data);
    };

    return (
        <div className="w-full mx-auto px-3 sm:px-4">
            <div className="text-center mb-4">
                <h1 className="text-2xl font-semibold text-[color:var(--ef-primary)]">edufund</h1>
            </div>

            {/* Card width tuned to reference (≈530px) */}
            <Card className="max-w-[530px] mx-auto bg-white">
                <CardHeader className="p-5 pb-3">
                    <CardTitle className="text-base">Sign in</CardTitle>
                    <CardDescription className="text-xs">Grow with confidence, partner with EduFund.</CardDescription>
                </CardHeader>
                <CardContent className="p-5 pt-3">
                    {stage === "mobile" && (
                        <form onSubmit={onMobileSubmit} className="space-y-3">
                            <div className="space-y-2">
                                <Label htmlFor="mobile" className="text-xs">Mobile number <span className="text-destructive">*</span></Label>
                                <div className="flex">
                                    <span className="flex select-none items-center px-2 rounded-l-md text-xs h-9 border border-input bg-input/30 text-muted-foreground" aria-hidden>
                                        +91
                                    </span>
                                    <Input
                                        id="mobile"
                                        type="tel"
                                        inputMode="numeric"
                                        pattern="[0-9]{10}"
                                        placeholder="Enter mobile number"
                                        value={data.mobile_number}
                                        onChange={(e) => setData((p) => ({ ...p, mobile_number: e.target.value }))}
                                        onBlur={() => validate("mobile")}
                                        aria-invalid={!!errors.mobile_number}
                                        aria-describedby={errors.mobile_number ? "mobile-error" : "mobile-help"}
                                        className="flex-1 rounded-l-none h-9"
                                        required
                                        autoComplete="tel-national"
                                    />
                                </div>
                                <p id="mobile-help" className="text-[11px] text-muted-foreground">Enter 10-digit mobile number.</p>
                                {errors.mobile_number && (
                                    <p id="mobile-error" className="text-xs text-destructive">{errors.mobile_number}</p>
                                )}
                            </div>

                            <Button type="submit" className="w-full mt-2 h-9 text-[13px]">Continue</Button>

                            <div className="text-xs text-muted-foreground pt-2">
                                Join us as EduFund Partner. <a href="#" className="underline text-primary">Sign up</a>
                            </div>
                        </form>
                    )}

                    {stage === "otp" && (
                        <form onSubmit={onOtpSubmit} className="space-y-3">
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

                                        {/* Placeholder resend timer aligned to right */}
                                        <span className="text-[11px] text-muted-foreground shrink-0">Resend in: 12 sec</span>
                                    </div>
                                </div>

                                {errors.otp && (
                                    <p id="otp-error" className="text-xs text-destructive">{errors.otp}</p>
                                )}
                            </div>

                            <Button type="submit" className="w-full mt-2 h-9 text-[13px]">Verify mobile number</Button>
                        </form>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}


