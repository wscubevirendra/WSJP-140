
"use client";

import { useState, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import api from "@/lib/api";

export default function OTPVerificationPage() {

    const router = useRouter();
    const searchParams = useSearchParams();

    const email = searchParams.get("email");

    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);
    const [error, setError] = useState("");

    const inputRefs = useRef([]);

    // Handle OTP input
    const handleChange = (value, index) => {

        if (!/^\d?$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;

        setOtp(newOtp);
        setError("");

        if (value && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    // Handle backspace
    const handleKeyDown = (e, index) => {

        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    // Handle paste
    const handlePaste = (e) => {

        e.preventDefault();

        const pastedOtp = e.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 6);

        if (!pastedOtp) return;

        const newOtp = Array(6).fill("");

        pastedOtp.split("").forEach((digit, index) => {
            newOtp[index] = digit;
        });

        setOtp(newOtp);

        const nextIndex = Math.min(pastedOtp.length, 5);
        inputRefs.current[nextIndex].focus();
    };

    // Verify OTP
    const handleSubmit = async (e) => {

        e.preventDefault();

        const otpValue = otp.join("");

        if (otpValue.length !== 6) {
            setError("Please enter a valid 6 digit OTP");
            return;
        }

        try {

            setLoading(true);
            setError("");

            const response = await api.post(
                `/user/verify-otp`,
                {
                    email,
                    otp: otpValue
                }
            );

            if (response.data.success) {
                router.push("/login");
            }

        } catch (error) {

            setError(
                error.response?.data?.message || "Invalid OTP"
            );

        } finally {
            setLoading(false);
        }
    };

    // Resend OTP
    const handleResendOTP = async () => {

        try {

            setResending(true);
            setError("");

            await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/user/resend-otp`,
                { email }
            );

            setOtp(["", "", "", "", "", ""]);
            inputRefs.current[0]?.focus();

        } catch (error) {

            setError(
                error.response?.data?.message || "Unable to resend OTP"
            );

        } finally {
            setResending(false);
        }
    };

    return (

        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">

            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

                <h1 className="mb-3 text-3xl font-bold">
                    Verify Your Email
                </h1>

                <p className="mb-2 text-gray-500">
                    Enter the 6-digit verification code sent to
                </p>

                <p className="mb-8 font-semibold text-black">
                    {email}
                </p>

                {error && (
                    <p className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="mb-8 flex justify-between gap-2">

                        {otp.map((digit, index) => (

                            <input
                                key={index}
                                ref={(el) => inputRefs.current[index] = el}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={(e) =>
                                    handleChange(e.target.value, index)
                                }
                                onKeyDown={(e) =>
                                    handleKeyDown(e, index)
                                }
                                onPaste={handlePaste}
                                className="h-14 w-12 rounded-lg border border-gray-300 text-center text-xl font-bold outline-none focus:border-black focus:ring-1 focus:ring-black"
                            />

                        ))}

                    </div>

                    <button
                        type="submit"
                        disabled={loading || otp.join("").length !== 6}
                        className="w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:bg-gray-800 disabled:opacity-50"
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>

                </form>

                <div className="mt-6 text-center">

                    <p className="text-sm text-gray-500">
                        Didn't receive the code?
                    </p>

                    <button
                        type="button"
                        onClick={handleResendOTP}
                        disabled={resending}
                        className="mt-2 font-semibold text-black hover:underline disabled:opacity-50"
                    >
                        {resending ? "Sending..." : "Resend OTP"}
                    </button>

                </div>

            </div>

        </div>
    );
}
