"use client";

import type { FC, ReactNode } from "react";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { loginUser, registerUser, sendOtp, verifyOtp } from "@/src/api";
import { useAuth } from "@/lib/AuthContext";
import {
  Mail,
  Lock,
  Phone,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle,
  RefreshCw,
  User,
  Smartphone,
} from "lucide-react";

type AuthApiResponse = {
  token?: string;
  accessToken?: string;
  user?: {
    id?: string;
    name?: string;
    email?: string;
    phone?: string;
    role?: string;
  };
};

type SendOtpResponse = {
  message: string;
  otp: string;
  phone: string;
};

type SignupField =
  | "name"
  | "email"
  | "phone"
  | "password"
  | "confirmPassword";

type TouchedState = Record<SignupField, boolean>;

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

const EMPTY_TOUCHED: TouchedState = {
  name: false,
  email: false,
  phone: false,
  password: false,
  confirmPassword: false,
};

function getAuthErrorMessage(error: unknown, fallback: string) {
  if (error instanceof TypeError) {
    return "Unable to connect to server. Please try again.";
  }

  if (!(error instanceof Error)) {
    return fallback;
  }

  const message = error.message.trim();

  if (!message) {
    return fallback;
  }

  if (
    message === "Failed to fetch" ||
    /network/i.test(message) ||
    /fetch/i.test(message)
  ) {
    return "Unable to connect to server. Please try again.";
  }

  if (
    /already exists/i.test(message) ||
    /phone number already exists/i.test(message) ||
    /email already exists/i.test(message)
  ) {
    return "An account with this phone/email already exists";
  }

  return message;
}

function validateName(name: string) {
  const value = name.trim();
  if (value.length < 3 || !/^[A-Za-z ]+$/.test(value)) {
    return "Name must be at least 3 characters";
  }
  return "";
}

function validateEmail(email: string) {
  const value = email.trim();
  if (!value || /\s/.test(value) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Please enter a valid email address";
  }
  return "";
}

function validatePhone(phone: string) {
  if (!/^[0-9]{10}$/.test(phone)) {
    return "Enter valid 10-digit mobile number";
  }
  return "";
}

function validatePassword(password: string) {
  const isStrong =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[!@#$%^&*]/.test(password);

  if (!isStrong) {
    return "Password must be 8+ chars with uppercase, lowercase, number & special character";
  }

  return "";
}

function validateConfirmPassword(password: string, confirmPassword: string) {
  if (password !== confirmPassword) {
    return "Passwords do not match";
  }
  return "";
}

function isValidInput(value: string) {
  const trimmed = value.trim();
  const isPhone = /^[0-9]{10}$/.test(trimmed);
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  return isPhone || isEmail;
}

function InputField({
  label,
  type,
  placeholder,
  value,
  onChange,
  onBlur,
  icon: Icon,
  rightSlot,
  autoComplete,
  inputMode,
  maxLength,
}: {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  icon: FC<{ size?: number; className?: string }>;
  rightSlot?: ReactNode;
  autoComplete?: string;
  inputMode?: "text" | "email" | "numeric" | "decimal" | "search" | "tel" | "url" | "none";
  maxLength?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <div className="relative flex items-center">
        <Icon size={16} className="absolute left-3.5 text-slate-400 pointer-events-none" />
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400
                     focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all"
        />
        {rightSlot && <div className="absolute right-3">{rightSlot}</div>}
      </div>
    </div>
  );
}

function PasswordField({
  label,
  type,
  placeholder,
  value,
  onChange,
  onBlur,
  showToggle,
  onToggle,
}: {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  showToggle?: boolean;
  onToggle?: () => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <div className="relative flex items-center">
        <input
          type="password"
          style={{ display: "none" }}
          aria-hidden="true"
          tabIndex={-1}
          readOnly
        />
        <Lock size={16} className="absolute left-3.5 text-slate-400 pointer-events-none" />
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          data-form-type="other"
          data-lpignore="true"
          data-1p-ignore="true"
          readOnly={false}
          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400
                     focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all"
        />
        {showToggle && (
          <div className="absolute right-3">
            <button
              type="button"
              onClick={onToggle}
              className="text-slate-400 hover:text-slate-600"
            >
              {type === "text" ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function AuthPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  const [slide, setSlide] = useState(0);
  const [loginInput, setLoginInput] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginOtp, setLoginOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loginDevOtp, setLoginDevOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirmPassword, setSignupConfirmPassword] = useState("");
  const [signupPhone, setSignupPhone] = useState("");
  const [showSignupPwd, setShowSignupPwd] = useState(false);
  const [signupError, setSignupError] = useState("");
  const [signupSuccess, setSignupSuccess] = useState("");
  const [signupLoading, setSignupLoading] = useState(false);
  const [signupTouched, setSignupTouched] = useState<TouchedState>(EMPTY_TOUCHED);
  const [loginPwdType, setLoginPwdType] = useState("text");
  const [signupPwdType, setSignupPwdType] = useState("text");
  const [confirmPwdType, setConfirmPwdType] = useState("text");

  const trimmedLoginInput = loginInput.trim();
  const activeTab: "login" | "signup" =
    searchParams.get("tab") === "signup" ? "signup" : "login";
  const isPhone = /^[0-9]{10}$/.test(trimmedLoginInput);
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedLoginInput);

  const nameError = validateName(signupName);
  const emailError = validateEmail(signupEmail);
  const phoneError = validatePhone(signupPhone);
  const passwordError = validatePassword(signupPassword);
  const confirmPasswordError = validateConfirmPassword(
    signupPassword,
    signupConfirmPassword
  );

  const signupFormValid =
    !nameError &&
    !emailError &&
    !phoneError &&
    !passwordError &&
    !confirmPasswordError;

  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoginPassword("");
      setSignupPassword("");
      setSignupConfirmPassword("");
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoginPwdType("password");
      setSignupPwdType("password");
      setConfirmPwdType("password");
    }, 100);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (otpSent) {
      const timer = window.setTimeout(() => {
        setLoginOtp("");
      }, 0);

      return () => window.clearTimeout(timer);
    }
  }, [otpSent]);

  const markTouched = (field: SignupField) => {
    setSignupTouched((prev) => ({ ...prev, [field]: true }));
  };

  const resetSignupState = () => {
    setSignupName("");
    setSignupEmail("");
    setSignupPassword("");
    setSignupConfirmPassword("");
    setSignupPhone("");
    setSignupError("");
    setSignupSuccess("");
    setSignupTouched(EMPTY_TOUCHED);
    setSignupPwdType("text");
    setConfirmPwdType("text");
    window.setTimeout(() => {
      setSignupPwdType("password");
      setConfirmPwdType("password");
    }, 100);
  };

  const resetLoginState = () => {
    setLoginInput("");
    setLoginPassword("");
    setLoginOtp("");
    setOtpSent(false);
    setLoginDevOtp("");
    setLoginError("");
    setShowPassword(false);
    setLoginPwdType("text");
    window.setTimeout(() => {
      setLoginPwdType("password");
    }, 100);
  };

  const handleSendOtp = async () => {
    if (!trimmedLoginInput) {
      setLoginError("Please enter your email or phone number");
      return;
    }

    if (!isPhone) {
      setLoginError("Please enter a valid email or 10-digit phone number");
      return;
    }

    setLoginLoading(true);
    setLoginError("");
    setLoginDevOtp("");

    try {
      const data = await sendOtp<SendOtpResponse>({
        phone: trimmedLoginInput,
      });

      setOtpSent(true);
      setLoginDevOtp(data.otp);
    } catch (error) {
      setLoginError(getAuthErrorMessage(error, "Unable to send OTP."));
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogin = async () => {
    setLoginError("");

    if (!trimmedLoginInput) {
      setLoginError("Please enter your email or phone number");
      return;
    }

    if (!isValidInput(trimmedLoginInput)) {
      setLoginError("Please enter a valid email or 10-digit phone number");
      return;
    }

    if (isPhone) {
      if (!otpSent) {
        await handleSendOtp();
        return;
      }

      if (loginOtp.length !== 6) {
        setLoginError("Please enter a valid 6-digit OTP.");
        return;
      }

      setLoginLoading(true);

      try {
        const data = await verifyOtp<AuthApiResponse>({
          phone: trimmedLoginInput,
          otp: loginOtp,
        });

        const token = data.token ?? data.accessToken;
        if (!token || !data.user) {
          throw new Error("Unable to verify OTP.");
        }

        login(token, {
          id: data.user.id ?? "",
          name: data.user.name ?? null,
          email: data.user.email ?? null,
          phone: data.user.phone ?? null,
          role: data.user.role ?? null,
        });
        router.push("/");
      } catch (error) {
        setLoginError(getAuthErrorMessage(error, "Unable to verify OTP."));
      } finally {
        setLoginLoading(false);
      }

      return;
    }

    if (!loginPassword.trim()) {
      setLoginError("Please enter your password.");
      return;
    }

    setLoginLoading(true);

    try {
      const data = await loginUser<AuthApiResponse>({
        email: trimmedLoginInput,
        password: loginPassword,
      });

      const token = data.token ?? data.accessToken;
      if (!token || !data.user) {
        throw new Error("Unable to login.");
      }

      login(token, {
        id: data.user.id ?? "",
        name: data.user.name ?? null,
        email: data.user.email ?? null,
        phone: data.user.phone ?? null,
        role: data.user.role ?? null,
      });
      router.push("/");
    } catch (error) {
      setLoginError(getAuthErrorMessage(error, "Unable to login."));
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSignup = async () => {
    setSignupTouched({
      name: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
    });
    setSignupError("");
    setSignupSuccess("");

    if (!signupFormValid) {
      return;
    }

    setSignupLoading(true);

    try {
      await registerUser<AuthApiResponse>({
        name: signupName.trim(),
        email: signupEmail.trim(),
        phone: signupPhone.trim(),
        password: signupPassword,
      });

      setSignupSuccess("Account created successfully! Please login to continue.");
      window.setTimeout(() => {
        resetSignupState();
        resetLoginState();
        router.push("/auth?tab=login");
      }, 1500);
    } catch (error) {
      setSignupError(getAuthErrorMessage(error, "Unable to create account."));
    } finally {
      setSignupLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf5f5] flex items-center justify-center p-4">
      <div className="w-full max-w-[900px] bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[540px]">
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
                className={`rounded-full transition-all ${i === slide ? "w-6 h-2.5 bg-blue-600" : "w-2.5 h-2.5 bg-blue-200 hover:bg-blue-300"
                  }`}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col px-8 py-10 md:px-10">
          <div className="flex border-b border-slate-200 mb-7">
            {(["login", "signup"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  if (tab === "login") {
                    resetLoginState();
                    setSignupError("");
                    setSignupSuccess("");
                    router.push("/auth?tab=login");
                    return;
                  }

                  resetSignupState();
                  setLoginError("");
                  router.push("/auth?tab=signup");
                }}
                className={`pb-3 px-1 mr-6 text-sm font-semibold capitalize transition-colors border-b-2 -mb-px ${activeTab === tab
                    ? "border-blue-600 text-blue-700"
                    : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
              >
                {tab === "login" ? "Login" : "Sign Up"}
              </button>
            ))}
          </div>

          {activeTab === "login" && (
            <div className="flex flex-col gap-4 flex-1">
              <InputField
                label="Email or Phone Number"
                type="text"
                placeholder="Enter email or 10-digit phone"
                value={loginInput}
                onChange={(v) => {
                  setLoginInput(v);
                  setOtpSent(false);
                  setLoginOtp("");
                  setLoginDevOtp("");
                  setLoginError("");
                }}
                icon={isPhone ? Phone : Mail}
                inputMode={isPhone ? "numeric" : "email"}
                autoComplete="off"
              />

              {isEmail && !isPhone && (
                <>
                  <PasswordField
                    label="Password"
                    type={showPassword ? "text" : loginPwdType}
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(value) => {
                      setLoginPassword(value);
                      setLoginError("");
                    }}
                    showToggle
                    onToggle={() => setShowPassword((prev) => !prev)}
                  />

                  <div className="text-right -mt-1">
                    <button
                      type="button"
                      onClick={() => router.push("/forgot-password")}
                      className="text-xs text-blue-600 hover:underline font-medium"
                    >
                      Forgot password?
                    </button>
                  </div>
                </>
              )}

              {otpSent && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Enter OTP</label>
                  <div className="relative flex items-center">
                    <Smartphone size={16} className="absolute left-3.5 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="6-digit OTP"
                      value={loginOtp}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "").slice(0, 6);
                        setLoginOtp(val);
                        setLoginError("");
                      }}
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm
                                 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all tracking-widest font-mono"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <p className="text-xs text-blue-600 flex items-center gap-1">
                      <CheckCircle size={12} /> OTP sent to +91 {loginInput}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        void handleSendOtp();
                      }}
                      disabled={loginLoading}
                      className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1"
                    >
                      <RefreshCw size={11} /> Resend
                    </button>
                  </div>
                  {loginDevOtp && (
                    <p className="text-xs text-slate-500">Dev OTP: {loginDevOtp}</p>
                  )}
                </div>
              )}

              {loginError && (
                <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {loginError}
                </p>
              )}

              <button
                onClick={() => {
                  void handleLogin();
                }}
                disabled={loginLoading}
                className="mt-auto w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-sm font-semibold shadow-sm shadow-blue-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loginLoading
                  ? isPhone
                    ? otpSent
                      ? "Verifying..."
                      : "Sending OTP..."
                    : "Logging in..."
                  : isPhone
                    ? otpSent
                      ? "Verify OTP"
                      : "Login"
                    : "Login"}
                <ArrowRight size={16} />
              </button>
            </div>
          )}

          {activeTab === "signup" && (
            <div className="flex flex-col gap-4 flex-1">
              <div>
                <InputField
                  label="Full Name"
                  type="text"
                  placeholder="Your full name"
                  value={signupName}
                  onChange={(v) => {
                    setSignupName(v);
                    setSignupError("");
                    setSignupSuccess("");
                  }}
                  onBlur={() => markTouched("name")}
                  icon={User}
                  autoComplete="off"
                />
                {signupTouched.name && nameError && (
                  <p className="text-xs text-red-500 mt-1">{nameError}</p>
                )}
              </div>

              <div>
                <InputField
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  value={signupEmail}
                  onChange={(v) => {
                    setSignupEmail(v);
                    setSignupError("");
                    setSignupSuccess("");
                  }}
                  onBlur={() => markTouched("email")}
                  icon={Mail}
                  autoComplete="off"
                />
                {signupTouched.email && emailError && (
                  <p className="text-xs text-red-500 mt-1">{emailError}</p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-700">Mobile Number</label>
                <div className="flex gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600 font-medium flex-shrink-0">
                    +91
                  </div>
                  <div className="relative flex-1 flex items-center">
                    <Phone size={16} className="absolute left-3.5 text-slate-400 pointer-events-none" />
                    <input
                      type="tel"
                      placeholder="10-digit number"
                      maxLength={10}
                      value={signupPhone}
                      onChange={(e) => {
                        setSignupPhone(e.target.value.replace(/\D/g, ""));
                        setSignupError("");
                        setSignupSuccess("");
                      }}
                      onBlur={() => markTouched("phone")}
                      autoComplete="off"
                      inputMode="numeric"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                </div>
                {signupTouched.phone && phoneError && (
                  <p className="text-xs text-red-500">{phoneError}</p>
                )}
              </div>

              <div>
                <PasswordField
                  label="Password"
                  type={showSignupPwd ? "text" : signupPwdType}
                  placeholder="Min. 8 characters"
                  value={signupPassword}
                  onChange={(value) => {
                    setSignupPassword(value);
                    setSignupError("");
                    setSignupSuccess("");
                  }}
                  onBlur={() => markTouched("password")}
                  showToggle
                  onToggle={() => setShowSignupPwd((prev) => !prev)}
                />
                {signupTouched.password && passwordError && (
                  <p className="text-xs text-red-500 mt-1">{passwordError}</p>
                )}
              </div>

              <div>
                <PasswordField
                  label="Confirm Password"
                  type={confirmPwdType}
                  placeholder="Re-enter your password"
                  value={signupConfirmPassword}
                  onChange={(value) => {
                    setSignupConfirmPassword(value);
                    setSignupError("");
                    setSignupSuccess("");
                  }}
                  onBlur={() => markTouched("confirmPassword")}
                />
                {signupTouched.confirmPassword && confirmPasswordError && (
                  <p className="text-xs text-red-500 mt-1">{confirmPasswordError}</p>
                )}
              </div>

              {signupSuccess && (
                <p className="text-xs text-green-600 bg-green-50 border border-green-100 rounded-lg px-3 py-2">
                  {signupSuccess}
                </p>
              )}

              {signupError && (
                <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {signupError}
                </p>
              )}

              <button
                onClick={() => {
                  void handleSignup();
                }}
                disabled={signupLoading || !signupFormValid}
                className="mt-auto w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-sm font-semibold shadow-sm shadow-blue-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {signupLoading ? "Creating Account..." : "Create Account"}
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AuthPageFallback() {
  return <div className="min-h-screen bg-[#faf5f5]" />;
}

export default function AuthPage() {
  return (
    <Suspense fallback={<AuthPageFallback />}>
      <AuthPageContent />
    </Suspense>
  );
}
