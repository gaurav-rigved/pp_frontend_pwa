import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useLogin } from "../hooks/useLogin";
import MobileForm from "./MobileForm";
import OtpForm from "./OtpForm";

export default function LoginForm() {
    const {
        stage,
        data,
        setData,
        errors,
        validate,
        resendTimer,
        requestOtp,
        verifyOtp,
        handleResendOtp,
        handleBackToMobile,
        requestOtpMutation,
        verifyOtpMutation,
        resendOtpMutation,
    } = useLogin();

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
                        <MobileForm
                            data={data}
                            setData={setData}
                            errors={errors}
                            validate={validate}
                            requestOtpMutation={requestOtpMutation}
                            requestOtp={requestOtp}
                        />
                    )}

                    {stage === "otp" && (
                        <OtpForm
                            data={data}
                            setData={setData}
                            errors={errors}
                            resendTimer={resendTimer}
                            verifyOtpMutation={verifyOtpMutation}
                            resendOtpMutation={resendOtpMutation}
                            verifyOtp={verifyOtp}
                            handleResendOtp={handleResendOtp}
                            onBackToMobile={handleBackToMobile}
                        />
                    )}
                </CardContent>
            </Card>
        </div>
    );
}