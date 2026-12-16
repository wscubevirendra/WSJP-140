
"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import api from "@/lib/api";

import {
    FiMail,
    FiLock,
    FiEye,
    FiEyeOff,
    FiArrowRight,
    FiShoppingBag,
    FiShield,
    FiCheckCircle
} from "react-icons/fi";

export default function Login() {

    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        rememberMe: true
    });

    function handleChange(e) {
        const { name, value, checked, type } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const response = await api.post(
                `/user/login`,
                formData,
            );

            if (response.data.success) {
                router.push("/");
            }

        } catch (error) {
            setError(
                error.response?.data?.message || "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">

            <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid lg:grid-cols-2">

                {/* LEFT SECTION */}
                <div className="hidden lg:flex flex-col justify-between bg-[#111827] text-white p-12 relative overflow-hidden">

                    <div className="absolute w-96 h-96 bg-orange-500/20 rounded-full blur-3xl -top-32 -right-32" />
                    <div className="absolute w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -bottom-20 -left-20" />

                    <div className="relative z-10 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center">
                            <FiShoppingBag size={25} />
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold">
                                ShopAdmin
                            </h2>
                            <p className="text-xs text-gray-400">
                                MANAGEMENT PORTAL
                            </p>
                        </div>
                    </div>

                    <div className="relative z-10 max-w-md">

                        <span className="text-orange-400 text-sm font-semibold tracking-widest uppercase">
                            Admin Dashboard
                        </span>

                        <h1 className="text-5xl font-bold leading-tight mt-5">
                            Manage your store with confidence.
                        </h1>

                        <p className="text-gray-400 mt-6 leading-7">
                            Everything you need to manage products,
                            orders, customers and business analytics
                            from one powerful dashboard.
                        </p>

                        <div className="mt-10 space-y-5">
                            {[
                                "Manage products and inventory",
                                "Track orders and customers",
                                "Monitor sales and analytics"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                                        <FiCheckCircle size={15} />
                                    </div>

                                    <span className="text-gray-300 text-sm">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative z-10 text-sm text-gray-500">
                        © 2026 ShopAdmin. All rights reserved.
                    </div>

                </div>

                {/* RIGHT SECTION */}
                <div className="flex items-center justify-center p-7 sm:p-12 lg:p-16">

                    <div className="w-full max-w-md">

                        {/* Mobile Logo */}
                        <div className="lg:hidden flex items-center gap-3 mb-10">
                            <div className="w-11 h-11 rounded-xl bg-orange-500 text-white flex items-center justify-center">
                                <FiShoppingBag size={23} />
                            </div>

                            <h2 className="text-xl font-bold text-gray-900">
                                ShopAdmin
                            </h2>
                        </div>

                        {/* Heading */}
                        <div className="mb-9">

                            <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
                                <FiShield size={27} />
                            </div>

                            <h1 className="text-3xl font-bold text-gray-900">
                                Welcome back!
                            </h1>

                            <p className="text-gray-500 mt-2">
                                Please enter your credentials to access
                                your admin dashboard.
                            </p>

                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mb-5 rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        {/* Login Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Email Address
                                </label>

                                <div className="relative">
                                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="admin@example.com"
                                        required
                                        className="w-full h-13 pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Password
                                    </label>

                                    <Link
                                        href="/admin/forgot-password"
                                        className="text-sm font-semibold text-orange-600 hover:text-orange-700"
                                    >
                                        Forgot Password?
                                    </Link>
                                </div>

                                <div className="relative">
                                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        required
                                        className="w-full h-13 pl-11 pr-12 py-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                                    >
                                        {showPassword
                                            ? <FiEyeOff size={19} />
                                            : <FiEye size={19} />
                                        }
                                    </button>
                                </div>
                            </div>

                            {/* Remember Me */}
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    name="rememberMe"
                                    checked={formData.rememberMe}
                                    onChange={handleChange}
                                    id="rememberMe"
                                    className="w-4 h-4 accent-orange-500 cursor-pointer"
                                />

                                <label
                                    htmlFor="rememberMe"
                                    className="text-sm text-gray-600 cursor-pointer"
                                >
                                    Remember me
                                </label>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-13 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {loading ? "Signing In..." : "Sign In to Dashboard"}

                                {!loading && <FiArrowRight size={19} />}
                            </button>

                        </form>

                        {/* Security Note */}
                        <div className="mt-8 p-4 bg-gray-50 border border-gray-100 rounded-xl flex gap-3">
                            <FiShield className="text-green-600 shrink-0 mt-0.5" size={19} />

                            <p className="text-xs text-gray-500 leading-5">
                                Your account is protected with secure
                                authentication. Only authorized
                                administrators can access this portal.
                            </p>
                        </div>

                        <p className="text-center text-xs text-gray-400 mt-8">
                            Protected Admin Access · Version 1.0
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}
