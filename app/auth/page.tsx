"use client";
import { useState } from "react"; import React from 'react'
import Button from "@/components/ui/Button";

export default function Page() {
  const [activeTab, setActiveTab] = useState("login");
  const [loginInput, setLoginInput] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginOtp, setLoginOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [signupName, setSignupName] = useState("");
  const [signupPhone, setSignupPhone] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirmPassword, setSignupConfirmPassword] = useState("");

  const isPhone = /^[0-9]{10}$/.test(loginInput.replace(/\s/g, ""));

  const handleSendOtp = () => {
    if (isPhone) setOtpSent(true);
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
            <div className="auth-illustration-box">
              {slides[slide].icon}
            </div>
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
          {/* Logo */}
          <div className="auth-logo-row">
            <span className="logo-text">
            </span>
          </div>
          {/* Tabs */}
          <div className="auth-tabs">
            <button
              className={`tab-btn ${activeTab === "login" ? "active" : ""}`}
              onClick={() => { setActiveTab("login"); setOtpSent(false); setLoginInput(""); }}
            >
              Login
            </button>
            <button
              className={`tab-btn ${activeTab === "signup" ? "active" : ""}`}
              onClick={() => setActiveTab("signup")}
            >
              Sign Up
            </button>
          </div>
          {/* Form Area */}  
          <div className="auth-form-area">
            {activeTab === "login" ? (
              <div className="auth-form">

                <div>
                  <label className="label">Email or Phone Number</label>
                  <input
                    className="input-field"
                    type="text"
                    placeholder="Enter email or 10-digit phone"
                    value={loginInput}
                    onChange={(e) => { setLoginInput(e.target.value); setOtpSent(false); }}
                  />
                </div>
                {loginInput.length > 0 && !isPhone && (
                  <div>
                    <label className="label">Password</label>
                    <input
                      className="input-field"
                      type="password"
                      placeholder="Enter password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                    <div className="forgot-row">
                      <button className="otp-link">Forgot password?</button>
                    </div>
                  </div>
                )}
                {otpSent && (
                  <div>
                    <label className="label">Enter OTP</label>
                    <input
                      className="input-field"
                      type="text"
                      maxLength={6}
                      placeholder="Enter 6-digit OTP"
                      value={loginOtp}
                      onChange={(e) => setLoginOtp(e.target.value)}
                    />
                    <p className="otp-sent-msg">✓ OTP sent to +91 {loginInput}</p>
                    <div className="forgot-row">
                      <button className="otp-link" onClick={handleSendOtp}>Resend OTP</button>
                    </div>
                  </div>
                )}

                <button
                  className="auth-btn primary"
                  onClick={isPhone && !otpSent ? handleSendOtp : undefined}
                >
                  {isPhone
                    ? otpSent
                      ? "Verify & Login"
                      : "Send OTP"
                    : "Login"}
                </button>

              </div>
            ) : (
              <div className="auth-form">

                {/* Full Name */}
                <div>
                  <label className="label">Full Name</label>
                  <input
                    className="input-field"
                    type="text"
                    placeholder="Enter your full name"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="label">Mobile Number</label>
                  <div className="phone-row">
                    <div className="phone-prefix">🇮🇳 +91</div>
                    <input
                      className="input-field"
                      type="tel"
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      value={signupPhone}
                      onChange={(e) => setSignupPhone(e.target.value)}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="label">Email Address</label>
                  <input
                    className="input-field"
                    type="email"
                    placeholder="you@example.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="label">Password</label>
                  <input
                    className="input-field"
                    type="password"
                    placeholder="Create a strong password"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                  />
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="label">Confirm Password</label>
                  <input
                    className={`input-field ${
                      signupConfirmPassword.length > 0
                        ? signupPassword === signupConfirmPassword
                          ? "input-success"
                          : "input-error"
                        : ""
                    }`}
                    type="password"
                    placeholder="Re-enter your password"
                    value={signupConfirmPassword}
                    onChange={(e) => setSignupConfirmPassword(e.target.value)}
                  />
                  {signupConfirmPassword.length > 0 && signupPassword !== signupConfirmPassword && (
                    <p className="error-msg">Passwords do not match</p>
                  )}
                  {signupConfirmPassword.length > 0 && signupPassword === signupConfirmPassword && (
                    <p className="success-msg">Passwords match</p>
                  )}
                </div>

                <Button size="md">Create Account</Button>

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}