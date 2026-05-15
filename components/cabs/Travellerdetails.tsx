"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface TravellerDetailsProps {
  defaultPhone?: string;
  onSubmit?: (data: TravellerFormData) => void;
  amount: number;           // amount in paise (₹500 = 50000)
  currency?: string;
  bookingId: string;        // unique booking reference
}

export interface TravellerFormData {
  pickupLocation: string;
  fullName: string;
  gender: string;
  mobileNo: string;
  emailId: string;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

const TravellerDetails: React.FC<TravellerDetailsProps> = ({
  defaultPhone = "+91 - 1234567890",
  onSubmit,
  amount,
  currency = "INR",
  bookingId,
}) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const [formData, setFormData] = useState<TravellerFormData>({
    pickupLocation: "",
    fullName: "",
    gender: "",
    mobileNo: defaultPhone,
    emailId: "",
  });

  // Razorpay script load करतो
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const createOrder = async () => {
    // तुमच्या backend API ला call करतो order create करायला
    const res = await fetch("/api/razorpay/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, currency, bookingId }),
    });

    if (!res.ok) throw new Error("Order create failed");
    const data = await res.json();
    return data.orderId; // backend returns { orderId: "order_xxx" }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError(null);
    setLoading(true);

    try {
      onSubmit?.(formData);

      const orderId = await createOrder();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, // .env.local मध्ये ठेवा
        amount: amount,
        currency: currency,
        name: "Cab Booking",
        description: `Booking ID: ${bookingId}`,
        order_id: orderId,
        prefill: {
          name: formData.fullName,
          email: formData.emailId,
          contact: formData.mobileNo.replace(/\D/g, ""), // digits only
        },
        theme: {
          color: "#2563EB",
        },
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) => {
          // Payment successful — backend ला verify करा
          const verifyRes = await fetch("/api/razorpay/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              bookingId,
            }),
          });

          if (verifyRes.ok) {
            router.push("/cabs/success");
          } else {
            setPaymentError("Payment verification failed. Please contact support.");
          }
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            setPaymentError("Payment cancelled. Please try again.");
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response: any) => {
        setLoading(false);
        setPaymentError(`Payment failed: ${response.error.description}`);
      });

      razorpay.open();
    } catch (err) {
      setLoading(false);
      setPaymentError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="td-card">
      <h3 className="td-title">Traveller Details</h3>

      <form onSubmit={handleSubmit} className="td-form">
        <div className="td-section">
          <label className="td-section-label">Pickup Details</label>
          <input
            className="td-input"
            type="text"
            name="pickupLocation"
            placeholder="ENTER PICKUP LOCATION"
            value={formData.pickupLocation}
            onChange={handleChange}
            required
          />
        </div>

        <div className="td-section">
          <label className="td-section-label">Traveller Contact Details</label>

          <div className="td-row">
            <input
              className="td-input"
              type="text"
              name="fullName"
              placeholder="FULL NAME"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
            <div className="td-select-wrapper">
              <select
                className="td-select"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="" disabled>GENDER</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer_not">Prefer not to say</option>
              </select>
              <span className="td-select-arrow">›</span>
            </div>
          </div>

          <div className="td-row">
            <div className="td-phone-wrapper">
              <label className="td-phone-label">MOBILE NO.</label>
              <input
                className="td-input td-phone-input"
                type="tel"
                name="mobileNo"
                value={formData.mobileNo}
                onChange={handleChange}
                required
              />
            </div>
            <input
              className="td-input"
              type="email"
              name="emailId"
              placeholder="EMAIL ID"
              value={formData.emailId}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {paymentError && (
          <p style={{ color: "red", fontSize: "14px", margin: "8px 0" }}>
            {paymentError}
          </p>
        )}

        <button type="submit" className="td-submit-btn" disabled={loading}>
          {loading ? "Processing..." : "Continue & Pay"}
        </button>
      </form>
    </div>
  );
};
 
export default TravellerDetails;