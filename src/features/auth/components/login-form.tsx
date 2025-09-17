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

            <Card className="max-w-[520px] mx-auto">
                <CardHeader>
                    <CardTitle className="text-xl">Sign in</CardTitle>
                    <CardDescription>Grow with confidence, partner with EduFund</CardDescription>
                </CardHeader>
                <CardContent>
                    {stage === "mobile" && (
                        <form onSubmit={onMobileSubmit} className="space-y-3">
                            <div className="space-y-2">
                                <Label htmlFor="mobile" className="text-xs">Mobile number <span className="text-destructive">*</span></Label>
                                <div className="flex">
                                    <span className="flex select-none items-center px-2 rounded-l-md text-xs border border-input bg-input/30 text-muted-foreground" aria-hidden>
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
                                        className="flex-1 rounded-l-none"
                                        required
                                        autoComplete="tel-national"
                                    />
                                </div>
                                <p id="mobile-help" className="text-[11px] text-muted-foreground">Enter 10-digit mobile number.</p>
                                {errors.mobile_number && (
                                    <p id="mobile-error" className="text-xs text-destructive">{errors.mobile_number}</p>
                                )}
                            </div>

                            <Button type="submit" className="w-full mt-2">Continue</Button>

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
                                                <InputOTP
                                    maxLength={6}
                                    value={data.otp}
                                    onChange={(val) => setData((p) => ({ ...p, otp: val.replace(/\D/g, "").slice(0, 6) }))}
                                    aria-invalid={!!errors.otp}
                                    aria-describedby={errors.otp ? "otp-error" : undefined}
                                >
                                    <InputOTPGroup>
                                                        <InputOTPSlot index={0} aria-invalid={!!errors.otp} />
                                                        <InputOTPSlot index={1} aria-invalid={!!errors.otp} />
                                                        <InputOTPSlot index={2} aria-invalid={!!errors.otp} />
                                                        <InputOTPSlot index={3} aria-invalid={!!errors.otp} />
                                                        <InputOTPSlot index={4} aria-invalid={!!errors.otp} />
                                                        <InputOTPSlot index={5} aria-invalid={!!errors.otp} />
                                    </InputOTPGroup>
                                </InputOTP>
                                {errors.otp && (
                                    <p id="otp-error" className="text-xs text-destructive">{errors.otp}</p>
                                )}
                            </div>

                            <Button type="submit" className="w-full mt-2">Verify mobile number</Button>
                        </form>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}


