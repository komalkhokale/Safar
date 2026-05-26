"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Mail, Lock, Phone, Eye, EyeOff, ArrowRight,
  CheckCircle, RefreshCw, Smartphone, ArrowLeft,
} from "lucide-react";

type Step = "input" | "otp" | "newPassword" | "success";

const slides = [
  {
    icon: (
      <svg viewBox="0 0 80 80" width="88" height="88" fill="none">
        <rect x="10" y="20" width="60" height="45" rx="6" fill="#e3f2fd" stroke="#1e88e5" strokeWidth="2" />
        <rect x="20" y="30" width="40" height="6" rx="3" fill="#1e88e5" opacity="0.5" />
        <rect x="20" y="42" width="28" height="6" rx="3" fill="#1e88e5" opacity="0.3" />
        <circle cx="60" cy="58" r="14" fill="#1e88e5" />
        <path d="M54 58l4 4 8-8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Faster Bookings",
    desc: "Save your travellers' details for faster bookings on any device",
  },
  {
    icon: (
      <svg viewBox="0 0 80 80" width="88" height="88" fill="none">
        <circle cx="40" cy="36" r="20" fill="#e3f2fd" stroke="#1e88e5" strokeWidth="2" />
        <path d="M30 36a10 10 0 0 1 20 0" stroke="#1e88e5" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="40" cy="36" r="4" fill="#1e88e5" />
        <path d="M40 56v8M30 60l10-4 10 4" stroke="#1e88e5" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Best Prices",
    desc: "Get exclusive deals and best prices for flights, hotels & more",
  },
  {
    icon: (
      <svg viewBox="0 0 80 80" width="88" height="88" fill="none">
        <rect x="15" y="25" width="50" height="35" rx="6" fill="#EAF4FF" stroke="#1976D2" strokeWidth="2" />
        <path d="M28 42l8 8 16-16" stroke="#1976D2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="25" y="15" width="30" height="18" rx="4" fill="#FFFFFF" stroke="#1976D2" strokeWidth="2" />
        <circle cx="40" cy="24" r="4" fill="#42A5F5" />
      </svg>
    ),
    title: "Secure Payments",
    desc: "Your transactions are safe with our bank-grade security",
  },
];

function validatePassword(password: string) {
  const ok =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[!@#$%^&*]/.test(password);
  return ok ? "" : "Password must be 8+ chars with uppercase, lowercase, number & special character";
}

// Simple toast component
function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-green-600 text-white text-sm font-medium px-5 py-3 rounded-2xl shadow-lg animate-fade">
      <CheckCircle size={16} />
      {message}
    </div>
  );
}

function ForgotPasswordContent() {
  const router = useRouter();
  const [slide, setSlide] = useState(0);
  const [step, setStep] = useState<Step>("input");

  // Step 1
  const [identifier, setIdentifier] = useState("");
  const [inputError, setInputError] = useState("");

  // Step 2
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  // Mock OTP for frontend-only demo
  const MOCK_OTP = "123456";

  // Step 3
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwdType, setPwdType] = useState("text");
  const [confirmPwdType, setConfirmPwdType] = useState("text");
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [pwdTouched, setPwdTouched] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);
  const [pwdError, setPwdError] = useState("");

  // Toast
  const [toast, setToast] = useState("");

  const trimmedIdentifier = identifier.trim();
  const isPhone = /^[0-9]{10}$/.test(trimmedIdentifier);
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedIdentifier);
  const isValidIdentifier = isPhone || isEmail;

  const passwordValidationError = validatePassword(newPassword);
  const confirmPwdError = newPassword !== confirmPassword ? "Passwords do not match" : "";
  const canSubmit = !passwordValidationError && !confirmPwdError && newPassword.length > 0;

  // Slide auto-advance
  useEffect(() => {
    const interval = setInterval(() => setSlide((p) => (p + 1) % slides.length), 3000);
    return () => clearInterval(interval);
  }, []);

  // Delayed password type (prevent autofill)
  useEffect(() => {
    const t = window.setTimeout(() => {
      setPwdType("password");
      setConfirmPwdType("password");
    }, 100);
    return () => window.clearTimeout(t);
  }, []);

  // STEP 1 — Send OTP (frontend only, just move to next step)
  const handleSendOtp = () => {
    setInputError("");
    if (!isValidIdentifier) {
      setInputError("Please enter a valid email or 10-digit phone number");
      return;
    }
    setStep("otp");
  };

  // STEP 2 — Verify OTP
  const handleVerifyOtp = () => {
    setOtpError("");
    if (otp.length !== 6) {
      setOtpError("Please enter a valid 6-digit OTP.");
      return;
    }
    // Frontend demo: accept any 6-digit OTP
    setStep("newPassword");
  };

  // Resend OTP (frontend only)
  const handleResend = () => {
    setOtp("");
    setOtpError("");
    setToast("OTP resent successfully!");
  };

  // STEP 3 — Reset Password (frontend only)
  const handleResetPassword = () => {
    setPwdTouched(true);
    setConfirmTouched(true);
    setPwdError(passwordValidationError);
    if (!canSubmit) return;

    // Show toast and redirect
    setToast("Password reset successfully!");
    window.setTimeout(() => {
      router.push("/auth?tab=login");
    }, 2000);
  };

  const handleBack = () => {
    setInputError("");
    setOtpError("");
    setPwdError("");
    if (step === "input") router.push("/auth?tab=login");
    else if (step === "otp") { setOtp(""); setStep("input"); }
    else { setNewPassword(""); setConfirmPassword(""); setPwdTouched(false); setConfirmTouched(false); setStep("otp"); }
  };

  return (
    <>
      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      <div className="min-h-screen bg-[#faf5f5] flex items-center justify-center p-4">
        <div className="w-full max-w-[900px] bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[540px]">

          {/* ── LEFT PANEL ── */}
          <div className="hidden md:flex flex-col items-center justify-center w-[42%] bg-[#f0faf0] px-10 py-12 gap-6">
            <div key={slide} className="flex flex-col items-center animate-fade">
              <div className="w-28 h-28 bg-white rounded-3xl shadow-sm flex items-center justify-center">
                {slides[slide].icon}
              </div>
              <div className="text-center mt-5">
                <h3 className="text-xl font-bold text-blue-700 mb-2">{slides[slide].title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-[220px]">{slides[slide].desc}</p>
              </div>
            </div>
            <div className="flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`rounded-full transition-all ${
                    i === slide ? "w-6 h-2.5 bg-blue-600" : "w-2.5 h-2.5 bg-blue-200 hover:bg-blue-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="flex-1 flex flex-col px-8 py-10 md:px-10">

            {/* Back button */}
            <button
              onClick={handleBack}
              className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-blue-600 mb-6 w-fit transition-colors"
            >
              <ArrowLeft size={15} />
              {step === "input" ? "Back to Login" : "Back"}
            </button>

            {/* ── STEP 1: Input ── */}
            {step === "input" && (
              <div className="flex flex-col gap-4 flex-1">
                <div className="mb-1">
                  <h2 className="text-lg font-bold text-slate-800">Forgot Password?</h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Enter your registered email or phone number. We&apos;ll send you an OTP.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Email or Phone Number</label>
                  <div className="relative flex items-center">
                    {isPhone
                      ? <Phone size={16} className="absolute left-3.5 text-slate-400 pointer-events-none" />
                      : <Mail  size={16} className="absolute left-3.5 text-slate-400 pointer-events-none" />
                    }
                    <input
                      type="text"
                      placeholder="Enter email or 10-digit phone"
                      value={identifier}
                      onChange={(e) => { setIdentifier(e.target.value); setInputError(""); }}
                      inputMode={isPhone ? "numeric" : "email"}
                      autoComplete="off"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm
                                 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500
                                 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                  {inputError && (
                    <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mt-1">
                      {inputError}
                    </p>
                  )}
                </div>

                <button
                  onClick={handleSendOtp}
                  disabled={!isValidIdentifier}
                  className="mt-auto w-full flex items-center justify-center gap-2 py-3.5 rounded-xl
                             bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-sm font-semibold
                             shadow-sm shadow-blue-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  Send OTP
                  <ArrowRight size={16} />
                </button>
              </div>
            )}

            {/* ── STEP 2: OTP ── */}
            {step === "otp" && (
              <div className="flex flex-col gap-4 flex-1">
                <div className="mb-1">
                  <h2 className="text-lg font-bold text-slate-800">Enter OTP</h2>
                  <p className="text-sm text-slate-500 mt-1">
                    A 6-digit OTP was sent to{" "}
                    <span className="font-medium text-slate-700">{trimmedIdentifier}</span>
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">One-Time Password</label>
                  <div className="relative flex items-center">
                    <Smartphone size={16} className="absolute left-3.5 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="Enter 6-digit OTP"
                      value={otp}
                      onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "").slice(0, 6)); setOtpError(""); }}
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm
                                 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100
                                 transition-all tracking-widest font-mono"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <p className="text-xs text-blue-600 flex items-center gap-1">
                      <CheckCircle size={12} />
                      OTP sent to {isPhone ? `+91 ${trimmedIdentifier}` : trimmedIdentifier}
                    </p>
                    <button
                      type="button"
                      onClick={handleResend}
                      className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1"
                    >
                      <RefreshCw size={11} /> Resend
                    </button>
                  </div>
                  {otpError && (
                    <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                      {otpError}
                    </p>
                  )}
                </div>

                <button
                  onClick={handleVerifyOtp}
                  disabled={otp.length !== 6}
                  className="mt-auto w-full flex items-center justify-center gap-2 py-3.5 rounded-xl
                             bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-sm font-semibold
                             shadow-sm shadow-blue-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  Verify OTP
                  <ArrowRight size={16} />
                </button>
              </div>
            )}

            {/* ── STEP 3: New Password ── */}
            {step === "newPassword" && (
              <div className="flex flex-col gap-4 flex-1">
                <div className="mb-1">
                  <h2 className="text-lg font-bold text-slate-800">Set New Password</h2>
                  <p className="text-sm text-slate-500 mt-1">Choose a strong new password for your account.</p>
                </div>

                {/* New Password */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">New Password</label>
                  <div className="relative flex items-center">
                    <input type="password" style={{ display: "none" }} aria-hidden="true" tabIndex={-1} readOnly />
                    <Lock size={16} className="absolute left-3.5 text-slate-400 pointer-events-none" />
                    <input
                      type={showPwd ? "text" : pwdType}
                      placeholder="Min. 8 characters"
                      value={newPassword}
                      onChange={(e) => { setNewPassword(e.target.value); setPwdError(""); }}
                      onBlur={() => { setPwdTouched(true); setPwdError(validatePassword(newPassword)); }}
                      autoComplete="new-password"
                      data-lpignore="true"
                      data-1p-ignore="true"
                      className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm
                                 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500
                                 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((p) => !p)}
                      className="absolute right-3 text-slate-400 hover:text-slate-600"
                    >
                      {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {pwdTouched && passwordValidationError && (
                    <p className="text-xs text-red-500">{passwordValidationError}</p>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Confirm Password</label>
                  <div className="relative flex items-center">
                    <Lock size={16} className="absolute left-3.5 text-slate-400 pointer-events-none" />
                    <input
                      type={showConfirmPwd ? "text" : confirmPwdType}
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => { setConfirmPassword(e.target.value); }}
                      onBlur={() => setConfirmTouched(true)}
                      autoComplete="new-password"
                      data-lpignore="true"
                      data-1p-ignore="true"
                      className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm
                                 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500
                                 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPwd((p) => !p)}
                      className="absolute right-3 text-slate-400 hover:text-slate-600"
                    >
                      {showConfirmPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {confirmTouched && confirmPwdError && (
                    <p className="text-xs text-red-500">{confirmPwdError}</p>
                  )}
                </div>

                {pwdError && (
                  <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                    {pwdError}
                  </p>
                )}

                <button
                  onClick={handleResetPassword}
                  disabled={!canSubmit}
                  className="mt-auto w-full flex items-center justify-center gap-2 py-3.5 rounded-xl
                             bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-sm font-semibold
                             shadow-sm shadow-blue-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  Update Password
                  <ArrowRight size={16} />
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
}

function ForgotPasswordFallback() {
  return <div className="min-h-screen bg-[#faf5f5]" />;
}

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={<ForgotPasswordFallback />}>
      <ForgotPasswordContent />
    </Suspense>
  );
}