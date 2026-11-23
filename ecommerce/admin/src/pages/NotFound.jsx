
import React from "react";
import { FiAlertTriangle, FiArrowLeft, FiHome } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function NotFound() {

    const navigate = useNavigate();

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#f5f5f5] p-6">

            <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">

                {/* Error Icon */}
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50">
                    <FiAlertTriangle size={38} className="text-orange-500" />
                </div>

                {/* 404 */}
                <h1 className="mt-6 text-7xl font-extrabold tracking-tight text-[#155e52]">
                    404
                </h1>

                <h2 className="mt-3 text-2xl font-bold text-gray-800">
                    Page Not Found
                </h2>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500">
                    Sorry, the page you are looking for doesn't exist
                    or may have been moved to another location.
                </p>

                {/* Back to Dashboard */}
                <div className="mt-8 flex justify-center gap-3">

                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                        <FiArrowLeft size={17} />
                        Go Back
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/admin")}
                        className="flex items-center gap-2 rounded-xl bg-[#155e52] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#10483f]"
                    >
                        <FiHome size={17} />
                        Dashboard
                    </button>

                </div>

            </div>

        </div>
    );
}
