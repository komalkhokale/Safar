// "use client";
// import { useState } from "react"; import React from 'react'
// import Button from "@/components/ui/Button";

// export default function Page() {
//   const [activeTab, setActiveTab] = useState("login");
//   const [loginInput, setLoginInput] = useState("");
//   const [loginPassword, setLoginPassword] = useState("");
//   const [loginOtp, setLoginOtp] = useState("");
//   const [otpSent, setOtpSent] = useState(false);
//   const [signupEmail, setSignupEmail] = useState("");
//   const [signupPassword, setSignupPassword] = useState("");
//   const [signupPhone, setSignupPhone] = useState("");

//   const isPhone = /^[0-9]{10}$/.test(loginInput.replace(/\s/g, ""));

//   const handleSendOtp = () => {
//     if (isPhone) setOtpSent(true);
//   };
//   const slides = [
//     {
//       icon: (
//         <svg viewBox="0 0 80 80" width="90" height="90" fill="none">
//           <rect x="10" y="20" width="60" height="45" rx="6" fill="#e8f5e9" stroke="#43a047" strokeWidth="2" />
//           <rect x="20" y="30" width="40" height="6" rx="3" fill="#43a047" opacity="0.5" />
//           <rect x="20" y="42" width="28" height="6" rx="3" fill="#43a047" opacity="0.3" />
//           <circle cx="60" cy="58" r="14" fill="#43a047" />
//           <path d="M54 58l4 4 8-8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
//         </svg>
//       ),
//       title: "Faster Bookings",
//       desc: "Save your travellers' details for faster bookings on any device",
//     },
//     {
//       icon: (
//         <svg viewBox="0 0 80 80" width="90" height="90" fill="none">
//           <circle cx="40" cy="36" r="20" fill="#e8f5e9" stroke="#43a047" strokeWidth="2" />
//           <path d="M30 36a10 10 0 0 1 20 0" stroke="#43a047" strokeWidth="2.5" strokeLinecap="round" />
//           <circle cx="40" cy="36" r="4" fill="#43a047" />
//           <path d="M40 56v8M30 60l10-4 10 4" stroke="#43a047" strokeWidth="2" strokeLinecap="round" />
//         </svg>
//       ),
//       title: "Best Prices",
//       desc: "Get exclusive deals and best prices for flights, hotels & more",
//     },
//     {
//       icon: (
//         <svg viewBox="0 0 80 80" width="90" height="90" fill="none">
//           <rect x="15" y="25" width="50" height="35" rx="6" fill="#e8f5e9" stroke="#43a047" strokeWidth="2" />
//           <path d="M28 42l8 8 16-16" stroke="#43a047" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
//           <rect x="25" y="15" width="30" height="18" rx="4" fill="#fff" stroke="#43a047" strokeWidth="2" />
//           <circle cx="40" cy="24" r="4" fill="#43a047" />
//         </svg>
//       ),
//       title: "Secure Payments",
//       desc: "Your transactions are safe with our bank-grade security",
//     },
//   ];
//   const [slide, setSlide] = useState(0);

//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         {/* LEFT PANEL */}
//         <div className="auth-left">
//           <div className="auth-left-inner">
//             <div className="auth-illustration-box">
//               {slides[slide].icon}
//             </div>
//             <h3 className="auth-slide-title">{slides[slide].title}</h3>
//             <p className="auth-slide-desc">{slides[slide].desc}</p>
//             <div className="auth-dots">
//               {slides.map((_, i) => (
//                 <button
//                   key={i}
//                   className={`slide-dot ${i === slide ? "active" : ""}`}
//                   onClick={() => setSlide(i)}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//         {/* RIGHT PANEL */}
//         <div className="auth-right">
//           {/* Logo */}
//           <div className="auth-logo-row">
//             <span className="logo-text">
//             </span>
//           </div>
//           {/* Tabs */}
//           <div className="auth-tabs">
//             <button
//               className={`tab-btn ${activeTab === "login" ? "active" : ""}`}
//               onClick={() => { setActiveTab("login"); setOtpSent(false); setLoginInput(""); }}
//             >
//               Login
//             </button>
//             <button
//               className={`tab-btn ${activeTab === "signup" ? "active" : ""}`}
//               onClick={() => setActiveTab("signup")}
//             >
//               Sign Up
//             </button>
//           </div>
//           {/* Form Area */}  
//           <div className="auth-form-area">
//             {activeTab === "login" ? (
//               <div className="auth-form">

//                 <div>
//                   <label className="label">Email or Phone Number</label>
//                   <input
//                     className="input-field"
//                     type="text"
//                     placeholder="Enter email or 10-digit phone"
//                     value={loginInput}
//                     onChange={(e) => { setLoginInput(e.target.value); setOtpSent(false); }}
//                   />
//                 </div>
//                 {loginInput.length > 0 && !isPhone && (
//                   <div>
//                     <label className="label">Password</label>
//                     <input
//                       className="input-field"
//                       type="password"
//                       placeholder="Enter password"
//                       value={loginPassword}
//                       onChange={(e) => setLoginPassword(e.target.value)}
//                     />
//                     <div className="forgot-row">
//                       <button className="otp-link">Forgot password?</button>
//                     </div>
//                   </div>
//                 )}
//                 {/* OTP box - only show after Send OTP is clicked */}
//                 {otpSent && (
//                   <div>
//                     <label className="label">Enter OTP</label>
//                     <input
//                       className="input-field"
//                       type="text"
//                       maxLength={6}
//                       placeholder="Enter 6-digit OTP"
//                       value={loginOtp}
//                       onChange={(e) => setLoginOtp(e.target.value)}
//                     />
//                     <p className="otp-sent-msg">✓ OTP sent to +91 {loginInput}</p>
//                     <div className="forgot-row">
//                       <button className="otp-link" onClick={handleSendOtp}>Resend OTP</button>
//                     </div>
//                   </div>
//                 )}


//                 <button
//                   className="auth-btn primary"
//                   onClick={isPhone && !otpSent ? handleSendOtp : undefined}
//                 >
//                   {isPhone
//                     ? otpSent
//                       ? "Verify & Login"
//                       : "Send OTP"
//                     : "Login"}
//                 </button>

//               </div>
//             ) : (
//               <div className="auth-form">
//                 <div>
//                   <label className="label">Email Address</label>
//                   <input
//                     className="input-field"
//                     type="email"
//                     placeholder="you@example.com"
//                     value={signupEmail}
//                     onChange={(e) => setSignupEmail(e.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label className="label">Password</label>
//                   <input
//                     className="input-field"
//                     type="password"
//                     placeholder="Create a strong password"
//                     value={signupPassword}
//                     onChange={(e) => setSignupPassword(e.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label className="label">Mobile Number</label>
//                   <div className="phone-row">
//                     <div className="phone-prefix">🇮🇳 +91</div>
//                     <input
//                       className="input-field"
//                       type="tel"
//                       placeholder="10-digit mobile number"
//                       maxLength={10}
//                       value={signupPhone}
//                       onChange={(e) => setSignupPhone(e.target.value)}
//                     />
//                   </div>
//                 </div>
//                 <Button size="md" >Create Account</Button>

//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }



"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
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

// ── Slide data (kept as SVG, no change needed) ──────────────────────────
const slides = [
  {
    icon: (
      <svg viewBox="0 0 80 80" width="88" height="88" fill="none">
        <rect x="10" y="20" width="60" height="45" rx="6" fill="#e8f5e9" stroke="#43a047" strokeWidth="2" />
        <rect x="20" y="30" width="40" height="6" rx="3" fill="#43a047" opacity="0.5" />
        <rect x="20" y="42" width="28" height="6" rx="3" fill="#43a047" opacity="0.3" />
        <circle cx="60" cy="58" r="14" fill="#43a047" />
        <path d="M54 58l4 4 8-8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Faster Bookings",
    desc: "Save your travellers' details for faster bookings on any device",
  },
  {
    icon: (
      <svg viewBox="0 0 80 80" width="88" height="88" fill="none">
        <circle cx="40" cy="36" r="20" fill="#e8f5e9" stroke="#43a047" strokeWidth="2" />
        <path d="M30 36a10 10 0 0 1 20 0" stroke="#43a047" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="40" cy="36" r="4" fill="#43a047" />
        <path d="M40 56v8M30 60l10-4 10 4" stroke="#43a047" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Best Prices",
    desc: "Get exclusive deals and best prices for flights, hotels & more",
  },
  {
    icon: (
      <svg viewBox="0 0 80 80" width="88" height="88" fill="none">
        <rect x="15" y="25" width="50" height="35" rx="6" fill="#e8f5e9" stroke="#43a047" strokeWidth="2" />
        <path d="M28 42l8 8 16-16" stroke="#43a047" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="25" y="15" width="30" height="18" rx="4" fill="#fff" stroke="#43a047" strokeWidth="2" />
        <circle cx="40" cy="24" r="4" fill="#43a047" />
      </svg>
    ),
    title: "Secure Payments",
    desc: "Your transactions are safe with our bank-grade security",
  },
];

// ── Helper: save user to localStorage & dispatch event so Navbar updates ─
function saveUserToStorage(name: string, email: string) {
  const user = { name, email };
  localStorage.setItem("navbar_user", JSON.stringify(user));
  // Dispatch storage event so Navbar's useAuth() hook picks it up immediately
  window.dispatchEvent(new Event("storage"));
}

// ── Input wrapper component ───────────────────────────────────────────────
function InputField({
  label,
  type,
  placeholder,
  value,
  onChange,
  icon: Icon,
  rightSlot,
}: {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  icon: React.FC<{ size?: number; className?: string }>;
  rightSlot?: React.ReactNode;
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
          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400
                     focus:outline-none focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-100 transition-all"
        />
        {rightSlot && (
          <div className="absolute right-3">{rightSlot}</div>
        )}
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────
export default function AuthPage() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [slide, setSlide] = useState(0);

  // ── Login state ──
  const [loginInput, setLoginInput] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginOtp, setLoginOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  // ── Signup state ──
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupPhone, setSignupPhone] = useState("");
  const [showSignupPwd, setShowSignupPwd] = useState(false);
  const [signupError, setSignupError] = useState("");

  const isPhone = /^[0-9]{10}$/.test(loginInput.replace(/\s/g, ""));

  // ── LOGIN handler ─────────────────────────────────────────────────────
  const handleLogin = () => {
    setLoginError("");

    if (!loginInput.trim()) {
      setLoginError("Please enter your email or phone number.");
      return;
    }

    if (isPhone) {
      if (!otpSent) {
        setOtpSent(true);
        return;
      }
      // OTP verification (demo: any 6-digit code works)
      if (loginOtp.length !== 6) {
        setLoginError("Please enter a valid 6-digit OTP.");
        return;
      }
      // ✅ Save to localStorage
      saveUserToStorage("User", `+91${loginInput}`);
      router.push("/");
      return;
    }

    // Email + password login (demo: any non-empty password works)
    if (!loginPassword.trim()) {
      setLoginError("Please enter your password.");
      return;
    }

    // ✅ Save to localStorage — use part before @ as display name
    const displayName = loginInput.includes("@")
      ? loginInput.split("@")[0]
      : loginInput;
    saveUserToStorage(displayName, loginInput);
    router.push("/");
  };

  // ── SIGNUP handler ────────────────────────────────────────────────────
  const handleSignup = () => {
    setSignupError("");

    if (!signupName.trim()) { setSignupError("Please enter your full name."); return; }
    if (!signupEmail.trim() || !signupEmail.includes("@")) { setSignupError("Please enter a valid email."); return; }
    if (signupPassword.length < 6) { setSignupError("Password must be at least 6 characters."); return; }
    if (!/^[0-9]{10}$/.test(signupPhone)) { setSignupError("Please enter a valid 10-digit mobile number."); return; }

    // ✅ Save to localStorage
    saveUserToStorage(signupName.trim(), signupEmail.trim());
    router.push("/");
  };

  // ─────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#faf5f5] flex items-center justify-center p-4">
      <div className="w-full max-w-[900px] bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[540px]">

        {/* ── LEFT panel ── */}
        <div className="hidden md:flex flex-col items-center justify-center w-[42%] bg-[#f0faf0] px-10 py-12 gap-6">
          <div className="w-28 h-28 bg-white rounded-3xl shadow-sm flex items-center justify-center">
            {slides[slide].icon}
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-green-700 mb-2">{slides[slide].title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed max-w-[220px]">{slides[slide].desc}</p>
          </div>
          {/* Dots */}
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className={`rounded-full transition-all ${i === slide
                    ? "w-6 h-2.5 bg-green-600"
                    : "w-2.5 h-2.5 bg-green-200 hover:bg-green-300"
                  }`}
              />
            ))}
          </div>
        </div>

        {/* ── RIGHT panel ── */}
        <div className="flex-1 flex flex-col px-8 py-10 md:px-10">

          {/* Tabs */}
          <div className="flex border-b border-slate-200 mb-7">
            {(["login", "signup"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setOtpSent(false);
                  setLoginInput("");
                  setLoginError("");
                  setSignupError("");
                }}
                className={`pb-3 px-1 mr-6 text-sm font-semibold capitalize transition-colors border-b-2 -mb-px ${activeTab === tab
                    ? "border-green-600 text-green-700"
                    : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
              >
                {tab === "login" ? "Login" : "Sign Up"}
              </button>
            ))}
          </div>

          {/* ── LOGIN form ── */}
          {activeTab === "login" && (
            <div className="flex flex-col gap-4 flex-1">
              <InputField
                label="Email or Phone Number"
                type="text"
                placeholder="Enter email or 10-digit phone"
                value={loginInput}
                onChange={(v) => { setLoginInput(v); setOtpSent(false); setLoginError(""); }}
                icon={isPhone ? Phone : Mail}
              />

              {/* Password (email only) */}
              {loginInput.length > 0 && !isPhone && (
                <InputField
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={loginPassword}
                  onChange={(v) => { setLoginPassword(v); setLoginError(""); }}
                  icon={Lock}
                  rightSlot={
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  }
                />
              )}

              {/* Forgot password link */}
              {loginInput.length > 0 && !isPhone && (
                <div className="text-right -mt-1">
                  <button className="text-xs text-green-600 hover:underline font-medium">
                    Forgot password?
                  </button>
                </div>
              )}

              {/* OTP field */}
              {otpSent && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Enter OTP</label>
                  <div className="relative flex items-center">
                    <Smartphone size={16} className="absolute left-3.5 text-slate-400" />
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="6-digit OTP"
                      value={loginOtp}
                      onChange={(e) => setLoginOtp(e.target.value.replace(/\D/g, ""))}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm
                                 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all tracking-widest font-mono"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <p className="text-xs text-green-600 flex items-center gap-1">
                      <CheckCircle size={12} /> OTP sent to +91 {loginInput}
                    </p>
                    <button
                      onClick={() => setOtpSent(true)}
                      className="text-xs text-slate-500 hover:text-green-600 flex items-center gap-1"
                    >
                      <RefreshCw size={11} /> Resend
                    </button>
                  </div>
                </div>
              )}

              {/* Error */}
              {loginError && (
                <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {loginError}
                </p>
              )}

              {/* Submit */}
              <button
                onClick={handleLogin}
                className="mt-auto w-full flex items-center justify-center gap-2 py-3.5 rounded-xl
                           bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white text-sm font-semibold
                           shadow-sm shadow-green-200 transition-all"
              >
                {isPhone ? (otpSent ? "Verify & Login" : "Send OTP") : "Login"}
                <ArrowRight size={16} />
              </button>

              <p className="text-xs text-center text-slate-400 mt-1">
                Don't have an account?{" "}
                <button
                  onClick={() => setActiveTab("signup")}
                  className="text-green-600 font-medium hover:underline"
                >
                  Sign Up
                </button>
              </p>
            </div>
          )}

          {/* ── SIGNUP form ── */}
          {activeTab === "signup" && (
            <div className="flex flex-col gap-4 flex-1">
              <InputField
                label="Full Name"
                type="text"
                placeholder="Your full name"
                value={signupName}
                onChange={(v) => { setSignupName(v); setSignupError(""); }}
                icon={User}
              />
              <InputField
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={signupEmail}
                onChange={(v) => { setSignupEmail(v); setSignupError(""); }}
                icon={Mail}
              />
              <InputField
                label="Password"
                type={showSignupPwd ? "text" : "password"}
                placeholder="Min. 6 characters"
                value={signupPassword}
                onChange={(v) => { setSignupPassword(v); setSignupError(""); }}
                icon={Lock}
                rightSlot={
                  <button
                    type="button"
                    onClick={() => setShowSignupPwd(!showSignupPwd)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    {showSignupPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                }
              />

              {/* Phone with +91 prefix */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-700">Mobile Number</label>
                <div className="flex gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600 font-medium flex-shrink-0">
                    🇮🇳 <span>+91</span>
                  </div>
                  <div className="relative flex-1 flex items-center">
                    <Phone size={16} className="absolute left-3.5 text-slate-400 pointer-events-none" />
                    <input
                      type="tel"
                      placeholder="10-digit number"
                      maxLength={10}
                      value={signupPhone}
                      onChange={(e) => { setSignupPhone(e.target.value.replace(/\D/g, "")); setSignupError(""); }}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm
                                 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Error */}
              {signupError && (
                <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {signupError}
                </p>
              )}

              {/* Submit */}
              <button
                onClick={handleSignup}
                className="mt-auto w-full flex items-center justify-center gap-2 py-3.5 rounded-xl
                           bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white text-sm font-semibold
                           shadow-sm shadow-green-200 transition-all"
              >
                Create Account
                <ArrowRight size={16} />
              </button>

              <p className="text-xs text-center text-slate-400 mt-1">
                Already have an account?{" "}
                <button
                  onClick={() => setActiveTab("login")}
                  className="text-green-600 font-medium hover:underline"
                >
                  Login
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}