"use client";
import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaStar,
  FaUser,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";
import { MdHotel } from "react-icons/md";
import PaymentSuccess from "@/components/checkout/PaymentSucess";

// ─── Mock Data ────────────────────────────────────────────────
const MOCK_HOTEL = {
  id: "hotel-1",
  name: "The Grand Meridian",
  location: "Bandra West, Mumbai",
  rating: 4.8,
  reviewCount: 1247,
  image:
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
  rooms: [
    {
      id: "room-deluxe",
      name: "Deluxe King Room",
      pricePerNight: 8500,
      image:
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80",
      amenities: ["King Bed", "Sea View", "Free WiFi", "Mini Bar"],
    },
  ],
};

const STEPS = ["Your Details", "Payment", "Confirm"];

// ─── Helpers ──────────────────────────────────────────────────
function formatINR(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}
function formatDate(str) {
  if (!str) return "—";
  return new Date(str).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
function generateRef() {
  return "GM" + Math.random().toString(36).substring(2, 8).toUpperCase();
}

// ─── Step Indicator ───────────────────────────────────────────
function StepIndicator({ current }) {
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: 32 }}>
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              flex: i < STEPS.length - 1 ? 1 : "initial",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: done ? "#2563eb" : active ? "#1a1a2e" : "#e5e7eb",
                  color: done || active ? "#fff" : "#9ca3af",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontWeight: 700,
                  border: active ? "2px solid #2563eb" : "2px solid transparent",
                }}
              >
                {done ? "✓" : i + 1}
              </div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: active ? 700 : 500,
                  color: active ? "#1a1a2e" : "#9ca3af",
                  whiteSpace: "nowrap",
                }}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: 2,
                  background: done ? "#2563eb" : "#e5e7eb",
                  margin: "0 8px",
                  marginBottom: 20,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Input Component ──────────────────────────────────────────
function Field({ label, icon, children, required }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: "#374151",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}
      >
        {label}
        {required && (
          <span style={{ color: "#ef4444", marginLeft: 2 }}>*</span>
        )}
      </label>
      <div style={{ position: "relative" }}>
        {icon && (
          <span
            style={{
              position: "absolute",
              left: 12,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 16,
              pointerEvents: "none",
            }}
          >
            {icon}
          </span>
        )}
        {children}
      </div>
    </div>
  );
}

const inputStyle = (hasIcon) => ({
  width: "100%",
  padding: hasIcon ? "11px 14px 11px 38px" : "11px 14px",
  border: "1.5px solid #e5e7eb",
  borderRadius: 10,
  fontSize: 14,
  background: "#fafafa",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
  color: "#111827",
});

// ─── Section Card ─────────────────────────────────────────────
function Card({ title, subtitle, children, accent }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 1px 4px rgba(0,0,0,.06), 0 4px 16px rgba(0,0,0,.04)",
        overflow: "hidden",
        marginBottom: 20,
      }}
    >
      {title && (
        <div
          style={{
            padding: "16px 22px",
            borderBottom: "1px solid #f3f4f6",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          {accent && (
            <div
              style={{
                width: 4,
                height: 22,
                background: "#2563eb",
                borderRadius: 4,
              }}
            />
          )}
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>
              {title}
            </div>
            {subtitle && (
              <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 1 }}>
                {subtitle}
              </div>
            )}
          </div>
        </div>
      )}
      <div style={{ padding: 22 }}>{children}</div>
    </div>
  );
}

// ─── Booking Summary Sidebar ──────────────────────────────────
function BookingSummary({
  hotel,
  room,
  checkIn,
  checkOut,
  nights,
  guests,
  totalPrice,
  cityTax,
  serviceFee,
  roomTotal,
}) {
  const [showPolicy, setShowPolicy] = useState(false);
  return (
    <div style={{ position: "sticky", top: 88 }}>
      <div
        style={{
          background: "#1a1a2e",
          borderRadius: 16,
          overflow: "hidden",
          marginBottom: 16,
          boxShadow: "0 8px 32px rgba(26,26,46,.18)",
        }}
      >
        <div style={{ position: "relative" }}>
          <img
            src={hotel.image}
            alt={hotel.name}
            style={{ width: "100%", height: 140, objectFit: "cover", display: "block" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.6))",
            }}
          />
          <div style={{ position: "absolute", bottom: 12, left: 14, right: 14 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>
              {hotel.name}
            </div>
            <div style={{ fontSize: 11, color: "#60a5fa", marginTop: 2 }}>
              <FaMapMarkerAlt /> {hotel.location}
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              top: 10,
              right: 10,
              background: "#2563eb",
              color: "#fff",
              fontSize: 11,
              fontWeight: 700,
              padding: "3px 8px",
              borderRadius: 20,
            }}
          >
            <FaStar /> {hotel.rating}
          </div>
        </div>

        <div style={{ padding: "14px 16px" }}>
          <div
            style={{
              display: "flex",
              gap: 10,
              marginBottom: 14,
              alignItems: "center",
            }}
          >
            <img
              src={room.image}
              alt={room.name}
              style={{ width: 54, height: 40, borderRadius: 8, objectFit: "cover" }}
            />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>
                {room.name}
              </div>
              <div style={{ fontSize: 11, color: "#9ca3af" }}>
                {room.amenities?.slice(0, 2).join(" · ")}
              </div>
            </div>
          </div>

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}
          >
            {[
              ["Check-in", formatDate(checkIn)],
              ["Check-out", formatDate(checkOut)],
              ["Nights", nights],
              ["Guests", guests],
            ].map(([label, val]) => (
              <div
                key={label}
                style={{
                  background: "rgba(255,255,255,.06)",
                  borderRadius: 8,
                  padding: "8px 10px",
                }}
              >
                <div style={{ fontSize: 10, color: "#9ca3af", marginBottom: 2 }}>
                  {label}
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>
                  {val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Price Breakdown */}
      <div
        style={{
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 1px 4px rgba(0,0,0,.06)",
          padding: 18,
          marginBottom: 16,
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 14 }}>
          Price Breakdown
        </div>
        {[
          [`${formatINR(room.pricePerNight)} × ${nights} nights`, roomTotal],
          ["City Tax (7%)", cityTax],
          ["Service Fee", serviceFee],
        ].map(([label, val]) => (
          <div
            key={label}
            style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}
          >
            <span style={{ fontSize: 13, color: "#6b7280" }}>{label}</span>
            <span style={{ fontSize: 13, color: "#374151", fontWeight: 500 }}>
              {formatINR(val)}
            </span>
          </div>
        ))}
        <div style={{ borderTop: "1.5px dashed #e5e7eb", margin: "12px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>Total</span>
          <span style={{ fontSize: 17, fontWeight: 800, color: "#2563eb" }}>
            {formatINR(totalPrice)}
          </span>
        </div>
      </div>

      {/* Cancellation */}
      <div
        style={{
          background: "#f0fdf4",
          borderRadius: 12,
          padding: 14,
          border: "1px solid #bbf7d0",
          marginBottom: 12,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
            <span style={{ fontSize: 18 }}>✅</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#166534" }}>
                Free Cancellation
              </div>
              <div style={{ fontSize: 11, color: "#16a34a" }}>
                Before 48 hrs of check-in
              </div>
            </div>
          </div>
          <button
            onClick={() => setShowPolicy(!showPolicy)}
            style={{
              fontSize: 11,
              color: "#16a34a",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {showPolicy ? "Hide ▲" : "Details ▼"}
          </button>
        </div>
        {showPolicy && (
          <div
            style={{
              marginTop: 10,
              paddingTop: 10,
              borderTop: "1px solid #bbf7d0",
              fontSize: 11,
              color: "#374151",
              lineHeight: 1.6,
            }}
          >
            • Cancel before 48 hours: Full refund
            <br />
            • Cancel within 48 hours: First night charged
            <br />
            • No-show: Full booking amount charged
            <br />• Refunds processed in 5–7 business days
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
        {["Secure Payment", "Best Price", "24/7 Support"].map((b) => (
          <span
            key={b}
            style={{
              fontSize: 10,
              color: "#6b7280",
              background: "#f9fafb",
              padding: "4px 9px",
              borderRadius: 20,
              border: "1px solid #e5e7eb",
            }}
          >
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── STEP 1: Guest Details ────────────────────────────────────
function GuestDetailsStep({ data, onChange }) {
  return (
    <>
      <Card title="Primary Guest" subtitle="Lead guest must be 18+" accent>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field label="First Name" icon={<FaUser />}>
            <input
              type="text"
              placeholder="John"
              value={data.firstName || ""}
              onChange={(e) => onChange("firstName", e.target.value)}
              style={inputStyle(true)}
              onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
              onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
            />
          </Field>
          <Field label="Last Name">
            <input
              type="text"
              placeholder="Doe"
              value={data.lastName || ""}
              onChange={(e) => onChange("lastName", e.target.value)}
              style={inputStyle(false)}
              onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
              onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
            />
          </Field>
        </div>
        <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field label="Email" icon={<FaEnvelope />}>
            <input
              type="email"
              placeholder="john@example.com"
              value={data.email || ""}
              onChange={(e) => onChange("email", e.target.value)}
              style={inputStyle(true)}
              onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
              onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
            />
          </Field>
          <Field label="Phone" icon={<FaPhone />}>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={data.phone || ""}
              onChange={(e) => onChange("phone", e.target.value)}
              style={inputStyle(true)}
              onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
              onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
            />
          </Field>
        </div>
        <div style={{ marginTop: 16 }}>
          <Field label="Nationality" icon="🌍">
            <select
              value={data.nationality || "IN"}
              onChange={(e) => onChange("nationality", e.target.value)}
              style={{ ...inputStyle(true), background: "#fafafa" }}
            >
              {[
                ["IN", "Indian"],
                ["US", "American"],
                ["GB", "British"],
                ["AE", "Emirati"],
                ["SG", "Singaporean"],
                ["AU", "Australian"],
              ].map(([v, l]) => (
                <option key={v} value={v}>{l}</option>
              ))}
            </select>
          </Field>
        </div>
      </Card>

      <Card title="Arrival Details" accent>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field label="Estimated Arrival" icon="🕐">
            <select
              value={data.arrivalTime || "14:00–16:00"}
              onChange={(e) => onChange("arrivalTime", e.target.value)}
              style={{ ...inputStyle(true), background: "#fafafa" }}
            >
              {["Before 10:00", "10:00–12:00", "12:00–14:00", "14:00–16:00", "16:00–18:00", "18:00–20:00", "After 20:00"].map(
                (t) => <option key={t}>{t}</option>
              )}
            </select>
          </Field>
          <Field label="Room Preference">
            <select
              value={data.roomPreference || "any"}
              onChange={(e) => onChange("roomPreference", e.target.value)}
              style={{ ...inputStyle(false), background: "#fafafa" }}
            >
              {[["any", "No Preference"], ["high", "High Floor"], ["quiet", "Quiet Room"], ["sea", "Sea View"], ["ground", "Ground Floor"]].map(
                ([v, l]) => <option key={v} value={v}>{l}</option>
              )}
            </select>
          </Field>
        </div>
        <div style={{ marginTop: 16 }}>
          <Field label="Special Requests" icon="📝">
            <textarea
              placeholder="Early check-in, extra pillows, anniversary decoration…"
              value={data.specialRequests || ""}
              onChange={(e) => onChange("specialRequests", e.target.value)}
              rows={3}
              style={{ ...inputStyle(true), resize: "vertical", paddingTop: 11, paddingBottom: 11 }}
            />
          </Field>
        </div>
      </Card>

      <Card title="Additional Guests" subtitle="Add co-traveler details (optional)" accent>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field label="Adult Count" icon="👥">
            <select
              value={data.adults || "2"}
              onChange={(e) => onChange("adults", e.target.value)}
              style={{ ...inputStyle(true), background: "#fafafa" }}
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>{n} Adult{n > 1 ? "s" : ""}</option>
              ))}
            </select>
          </Field>
          <Field label="Children (Under 12)" icon="🧒">
            <select
              value={data.children || "0"}
              onChange={(e) => onChange("children", e.target.value)}
              style={{ ...inputStyle(true), background: "#fafafa" }}
            >
              {[0, 1, 2, 3].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? "Child" : "Children"}</option>
              ))}
            </select>
          </Field>
        </div>
        <div
          style={{
            marginTop: 14,
            padding: 12,
            background: "#fefce8",
            borderRadius: 10,
            border: "1px solid #fde68a",
            fontSize: 12,
            color: "#92400e",
          }}
        >
          ℹ️ Children under 5 stay free. Extra bed available at ₹1,200/night (request at check-in).
        </div>
      </Card>

      <Card title="Add-ons & Upgrades" accent>
        {[
          { id: "breakfast", icon: "🍳", label: "Breakfast Included", desc: "Full buffet for all guests", price: 750 },
          { id: "airportPickup", icon: "🚗", label: "Airport Transfer", desc: "Return pick-up & drop", price: 1500 },
          { id: "lateCheckout", icon: "🕛", label: "Late Check-out (2 PM)", desc: "Extra 2 hours flexibility", price: 500 },
          { id: "spa", icon: "💆", label: "Spa Welcome Package", desc: "30-min massage per person", price: 2200 },
        ].map((addon) => (
          <div
            key={addon.id}
            onClick={() => onChange(addon.id, !data[addon.id])}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 14px",
              borderRadius: 12,
              border: `1.5px solid ${data[addon.id] ? "#2563eb" : "#e5e7eb"}`,
              background: data[addon.id] ? "#fffbf5" : "#fff",
              marginBottom: 10,
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: 22 }}>{addon.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{addon.label}</div>
              <div style={{ fontSize: 11, color: "#9ca3af" }}>{addon.desc}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#2563eb" }}>+{formatINR(addon.price)}</div>
              <div style={{ fontSize: 10, color: "#9ca3af" }}>per stay</div>
            </div>
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 6,
                background: data[addon.id] ? "#2563eb" : "#fff",
                border: `2px solid ${data[addon.id] ? "#2563eb" : "#d1d5db"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                color: "#fff",
              }}
            >
              {data[addon.id] && "✓"}
            </div>
          </div>
        ))}
      </Card>
    </>
  );
}

// ─── STEP 2: Payment ──────────────────────────────────────────
function PaymentStep({ data, onChange }) {
  const [payMethod, setPayMethod] = useState(data.payMethod || "card");
  const setMethod = (m) => { setPayMethod(m); onChange("payMethod", m); };

  return (
    <>
      <Card title="Payment Method" accent>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 20 }}>
          {[
            { id: "card", icon: "💳", label: "Card" },
            { id: "upi", icon: "📱", label: "UPI" },
            { id: "netbanking", icon: "🏦", label: "Net Banking" },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setMethod(m.id)}
              style={{
                padding: "12px 8px",
                borderRadius: 12,
                cursor: "pointer",
                border: `2px solid ${payMethod === m.id ? "#2563eb" : "#e5e7eb"}`,
                background: payMethod === m.id ? "#fffbf5" : "#fff",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
              }}
            >
              <span style={{ fontSize: 22 }}>{m.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: payMethod === m.id ? "#2563eb" : "#374151" }}>
                {m.label}
              </span>
            </button>
          ))}
        </div>

        {payMethod === "card" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Field label="Card Number" icon="💳">
              <input
                placeholder="1234 5678 9012 3456"
                value={data.cardNumber || ""}
                onChange={(e) =>
                  onChange("cardNumber", e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim())
                }
                style={inputStyle(true)}
                onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
              />
            </Field>
            <Field label="Cardholder Name" icon="👤">
              <input
                placeholder="As on card"
                value={data.cardName || ""}
                onChange={(e) => onChange("cardName", e.target.value)}
                style={inputStyle(true)}
                onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
              />
            </Field>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Field label="Expiry Date" icon="📅">
                <input
                  placeholder="MM / YY"
                  value={data.expiry || ""}
                  onChange={(e) => {
                    let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                    if (v.length >= 2) v = v.slice(0, 2) + " / " + v.slice(2);
                    onChange("expiry", v);
                  }}
                  style={inputStyle(true)}
                  onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                  onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                />
              </Field>
              <Field label="CVV" icon="🔐">
                <input
                  placeholder="•••"
                  type="password"
                  maxLength={4}
                  value={data.cvv || ""}
                  onChange={(e) => onChange("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))}
                  style={inputStyle(true)}
                  onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                  onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                />
              </Field>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["visa", "mastercard", "rupay", "amex"].map((c) => (
                <div
                  key={c}
                  style={{
                    padding: "4px 10px",
                    borderRadius: 6,
                    background: "#f3f4f6",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#6b7280",
                    textTransform: "uppercase",
                  }}
                >
                  {c}
                </div>
              ))}
            </div>
          </div>
        )}

        {payMethod === "upi" && (
          <div>
            <Field label="UPI ID" icon="📱">
              <input
                placeholder="yourname@upi"
                value={data.upiId || ""}
                onChange={(e) => onChange("upiId", e.target.value)}
                style={inputStyle(true)}
                onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
              />
            </Field>
            <div
              style={{
                marginTop: 14,
                padding: 12,
                background: "#f0f9ff",
                borderRadius: 10,
                border: "1px solid #bae6fd",
                fontSize: 12,
                color: "#0369a1",
              }}
            >
              💡 Popular UPI apps: Google Pay, PhonePe, Paytm, BHIM
            </div>
          </div>
        )}

        {payMethod === "netbanking" && (
          <Field label="Select Bank" icon="🏦">
            <select
              value={data.bank || ""}
              onChange={(e) => onChange("bank", e.target.value)}
              style={{ ...inputStyle(true), background: "#fafafa" }}
            >
              <option value="">— Select your bank —</option>
              {["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Mahindra", "Yes Bank", "PNB", "Bank of Baroda"].map(
                (b) => <option key={b}>{b}</option>
              )}
            </select>
          </Field>
        )}
      </Card>

      <Card title="Billing Address" accent>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <input
            type="checkbox"
            id="sameAddress"
            checked={data.sameAddress !== false}
            onChange={(e) => onChange("sameAddress", e.target.checked)}
            style={{ width: 16, height: 16, accentColor: "#2563eb" }}
          />
          <label htmlFor="sameAddress" style={{ fontSize: 13, color: "#374151", cursor: "pointer" }}>
            Same as contact address
          </label>
        </div>
        {data.sameAddress === false && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Field label="Street Address" icon="🏠">
              <input
                placeholder="123, MG Road"
                value={data.billingStreet || ""}
                onChange={(e) => onChange("billingStreet", e.target.value)}
                style={inputStyle(true)}
                onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
              />
            </Field>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Field label="City">
                <input
                  placeholder="Mumbai"
                  value={data.billingCity || ""}
                  onChange={(e) => onChange("billingCity", e.target.value)}
                  style={inputStyle(false)}
                  onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                  onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                />
              </Field>
              <Field label="PIN Code">
                <input
                  placeholder="400001"
                  value={data.billingPin || ""}
                  onChange={(e) => onChange("billingPin", e.target.value.replace(/\D/g, "").slice(0, 6))}
                  style={inputStyle(false)}
                  onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                  onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                />
              </Field>
            </div>
          </div>
        )}
      </Card>

      <Card title="GST Details" subtitle="Optional – for business travel invoicing" accent>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <input
            type="checkbox"
            id="gstToggle"
            checked={!!data.gstEnabled}
            onChange={(e) => onChange("gstEnabled", e.target.checked)}
            style={{ width: 16, height: 16, accentColor: "#2563eb" }}
          />
          <label htmlFor="gstToggle" style={{ fontSize: 13, color: "#374151", cursor: "pointer" }}>
            I want a GST invoice for this booking
          </label>
        </div>
        {data.gstEnabled && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Field label="GST Number" icon="🧾">
              <input
                placeholder="22AAAA0000A1Z5"
                value={data.gstNumber || ""}
                onChange={(e) => onChange("gstNumber", e.target.value.toUpperCase().slice(0, 15))}
                style={inputStyle(true)}
                onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
              />
            </Field>
            <Field label="Company Name">
              <input
                placeholder="Your Company Pvt Ltd"
                value={data.companyName || ""}
                onChange={(e) => onChange("companyName", e.target.value)}
                style={inputStyle(false)}
                onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
              />
            </Field>
          </div>
        )}
      </Card>
    </>
  );
}

// ─── STEP 3: Confirm ──────────────────────────────────────────
function ConfirmStep({ data, hotel, room, checkIn, checkOut, nights, guests, totalPrice }) {
  return (
    <>
      <Card title="Booking Summary" accent>
        <div style={{ display: "flex", gap: 14, marginBottom: 16 }}>
          <img
            src={room.image}
            alt={room.name}
            style={{ width: 80, height: 65, borderRadius: 10, objectFit: "cover" }}
          />
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>{hotel.name}</div>
            <div style={{ fontSize: 13, color: "#6b7280" }}>{room.name}</div>
            <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 4 }}>
              <FaMapMarkerAlt /> {hotel.location}
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {[
            ["Check-in", formatDate(checkIn)],
            ["Check-out", formatDate(checkOut)],
            ["Guests", `${data.adults || 2} Adults`],
          ].map(([l, v]) => (
            <div key={l} style={{ background: "#f9fafb", borderRadius: 10, padding: 10 }}>
              <div style={{ fontSize: 10, color: "#9ca3af", marginBottom: 2 }}>{l}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#111827" }}>{v}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Guest Details" accent>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            ["Name", `${data.firstName || "—"} ${data.lastName || ""}`],
            ["Email", data.email || "—"],
            ["Phone", data.phone || "—"],
            ["Arrival", data.arrivalTime || "—"],
          ].map(([l, v]) => (
            <div key={l}>
              <div style={{ fontSize: 11, color: "#9ca3af", marginBottom: 2 }}>{l}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{v}</div>
            </div>
          ))}
        </div>
        {data.specialRequests && (
          <div style={{ marginTop: 12, padding: 10, background: "#f9fafb", borderRadius: 8, fontSize: 12, color: "#374151" }}>
            📝 {data.specialRequests}
          </div>
        )}
      </Card>

      <Card title="Selected Add-ons" accent>
        {["breakfast", "airportPickup", "lateCheckout", "spa"].filter((k) => data[k]).length === 0 ? (
          <p style={{ fontSize: 13, color: "#9ca3af" }}>No add-ons selected</p>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {[
              { id: "breakfast", label: "Breakfast", icon: "🍳" },
              { id: "airportPickup", label: "Airport Transfer", icon: "🚗" },
              { id: "lateCheckout", label: "Late Check-out", icon: "🕛" },
              { id: "spa", label: "Spa Package", icon: "💆" },
            ]
              .filter((a) => data[a.id])
              .map((a) => (
                <span
                  key={a.id}
                  style={{
                    padding: "5px 12px",
                    borderRadius: 20,
                    background: "#fffbf5",
                    border: "1px solid #2563eb",
                    fontSize: 12,
                    color: "#92400e",
                    fontWeight: 600,
                  }}
                >
                  {a.icon} {a.label}
                </span>
              ))}
          </div>
        )}
      </Card>

      <div
        style={{
          background: "linear-gradient(135deg,#2563eb,#1e40af)",
          borderRadius: 16,
          padding: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >  
        <div>
          <div style={{ fontSize: 13, color: "#fff" }}>Total Amount Payable</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#fff", marginTop: 2 }}>
            {formatINR(totalPrice)}
          </div>
          <div style={{ fontSize: 11, color: "#fff", marginTop: 4 }}>Inclusive of all taxes</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 11, color: "#9ca3af" }}>Payment via</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginTop: 2 }}>
            {data.payMethod === "upi"
              ? "UPI"
              : data.payMethod === "netbanking"
              ? "Net Banking"
              : `Card ····${(data.cardNumber || "").replace(/\s/g, "").slice(-4) || "XXXX"}`}
          </div>
        </div>
      </div>

      <div
        style={{
          padding: 14,
          background: "#f0f9ff",
          borderRadius: 12,
          border: "1px solid #bae6fd",
          fontSize: 12,
          color: "#0369a1",
          lineHeight: 1.7,
        }}
      >
        By clicking "Confirm & Pay", you agree to our{" "}
        <span style={{ fontWeight: 700, textDecoration: "underline", cursor: "pointer" }}>
          Terms of Service
        </span>{" "}
        and{" "}
        <span style={{ fontWeight: 700, textDecoration: "underline", cursor: "pointer" }}>
          Privacy Policy
        </span>
        . Your booking confirmation will be sent to{" "}
        <strong>{data.email || "your email"}</strong>.
      </div>
    </>
  );
}

// ─── Main Page ────────────────────────────────────────────────
export default function HotelBookPage() {
  const hotel = MOCK_HOTEL;
  const room = hotel.rooms[0];
  const checkIn = "2026-06-15";
  const checkOut = "2026-06-20";
  const guests = 2;
  const nights = 5;

  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    sameAddress: true,
    adults: "2",
    children: "0",
    nationality: "IN",
    arrivalTime: "14:00–16:00",
    roomPreference: "any",
    payMethod: "card",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState(null);

  const roomTotal = room.pricePerNight * nights;
  const addonTotal =
    (formData.breakfast ? 750 : 0) +
    (formData.airportPickup ? 1500 : 0) +
    (formData.lateCheckout ? 500 : 0) +
    (formData.spa ? 2200 : 0);
  const cityTax = Math.round(roomTotal * 0.07);
  const serviceFee = 20 * 83;
  const totalPrice = roomTotal + cityTax + serviceFee + addonTotal;

  function updateField(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  async function handleNext() {
    if (step < 2) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1800));
    setBookingRef(generateRef());
    setIsSubmitting(false);
  }

  const selectedAddons = [
    formData.breakfast && "Breakfast Included",
    formData.airportPickup && "Airport Transfer",
    formData.lateCheckout && "Late Check-out",
    formData.spa && "Spa Package",
  ].filter(Boolean);

  if (bookingRef) {
    return (
      <PaymentSuccess
        type="hotel"
        details={[
          { label: "Booking ID", value: bookingRef, mono: true, accent: true },
          { label: "Hotel", value: hotel.name },
          { label: "Check-in", value: formatDate(checkIn) },
          { label: "Check-out", value: formatDate(checkOut) },
          {
            label: "Guests",
            value: `${formData.adults} Adults, ${formData.children} Children`,
          },

          {
            label: "Room Preference",
            value:
              formData.roomPreference === "high"
                ? "High Floor"
                : formData.roomPreference === "quiet"
                  ? "Quiet Room"
                  : formData.roomPreference === "sea"
                    ? "Sea View"
                    : formData.roomPreference === "ground"
                      ? "Ground Floor"
                      : "No Preference",
          },

          // ✅ ADD-ONS HERE
          {
            label: "Add-ons",
            value:
              selectedAddons.length > 0 ? selectedAddons.join(", ") : "None",
          },

          {
            label: "Guest Name",
            value: `${formData.firstName} ${formData.lastName}`,
          },
          { label: "Email", value: formData.email },
          { label: "Phone", value: formData.phone },

          {
            separator: true,
            label: "Amount Paid",
            value: formatINR(totalPrice),
            accent: true,
          },
          { label: "Status", value: "Confirmed" },
        ]}
      />
    );
  }

  const summaryCard = (
    <BookingSummary
      hotel={hotel}
      room={room}
      checkIn={checkIn}
      checkOut={checkOut}
      nights={nights}
      guests={guests}
      roomTotal={roomTotal}
      cityTax={cityTax}
      serviceFee={serviceFee}
      totalPrice={totalPrice}
    />
  );

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        input:focus, select:focus, textarea:focus { outline: none; }
        @media (max-width: 768px) {
          .book-grid { flex-direction: column !important; }
          .book-sidebar { display: none !important; }
          .book-sidebar-mobile { display: block !important; }
          .book-main { width: 100% !important; }
        }
        @media (min-width: 769px) {
          .book-sidebar-mobile { display: none !important; }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      {/* Header */}
      <div
        style={{
          background: "#fff",
          borderBottom: "1px solid #e5e7eb",
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 1px 6px rgba(0,0,0,.06)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "0 16px",
            height: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              onClick={() => step > 0 && setStep(step - 1)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", fontSize: 20, padding: 4 }}
            >
              ←
            </button>
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#111827" }}>Complete Your Booking</div>
              <div style={{ fontSize: 11, color: "#9ca3af" }}>{hotel.name} · {nights} nights</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 13, color: "#9ca3af" }}>🔒</span>
            <span style={{ fontSize: 12, color: "#9ca3af" }}>Secure & Encrypted</span>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 16px" }}>
        <StepIndicator current={step} />

        <div className="book-sidebar-mobile" style={{ marginBottom: 20 }}>
          {summaryCard}
        </div>

        <div className="book-grid" style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          <div className="book-main" style={{ flex: "1 1 0", minWidth: 0 }}>
            {step === 0 && <GuestDetailsStep data={formData} onChange={updateField} />}
            {step === 1 && <PaymentStep data={formData} onChange={updateField} />}
            {step === 2 && (
              <ConfirmStep
                data={formData}
                hotel={hotel}
                room={room}
                checkIn={checkIn}
                checkOut={checkOut}
                nights={nights}
                guests={guests}
                totalPrice={totalPrice}
              />
            )}

            <button
              onClick={handleNext}
              disabled={isSubmitting}
              style={{
                width: "20%",
                padding: "16px",
                borderRadius: 14,
                background: isSubmitting ? "#e5e7eb" : "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
                color: isSubmitting ? "#9ca3af" : "#fff",
                fontSize: 16,
                fontWeight: 800,
                border: "none",
                cursor: isSubmitting ? "not-allowed" : "pointer",
                boxShadow: isSubmitting ? "none" : "0 4px 20px rgba(37,99,235,.4)",
                marginBottom: 32,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              {isSubmitting ? (
                <>
                  <span
                    style={{
                      display: "inline-block",
                      width: 18,
                      height: 18,
                      border: "2px solid #9ca3af",
                      borderTopColor: "transparent",
                      borderRadius: "50%",
                      animation: "spin 0.7s linear infinite",
                    }}
                  />
                  Processing…
                </>
              ) : step === 2 ? (
                "🔒 Confirm & Pay " + formatINR(totalPrice)
              ) : step === 1 ? (
                "Review Booking "
              ) : (
                "Continue"
              )}
            </button>
          </div>

          <div className="book-sidebar" style={{ width: 320, flexShrink: 0 }}>
            {summaryCard}
          </div>
        </div>
      </div>
    </div>
  );
}