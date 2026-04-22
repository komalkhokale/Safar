// "use client";
// import { useState } from "react"; 
// import Button from "@/components/ui/Button";

// function Page() {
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
// export default Page;



"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

function Page() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("login");

  // Login fields
  const [loginInput, setLoginInput] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginOtp, setLoginOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  // Signup fields
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupPhone, setSignupPhone] = useState("");

  // ─── ERRORS ────────────────────────────────────────────────
  const [loginErrors, setLoginErrors] = useState<{ input?: string; password?: string; otp?: string }>({});
  const [signupErrors, setSignupErrors] = useState<{ email?: string; password?: string; phone?: string }>({});

  const isPhone = /^[0-9]{10}$/.test(loginInput.replace(/\s/g, ""));

  // ─── SEND OTP ──────────────────────────────────────────────
  const handleSendOtp = () => {
    const errors: typeof loginErrors = {};
    if (!loginInput) errors.input = "Phone number is required";
    else if (!isPhone) errors.input = "Enter a valid 10-digit phone number";
    if (Object.keys(errors).length > 0) { setLoginErrors(errors); return; }
    setLoginErrors({});
    setOtpSent(true);
  };

  // ─── LOGIN SUBMIT ──────────────────────────────────────────
  const handleLogin = () => {
    const errors: typeof loginErrors = {};

    if (isPhone && otpSent) {
      if (!loginOtp || loginOtp.length < 6) errors.otp = "Please enter the 6-digit OTP";
      if (Object.keys(errors).length > 0) { setLoginErrors(errors); return; }

      const user = { name: "User", email: `+91${loginInput}` };
      localStorage.setItem("navbar_user", JSON.stringify(user));
      window.dispatchEvent(new Event("storage"));
      router.push("/");

    } else if (!isPhone) {
      if (!loginInput) errors.input = "Email or phone number is required";
      else if (!loginInput.includes("@")) errors.input = "Enter a valid email address";
      if (!loginPassword) errors.password = "Password is required";
      if (Object.keys(errors).length > 0) { setLoginErrors(errors); return; }

      const name = loginInput.split("@")[0];
      const user = {
        name: name.charAt(0).toUpperCase() + name.slice(1),
        email: loginInput,
      };
      localStorage.setItem("navbar_user", JSON.stringify(user));
      window.dispatchEvent(new Event("storage"));
      router.push("/");
    }
  };

  // ─── SIGNUP SUBMIT ─────────────────────────────────────────
  const handleSignup = () => {
    const errors: typeof signupErrors = {};
    if (!signupEmail) errors.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupEmail))
      errors.email = "Enter a valid email address";
    if (!signupPassword) errors.password = "Password is required";
    else if (signupPassword.length < 6)
      errors.password = "Password must be at least 6 characters";
    if (!signupPhone) errors.phone = "Mobile number is required";
    else if (!/^[0-9]{10}$/.test(signupPhone))
      errors.phone = "Enter a valid 10-digit mobile number";

    if (Object.keys(errors).length > 0) { setSignupErrors(errors); return; }
    setSignupErrors({});

    const name = signupEmail.split("@")[0];
    const user = {
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email: signupEmail,
    };
    localStorage.setItem("navbar_user", JSON.stringify(user));
    window.dispatchEvent(new Event("storage"));
    router.push("/");
  };

  const slides = [
    {
      icon: (
        <svg viewBox="0 0 80 80" width="90" height="90" fill="none">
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
        <svg viewBox="0 0 80 80" width="90" height="90" fill="none">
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
        <svg viewBox="0 0 80 80" width="90" height="90" fill="none">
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
  const [slide, setSlide] = useState(0);

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* LEFT PANEL */}
        <div className="auth-left">
          <div className="auth-left-inner">
            <div className="auth-illustration-box">{slides[slide].icon}</div>
            <h3 className="auth-slide-title">{slides[slide].title}</h3>
            <p className="auth-slide-desc">{slides[slide].desc}</p>
            <div className="auth-dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={`slide-dot ${i === slide ? "active" : ""}`}
                  onClick={() => setSlide(i)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="auth-right">
          <div className="auth-logo-row">
            <span className="logo-text"></span>
          </div>

          {/* Tabs */}
          <div className="auth-tabs">
            <button
              className={`tab-btn ${activeTab === "login" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("login");
                setOtpSent(false);
                setLoginInput("");
                setLoginErrors({});
              }}
            >
              Login
            </button>
            <button
              className={`tab-btn ${activeTab === "signup" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("signup");
                setSignupErrors({});
              }}
            >
              Sign Up
            </button>
          </div>

          <div className="auth-form-area">

            {/* ── LOGIN FORM ── */}
            {activeTab === "login" ? (
              <div className="auth-form">

                <div>
                  <label className="label">Email or Phone Number</label>
                  <input
                    className={`input-field ${loginErrors.input ? "input-error" : ""}`}
                    type="text"
                    placeholder="Enter email or 10-digit phone"
                    value={loginInput}
                    onChange={(e) => {
                      setLoginInput(e.target.value);
                      setOtpSent(false);
                      setLoginErrors((p) => ({ ...p, input: undefined }));
                    }}
                  />
                  {loginErrors.input && <p className="field-error">⚠ {loginErrors.input}</p>}
                </div>

                {loginInput.length > 0 && !isPhone && (
                  <div>
                    <label className="label">Password</label>
                    <input
                      className={`input-field ${loginErrors.password ? "input-error" : ""}`}
                      type="password"
                      placeholder="Enter password"
                      value={loginPassword}
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        setLoginErrors((p) => ({ ...p, password: undefined }));
                      }}
                    />
                    {loginErrors.password && <p className="field-error">⚠ {loginErrors.password}</p>}
                    <div className="forgot-row">
                      <button className="otp-link">Forgot password?</button>
                    </div>
                  </div>
                )}

                {otpSent && (
                  <div>
                    <label className="label">Enter OTP</label>
                    <input
                      className={`input-field ${loginErrors.otp ? "input-error" : ""}`}
                      type="text"
                      maxLength={6}
                      placeholder="Enter 6-digit OTP"
                      value={loginOtp}
                      onChange={(e) => {
                        setLoginOtp(e.target.value);
                        setLoginErrors((p) => ({ ...p, otp: undefined }));
                      }}
                    />
                    {loginErrors.otp && <p className="field-error">⚠ {loginErrors.otp}</p>}
                    <p className="otp-sent-msg">✓ OTP sent to +91 {loginInput}</p>
                    <div className="forgot-row">
                      <button className="otp-link" onClick={handleSendOtp}>Resend OTP</button>
                    </div>
                  </div>
                )}

                <button
                  className="auth-btn primary"
                  onClick={isPhone && !otpSent ? handleSendOtp : handleLogin}
                >
                  {isPhone ? (otpSent ? "Verify & Login" : "Send OTP") : "Login"}
                </button>
              </div>

            ) : (
              /* ── SIGNUP FORM ── */
              <div className="auth-form">

                <div>
                  <label className="label">Email Address</label>
                  <input
                    className={`input-field ${signupErrors.email ? "input-error" : ""}`}
                    type="email"
                    placeholder="you@example.com"
                    value={signupEmail}
                    onChange={(e) => {
                      setSignupEmail(e.target.value);
                      setSignupErrors((p) => ({ ...p, email: undefined }));
                    }}
                  />
                  {signupErrors.email && <p className="field-error">⚠ {signupErrors.email}</p>}
                </div>

                <div>
                  <label className="label">Password</label>
                  <input
                    className={`input-field ${signupErrors.password ? "input-error" : ""}`}
                    type="password"
                    placeholder="Create a strong password"
                    value={signupPassword}
                    onChange={(e) => {
                      setSignupPassword(e.target.value);
                      setSignupErrors((p) => ({ ...p, password: undefined }));
                    }}
                  />
                  {signupErrors.password && <p className="field-error">⚠ {signupErrors.password}</p>}
                </div>

                <div>
                  <label className="label">Mobile Number</label>
                  <div className="phone-row">
                    <div className="phone-prefix">🇮🇳 +91</div>
                    <input
                      className={`input-field ${signupErrors.phone ? "input-error" : ""}`}
                      type="tel"
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      value={signupPhone}
                      onChange={(e) => {
                        setSignupPhone(e.target.value);
                        setSignupErrors((p) => ({ ...p, phone: undefined }));
                      }}
                    />
                  </div>
                  {signupErrors.phone && <p className="field-error">⚠ {signupErrors.phone}</p>}
                </div>

                <button className="auth-btn primary" onClick={handleSignup}>
                  Create Account
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── VALIDATION STYLES ── */}
      <style>{`
        .input-error {
          border: 1.5px solid #e53935 !important;
          background: #fff5f5 !important;
          outline: none;
        }
        .input-error:focus {
          border-color: #e53935 !important;
          box-shadow: 0 0 0 3px rgba(229, 57, 53, 0.15) !important;
        }
        .field-error {
          color: #e53935;
          font-size: 12px;
          margin-top: 5px;
          margin-left: 2px;
          display: flex;
          align-items: center;
          gap: 4px;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}

export default Page;