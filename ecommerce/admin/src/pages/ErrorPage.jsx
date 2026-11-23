
import React from "react";
import { FiAlertCircle, FiRefreshCw, FiArrowLeft } from "react-icons/fi";

export default function ErrorPage({
    title = "Something went wrong!",
    message = "We couldn't load the data. Please try again.",
    onRetry,
}) {
    return (
        <div className="flex min-h-[70vh] items-center justify-center bg-[#f5f5f5] p-6">

            <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">

                {/* Error Icon */}
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
                    <FiAlertCircle size={40} className="text-red-500" />
                </div>

                {/* Error Content */}
                <h2 className="mt-6 text-2xl font-bold text-gray-800">
                    {title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                    {message}
                </p>

                {/* Actions */}
                <div className="mt-7 flex items-center justify-center gap-3">

                    <button
                        type="button"
                        onClick={onRetry}
                        className="flex items-center gap-2 rounded-xl bg-[#155e52] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#10483f]"
                    >
                        <FiRefreshCw size={16} />
                        Try Again
                    </button>

                </div>

            </div>

        </div>
    );
}
