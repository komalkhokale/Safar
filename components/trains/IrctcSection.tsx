"use client";

import { Mail, Phone } from "lucide-react";

interface IrctcSectionProps {
    irctcUsername: string;
    irctcPassword: string;
    email: string;
    mobile: string;
    onUsernameChange: (value: string) => void;
    onPasswordChange: (value: string) => void;
    onEmailChange: (value: string) => void;
    onMobileChange: (value: string) => void;
    errors: {
        irctcUsername?: string;
        irctcPassword?: string;
        email?: string;
        mobile?: string;
    };
}

export default function IrctcSection({
    irctcUsername,
    irctcPassword,
    email,
    mobile,
    onUsernameChange,
    onPasswordChange,
    onEmailChange,
    onMobileChange,
    errors,
}: IrctcSectionProps) {
    return (
        <div className="space-y-6 rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.05)] sm:p-6">
            {/* IRCTC Account */}
            <div>
                <h3 className="text-[1.85rem] font-semibold tracking-tight text-slate-950 sm:text-2xl">
                    IRCTC Account Details
                </h3>
            </div>

            <div className="rounded-3xl border border-slate-200 p-5">
                {/* Username */}
                <div className="flex flex-wrap items-center gap-3">
                    <p className="text-[1.02rem] font-semibold text-slate-950">IRCTC Username</p>
                    <button type="button" className="text-sm font-medium text-blue-600">
                        Why is this required?
                    </button>
                </div>

                <p className="mt-3 inline-flex rounded bg-[#FFF1D6] px-3 py-2 text-sm text-[#CA7B00]">
                    IRCTC username will be required after payment. Please ensure you have entered the correct username.
                </p>

                <div className="mt-4 flex flex-col gap-3 md:flex-row">
                    <input
                        value={irctcUsername}
                        onChange={(e) => onUsernameChange(e.target.value)}
                        placeholder="Enter IRCTC username"
                        className={`min-w-0 flex-1 rounded-2xl border px-4 py-4 text-sm outline-none ${errors.irctcUsername ? "border-red-400" : "border-slate-200 focus:border-blue-500"
                            }`}
                    />
                    <button
                        type="button"
                        className="inline-flex items-center justify-center rounded-2xl border border-blue-200 px-5 py-4 text-sm font-semibold text-blue-700"
                    >
                        CHANGE
                    </button>
                </div>
                {errors.irctcUsername && (
                    <p className="mt-2 text-sm text-red-600">{errors.irctcUsername}</p>
                )}

                {/* Password */}
                <div className="mt-6">
                    <p className="text-[1.02rem] font-semibold text-slate-950">IRCTC Password</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                        Please ensure you have your password ready. In case you do not have your password, we strongly recommend that you get a new password now.
                    </p>
                    <input
                        type="password"
                        value={irctcPassword}
                        onChange={(e) => onPasswordChange(e.target.value)}
                        placeholder="Enter IRCTC password"
                        className={`mt-4 w-full rounded-2xl border px-4 py-4 text-sm outline-none ${errors.irctcPassword ? "border-red-400" : "border-slate-200 focus:border-blue-500"
                            }`}
                    />
                    {errors.irctcPassword && (
                        <p className="mt-2 text-sm text-red-600">{errors.irctcPassword}</p>
                    )}
                </div>
            </div>

            {/* Contact Information */}
            <div>
                <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[1.85rem] font-semibold tracking-tight text-slate-950 sm:text-2xl">
                        Contact Information
                    </h3>
                    <span className="text-sm text-slate-400">
                        (We&apos;ll send your ticket and status updates here)
                    </span>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                    {/* Email */}
                    <label className="block">
                        <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                            <Mail className="h-4 w-4 text-slate-400" />
                            Email Id
                        </span>
                        <input
                            value={email}
                            onChange={(e) => onEmailChange(e.target.value)}
                            placeholder="Enter Email Id"
                            className={`w-full rounded-2xl border px-4 py-4 text-sm outline-none ${errors.email ? "border-red-400" : "border-slate-200 focus:border-blue-500"
                                }`}
                        />
                        {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
                    </label>

                    {/* Mobile */}
                    <label className="block">
                        <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                            <Phone className="h-4 w-4 text-slate-400" />
                            Mobile Number
                        </span>
                        <input
                            value={mobile}
                            onChange={(e) => onMobileChange(e.target.value.replace(/[^\d]/g, ""))}
                            placeholder="Enter Mobile Number"
                            className={`w-full rounded-2xl border px-4 py-4 text-sm outline-none ${errors.mobile ? "border-red-400" : "border-slate-200 focus:border-blue-500"
                                }`}
                        />
                        {errors.mobile && <p className="mt-2 text-sm text-red-600">{errors.mobile}</p>}
                    </label>
                </div>
            </div>
        </div>
    );
}