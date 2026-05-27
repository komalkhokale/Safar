"use client"
import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import FareSummary from '@/components/flight/Faresummary';
import TravellerDetailsForm, {
  type TravellerDetailsFormHandle,
} from '@/components/flight/TravellerDetails';
import ImportantInformation from "@/components/flight/FlightInformation";
import FlightFinal from "@/components/flight/FlightFinal";
import {
  buildApiUrl,
  type ConfirmedRazorpayBooking,
  getToken,
  requestFlightRazorpayOrder,
} from "@/src/api";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

type RazorpayOrderResponse = {
  amount: number;
  currency: string;
  keyId: string;
  orderId: string;
};

type RazorpayHandlerResponse = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: {
    contact?: string;
    email?: string;
    name?: string;
  };
  theme?: {
    color: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
  handler: (response: RazorpayHandlerResponse) => void | Promise<void>;
};

type RazorpayInstance = {
  on: (eventName: string, callback: (response: { error?: { description?: string } }) => void) => void;
  open: () => void;
};

const RAZORPAY_SCRIPT_ID = "razorpay-checkout-js";
const RAZORPAY_SCRIPT_SRC = "https://checkout.razorpay.com/v1/checkout.js";
const FLIGHT_PAYMENT_CURRENCY = "INR";
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isUuid(value?: string | null): value is string {
  return UUID_PATTERN.test(value ?? "");
}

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

function formatConfirmationDateTime(value: string) {
  const departureDate = new Date(value);
  if (Number.isNaN(departureDate.getTime())) {
    return "";
  }

  const date = departureDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const time = departureDate.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return `${date} · ${time.toUpperCase()}`;
}

function BookingPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRazorpayReady, setIsRazorpayReady] = useState(false);
  const [fareDiscount, setFareDiscount] = useState(0);
  const [generatedReferenceId] = useState(createClientUuid);
  const travellerDetailsRef = useRef<TravellerDetailsFormHandle>(null);
  const razorpayLoaderRef = useRef<Promise<void> | null>(null);

  const bookingDetails = useMemo(() => {
    const departureTime =
      searchParams.get("departureTime") ?? "2026-04-28T16:40:00+05:30";
    const arrivalTime =
      searchParams.get("arrivalTime") ?? "2026-04-28T19:30:00+05:30";
    const departureDate = new Date(departureTime);
    const amount = Number(searchParams.get("amount") ?? "94.88");
    const flightId = searchParams.get("flightId");
    const referenceId = searchParams.get("referenceId");

    return {
      airline: searchParams.get("airline") ?? "Akasa Air",
      amount: Number.isFinite(amount) && amount > 0 ? amount : 94.88,
      arrivalTime,
      currency: FLIGHT_PAYMENT_CURRENCY,
      departureTime,
      flightId: flightId ?? generatedReferenceId,
      flightNumber: searchParams.get("flightNumber") ?? "QP 1822",
      formattedDate: Number.isNaN(departureDate.getTime())
        ? "Tuesday, Apr 28"
        : departureDate.toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
          }),
      origin: searchParams.get("origin") ?? "New Delhi",
      destination: searchParams.get("destination") ?? "Bengaluru",
      referenceId: isUuid(referenceId)
        ? referenceId
        : isUuid(flightId)
          ? flightId
          : generatedReferenceId,
    };
  }, [generatedReferenceId, searchParams]);

  const payableAmount = useMemo(
    () => Math.max(1, bookingDetails.amount - fareDiscount),
    [bookingDetails.amount, fareDiscount]
  );

  useEffect(() => {
    setFareDiscount(0);
  }, [bookingDetails.amount]);

  const loadRazorpayScript = useCallback((forceReload = false) => {
    if (typeof window === "undefined") {
      return Promise.reject(new Error("Razorpay can only be loaded in the browser."));
    }

    if (window.Razorpay && !forceReload) {
      setIsRazorpayReady(true);
      return Promise.resolve();
    }

    if (forceReload) {
      const existingScript = document.getElementById(RAZORPAY_SCRIPT_ID);
      existingScript?.remove();
      razorpayLoaderRef.current = null;
      setIsRazorpayReady(false);
    }

    if (razorpayLoaderRef.current) {
      return razorpayLoaderRef.current;
    }

    razorpayLoaderRef.current = new Promise<void>((resolve, reject) => {
      const existingScript = document.getElementById(
        RAZORPAY_SCRIPT_ID
      ) as HTMLScriptElement | null;

      if (window.Razorpay) {
        setIsRazorpayReady(true);
        resolve();
        return;
      }

      const script = existingScript ?? document.createElement("script");
      script.id = RAZORPAY_SCRIPT_ID;
      script.src = RAZORPAY_SCRIPT_SRC;
      script.async = true;

      script.onload = () => {
        if (window.Razorpay) {
          setIsRazorpayReady(true);
          resolve();
          return;
        }

        const error = new Error("Razorpay SDK loaded but window.Razorpay is unavailable.");
        razorpayLoaderRef.current = null;
        setIsRazorpayReady(false);
        reject(error);
      };

      script.onerror = () => {
        razorpayLoaderRef.current = null;
        setIsRazorpayReady(false);
        reject(new Error("Failed to load Razorpay SDK."));
      };

      if (!existingScript) {
        document.body.appendChild(script);
      }
    });

    return razorpayLoaderRef.current;
  }, []);

  useEffect(() => {
    void loadRazorpayScript().catch((error) => {
      console.error("Initial Razorpay SDK load failed on the booking page.", error);
    });
  }, [loadRazorpayScript]);

  const handleSubmit = async () => {
    if (isProcessing) {
      return;
    }

    if (!travellerDetailsRef.current?.validate()) {
      return;
    }

    const token = getToken();

    if (!token) {
      router.push("/auth");
      return;
    }

    setIsProcessing(true);

    try {
      const readJson = async (response: Response) =>
        (await response.json().catch(() => null)) as unknown;
      const messageFrom = (value: unknown): string | null => {
        if (typeof value === "string" && value.trim()) {
          return value;
        }

        if (Array.isArray(value)) {
          return messageFrom(value[0]);
        }

        if (value && typeof value === "object") {
          const record = value as Record<string, unknown>;
          return (
            messageFrom(record.message) ??
            messageFrom(record.error) ??
            messageFrom(record.data)
          );
        }

        return null;
      };

      if (!window.Razorpay || !isRazorpayReady) {
        console.error("Razorpay SDK was not ready at payment click. Reloading script before proceeding.");
        await loadRazorpayScript(true);
      } else {
        await loadRazorpayScript();
      }

      const orderPayload = {
        amount: Math.round(payableAmount * 100),
        bookingId: bookingDetails.referenceId,
        currency: bookingDetails.currency,
      };

      console.log("Flight Razorpay order request payload.", {
        payload: orderPayload,
        auth: {
          hasToken: Boolean(token),
          authorizationHeaderAttached: Boolean(token),
        },
      });

      const orderResponse = await requestFlightRazorpayOrder(orderPayload, token);

      const orderResponsePayload = (await readJson(orderResponse)) as
        | RazorpayOrderResponse
        | { error?: unknown; message?: unknown };
      const orderResponseRecord =
        orderResponsePayload && typeof orderResponsePayload === "object"
          ? (orderResponsePayload as Record<string, unknown>)
          : {};

      if (!orderResponse.ok || !("orderId" in orderResponseRecord)) {
        const errorMessage =
          messageFrom(orderResponsePayload) ??
          "Unable to create the payment order.";
        console.error("Flight payment order creation failed.", {
          referenceId: bookingDetails.referenceId,
          response: orderResponsePayload,
          message: errorMessage,
          status: orderResponse.status,
        });
        throw new Error(errorMessage);
      }

      const order = orderResponsePayload as RazorpayOrderResponse;

      const RazorpayConstructor = window.Razorpay as new (
        options: RazorpayOptions
      ) => RazorpayInstance;

      const razorpay = new RazorpayConstructor({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Cognexia Safar",
        description: `Flight booking ${bookingDetails.flightNumber}`,
        order_id: order.orderId,
        prefill: {},
        theme: {
          color: "#1d4ed8",
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
            console.error("Flight payment modal dismissed by the user.", {
              referenceId: bookingDetails.referenceId,
            });
            window.alert("Payment was cancelled before completion.");
          },
        },
        handler: async (response: RazorpayHandlerResponse) => {
          try {
            const travellerPayload = travellerDetailsRef.current?.getPayload() ?? {
              travellerDetails: [],
              contactDetails: {},
            };
            const confirmationPayload = {
              bookingType: "flight",
              referenceId: bookingDetails.referenceId,
              totalAmount: payableAmount,
              travellerDetails: travellerPayload.travellerDetails,
              contactDetails: travellerPayload.contactDetails,
              flightDetails: {
                flightNumber: bookingDetails.flightNumber,
                airline: bookingDetails.airline,
                origin: bookingDetails.origin,
                destination: bookingDetails.destination,
                departureTime: bookingDetails.departureTime,
                arrivalTime: bookingDetails.arrivalTime,
                price: payableAmount,
                totalSeats: 1,
                availableSeats: 0,
                classType: "Economy",
              },
              method: "razorpay",
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            };

            console.log("Flight booking confirmation request payload.", {
              payload: confirmationPayload,
              urlParams: {
                flightId: bookingDetails.flightId,
                airline: bookingDetails.airline,
                flightNumber: bookingDetails.flightNumber,
                origin: bookingDetails.origin,
                destination: bookingDetails.destination,
                departureTime: bookingDetails.departureTime,
              },
              auth: {
                hasToken: Boolean(token),
                authorizationHeaderAttached: Boolean(token),
              },
            });

            const confirmationResponse = await fetch(
              buildApiUrl("/bookings/confirm-razorpay"),
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(confirmationPayload),
              }
            );
            const confirmationResponsePayload = await readJson(confirmationResponse);
            const confirmationMessage =
              messageFrom(confirmationResponsePayload) ??
              "Payment verification failed.";

            if (!confirmationResponse.ok) {
              console.error("Flight payment verification API error.", {
                status: confirmationResponse.status,
                message: confirmationMessage,
                response: confirmationResponsePayload,
                requestPayload: confirmationPayload,
              });
              throw new Error(confirmationMessage);
            }

            console.log("Flight payment verification API success.", {
              status: confirmationResponse.status,
              response: confirmationResponsePayload,
            });

            const confirmationRecord =
              confirmationResponsePayload &&
              typeof confirmationResponsePayload === "object"
                ? (confirmationResponsePayload as Record<string, unknown>)
                : {};
            const confirmation = (confirmationRecord.data ??
              confirmationResponsePayload) as ConfirmedRazorpayBooking;

            const successParams = new URLSearchParams({
              bookingId: confirmation.booking.id,
              airline: bookingDetails.airline,
              flightNumber: bookingDetails.flightNumber,
              origin: bookingDetails.origin,
              destination: bookingDetails.destination,
              departureTime: bookingDetails.departureTime,
              departureDateTime: formatConfirmationDateTime(bookingDetails.departureTime),
              amount: String(payableAmount),
              currency: bookingDetails.currency,
            });

            router.push(`/flights/booking/sucess?${successParams.toString()}`);
          } catch (error) {
            const message =
              error instanceof Error ? error.message : "Payment verification failed.";
            console.error("Flight payment verification error.", error);
            window.alert(message);
            setIsProcessing(false);
          }
        },
      });

      razorpay.on("payment.failed", (response: { error?: { description?: string } }) => {
        const message =
          response.error?.description ?? "Payment failed before completion.";
        console.error("Flight payment failed in Razorpay.", {
          referenceId: bookingDetails.referenceId,
          response,
        });
        setIsProcessing(false);
        window.alert(message);
      });

      razorpay.open();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to start payment.";
      console.error("Flight payment start failed.", error);
      window.alert(message);
      setIsProcessing(false);
    }
  };

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 mt-16">
        <div className="flex gap-6 items-start">
          <div className="flex-1 flex flex-col gap-4">
            <FlightFinal
              from={bookingDetails.origin}
              to={bookingDetails.destination}
              date={bookingDetails.formattedDate}
              onAddBaggage={() => console.log("Add baggage clicked")}
              onViewPolicy={() => console.log("View policy")}
            />

            <TravellerDetailsForm ref={travellerDetailsRef} />
            <ImportantInformation />
            <button
              onClick={() => void handleSubmit()}
              aria-busy={isProcessing}
              className="w-full py-4 cursor-pointer mb-10 bg-blue-700 hover:bg-blue-800 active:scale-95 text-white font-semibold text-sm rounded-xl tracking-wide transition-all duration-150"
            >
              PROCEED TO PAYMENT
            </button>
          </div>

          <div className="w-80 sticky top-4 self-start mb-10">
            <FareSummary
              amount={bookingDetails.amount}
              currency={bookingDetails.currency}
              onDiscountChange={setFareDiscount}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <BookingPageContent />
    </Suspense>
  );
}
