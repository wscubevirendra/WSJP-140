
import React from "react";

export default function AuthLoading() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

            <div className="w-full max-w-sm text-center">

                {/* Loader */}
                <div className="relative flex items-center justify-center mb-8">

                    <div className="w-16 h-16 border-4 border-gray-200 border-t-orange-500 rounded-full animate-spin"></div>

                    <div className="absolute w-8 h-8 bg-orange-500 rounded-full opacity-10 animate-pulse"></div>

                </div>

                {/* Heading */}
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    Verifying Authentication
                </h2>

                {/* Description */}
                <p className="text-sm text-gray-500 mb-6">
                    Please wait while we securely verify your account.
                </p>

                {/* Progress Bar */}
                <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full w-1/2 bg-orange-500 rounded-full animate-pulse"></div>
                </div>

                {/* Footer */}
                <p className="text-xs text-gray-400 mt-5">
                    Secure Admin Panel
                </p>

            </div>

        </div>
    );
}
