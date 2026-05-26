"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CiLocationOn } from "react-icons/ci";
import {
  confirmRazorpayBooking,
  getToken,
  requestCabRazorpayOrder,
} from "@/src/api";
import { LOCATION_SUGGESTIONS } from "@/components/cabs/CabSearch";

interface TravellerDetailsProps {
  defaultPhone?: string;
  onSubmit?: (data: TravellerFormData, bookingId?: string) => void | Promise<void>;
  amount: number;           // amount in paise (₹500 = 50000)
  currency?: string;
  bookingId: string;        // unique booking reference
  cabDetails?: {
    cabType: string;
    baseFare: number;
    perKmRate: number;
    originCity: string;
    destinationCity: string;
    isAvailable?: boolean;
  };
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

type RazorpayOrderResponse = {
  amount: number;
  currency: string;
  keyId: string;
  orderId: string;
};

function createClientUuid() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (token) => {
    const random = Math.floor(Math.random() * 16);
    const value = token === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

const TravellerDetails: React.FC<TravellerDetailsProps> = ({
  defaultPhone = "+91 - 1234567890",
  onSubmit,
  amount,
  currency = "INR",
  bookingId,
  cabDetails,
}) => {
  const router = useRouter();
  const bookingReferenceIdRef = React.useRef(createClientUuid());
  const razorpayLoaderRef = React.useRef<Promise<void> | null>(null);
  const [loading, setLoading] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [isPickupDropdownOpen, setIsPickupDropdownOpen] = useState(false);

  const [formData, setFormData] = useState<TravellerFormData>({
    pickupLocation: "",
    fullName: "",
    gender: "",
    mobileNo: defaultPhone,
    emailId: "",
  });

  // Razorpay script load करतो
  const loadRazorpayScript = () => {
    if (typeof window === "undefined") {
      return Promise.reject(new Error("Razorpay can only be loaded in the browser."));
    }

    if (window.Razorpay) {
      return Promise.resolve();
    }

    if (razorpayLoaderRef.current) {
      return razorpayLoaderRef.current;
    }

    razorpayLoaderRef.current = new Promise<void>((resolve, reject) => {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
      );
      const script = existingScript ?? document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => {
        if (window.Razorpay) {
          resolve();
        } else {
          razorpayLoaderRef.current = null;
          reject(new Error("Razorpay SDK loaded but window.Razorpay is unavailable."));
        }
      };
      script.onerror = () => {
        razorpayLoaderRef.current = null;
        reject(new Error("Failed to load Razorpay SDK."));
      };

      if (!existingScript) {
        document.body.appendChild(script);
      }
    });

    return razorpayLoaderRef.current;
  };

  useEffect(() => {
    void loadRazorpayScript().catch((error) => {
      console.error("Initial Razorpay SDK load failed on the cab booking page.", error);
    });
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const pickupSuggestions = formData.pickupLocation.trim()
    ? LOCATION_SUGGESTIONS.filter((location) =>
        location
          .toLowerCase()
          .includes(formData.pickupLocation.trim().toLowerCase())
      )
    : [];

  const handlePickupSelect = (location: string) => {
    setFormData((prev) => ({ ...prev, pickupLocation: location }));
    setIsPickupDropdownOpen(false);
  };

  const createOrder = async (appBookingId: string, token: string) => {
    // तुमच्या backend API ला call करतो order create करायला
    const res = await requestCabRazorpayOrder(
      { amount, currency, bookingId: appBookingId },
      token
    );

    const data = (await res.json()) as RazorpayOrderResponse | { error?: string };

    if (!res.ok || !("orderId" in data)) {
      throw new Error(
        "error" in data && data.error ? data.error : "Order create failed"
      );
    }

    return data;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError(null);
    setLoading(true);

    try {
      const token = getToken();

      if (!token) {
        router.push("/auth");
        return;
      }

      const totalAmount = Math.max(1, Math.round(amount) / 100);
      await loadRazorpayScript();
      const order = await createOrder(bookingReferenceIdRef.current, token);

      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Cab Booking",
        description: `Booking ID: ${bookingId}`,
        order_id: order.orderId,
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
          try {
            const confirmation = await confirmRazorpayBooking({
              bookingType: "cab",
              referenceId: bookingReferenceIdRef.current,
              totalAmount,
              travellerDetails: [
                {
                  name: formData.fullName,
                  gender: formData.gender,
                  pickupLocation: formData.pickupLocation,
                },
              ],
              contactDetails: {
                mobile: formData.mobileNo,
                email: formData.emailId,
              },
              cabDetails: cabDetails ?? {
                cabType: "SEDAN",
                baseFare: totalAmount,
                perKmRate: 25,
                originCity: "Bangalore",
                destinationCity: "Bangalore",
                isAvailable: true,
              },
              method: "razorpay",
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
            }, token);

            if (confirmation.booking.id) {
              if (onSubmit) {
                await onSubmit(formData, confirmation.booking.id);
              } else {
                router.push("/cabs/sucess");
              }
            }
          } catch (error) {
            setLoading(false);
            setPaymentError(
              error instanceof Error
                ? error.message
                : "Payment verification failed. Please contact support."
            );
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
        setPaymentError(`Payment failed: ${response.error?.description ?? "Please try again."}`);
      });

      razorpay.open();
    } catch (err) {
      setLoading(false);
      setPaymentError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="td-card">
      <h3 className="td-title">Traveller Details</h3>

      <form onSubmit={handleSubmit} className="td-form">
        <div className="td-section">
          <label className="td-section-label">Pickup Details</label>
          <div className="td-pickup-wrapper">
            <input
              className="td-input"
              type="text"
              name="pickupLocation"
              placeholder="ENTER PICKUP LOCATION"
              value={formData.pickupLocation}
              onFocus={() => setIsPickupDropdownOpen(true)}
              onBlur={() => window.setTimeout(() => setIsPickupDropdownOpen(false), 120)}
              onChange={(event) => {
                handleChange(event);
                setIsPickupDropdownOpen(true);
              }}
              autoComplete="off"
              required
            />

            {isPickupDropdownOpen && pickupSuggestions.length > 0 && (
              <div className="td-pickup-dropdown">
                {pickupSuggestions.map((location) => (
                  <button
                    type="button"
                    key={location}
                    className="td-pickup-option"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => handlePickupSelect(location)}
                  >
                    <CiLocationOn className="td-pickup-icon" />
                    <span>{location}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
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
