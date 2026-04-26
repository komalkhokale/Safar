"use client";

import { useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  Check,
  Copy,
  Download,
  Home,
  Mail,
  Phone,
  Send,
  TrainFront,
} from "lucide-react";
import Spinner from "@/components/ui/Spinner";
import TicketPDF from "@/components/trains/TicketPDF";
import type { BookingTicket } from "@/lib/booking";

type ConfirmationPageProps = {
  pnr: string;
};

type ToastState = {
  message: string;
  tone: "success" | "error";
} | null;

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

export default function ConfirmationPage({ pnr }: ConfirmationPageProps) {
  const router = useRouter();
  const ticketRef = useRef<HTMLDivElement>(null);
  const [ticket, setTicket] = useState<BookingTicket | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);
  const [isOverlayFading, setIsOverlayFading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadTicket = async () => {
      try {
        const response = await fetch(`/api/booking/${pnr}`);
        const data = (await response.json()) as
          | BookingTicket
          | { success: false; error?: string };

        if (!response.ok || "success" in data) {
          if (isMounted) {
            setError(
              "error" in data ? data.error || "Ticket could not be loaded." : "Ticket could not be loaded."
            );
          }
          return;
        }

        if (isMounted) {
          setTicket(data);
          setShowSuccessOverlay(true);
        }
      } catch {
        if (isMounted) {
          setError("Unable to load this ticket right now.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadTicket();

    return () => {
      isMounted = false;
    };
  }, [pnr]);

  useEffect(() => {
    if (!showSuccessOverlay) {
      return;
    }

    const fadeTimer = window.setTimeout(() => {
      setIsOverlayFading(true);
    }, 1400);

    const hideTimer = window.setTimeout(() => {
      setShowSuccessOverlay(false);
      setIsOverlayFading(false);
    }, 2000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [showSuccessOverlay]);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setToast(null);
    }, 3200);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [toast]);

  const handleCopyPnr = async () => {
    if (!ticket) {
      return;
    }

    try {
      await navigator.clipboard.writeText(ticket.pnr);
      setToast({
        message: "PNR copied to clipboard.",
        tone: "success",
      });
    } catch {
      setToast({
        message: "Unable to copy PNR right now.",
        tone: "error",
      });
    }
  };

  const handleDownloadTicket = async () => {
    if (!ticket || !ticketRef.current) {
      return;
    }

    setIsGeneratingPdf(true);

    try {
      const canvas = await html2canvas(ticketRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        width: 595,
        windowWidth: 595,
      });

      const imageData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "pt", "a4");
      const pageWidth = 595.28;
      const pageHeight = 841.89;
      const imageProps = pdf.getImageProperties(imageData);
      const scaleRatio = Math.min(pageWidth / imageProps.width, pageHeight / imageProps.height);
      const renderWidth = imageProps.width * scaleRatio;
      const renderHeight = imageProps.height * scaleRatio;
      const xOffset = (pageWidth - renderWidth) / 2;
      const yOffset = 0;

      pdf.addImage(imageData, "PNG", xOffset, yOffset, renderWidth, renderHeight);
      pdf.save(`ticket_PNR_${ticket.pnr}.pdf`);
    } catch {
      setToast({
        message: "PDF generation failed. Please try again.",
        tone: "error",
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleSendEmail = async () => {
    if (!ticket) {
      return;
    }

    setIsSendingEmail(true);

    try {
      const response = await fetch(`/api/booking/send-email/${ticket.pnr}`, {
        method: "POST",
      });

      const data = (await response.json()) as
        | { success: true; message: string }
        | { success: false; error?: string };

      if (!response.ok || !("success" in data) || data.success !== true) {
        setToast({
          message: "error" in data ? data.error || "Unable to send email." : "Unable to send email.",
          tone: "error",
        });
        return;
      }

      setToast({
        message: data.message,
        tone: "success",
      });
    } catch {
      setToast({
        message: "Unable to send email right now.",
        tone: "error",
      });
    } finally {
      setIsSendingEmail(false);
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.12),_transparent_32%),linear-gradient(180deg,#f4fbf7_0%,#f8fafc_56%,#eef6ff_100%)] px-4 py-20 text-slate-950 sm:px-6 lg:px-8">
      <style jsx>{`
        .success-overlay {
          position: fixed;
          inset: 0;
          z-index: 60;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.96);
          transition: opacity 0.5s ease;
        }

        .success-overlay.hidden {
          opacity: 0;
          pointer-events: none;
        }

        .success-ring {
          stroke-dasharray: 251;
          stroke-dashoffset: 251;
          animation: draw-ring 0.9s ease forwards;
        }

        .success-check {
          stroke-dasharray: 80;
          stroke-dashoffset: 80;
          animation: draw-check 0.55s 0.55s ease forwards;
        }

        @keyframes draw-ring {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes draw-check {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>

      {toast ? (
        <div
          className={`fixed right-4 top-24 z-50 rounded-2xl px-4 py-3 text-sm font-semibold shadow-[0_18px_40px_rgba(15,23,42,0.16)] ${
            toast.tone === "success"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {toast.message}
        </div>
      ) : null}

      {showSuccessOverlay && ticket ? (
        <div className={`success-overlay ${isOverlayFading ? "hidden" : ""}`}>
          <div className="text-center">
            <svg width="160" height="160" viewBox="0 0 120 120" fill="none" className="mx-auto">
              <circle
                className="success-ring"
                cx="60"
                cy="60"
                r="40"
                stroke="#22c55e"
                strokeWidth="6"
              />
              <path
                className="success-check"
                d="M42 61L55 74L81 48"
                stroke="#16a34a"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950">
              Payment Successful!
            </h1>
            <p className="mt-3 text-lg font-semibold text-emerald-700">
              Rs {ticket.fare.totalPayable} paid successfully
            </p>
          </div>
        </div>
      ) : null}

      {isLoading ? (
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-center rounded-[32px] border border-slate-200 bg-white px-6 py-20 text-center shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
          <Spinner />
          <h1 className="mt-6 text-3xl font-semibold tracking-tight">Loading your ticket</h1>
          <p className="mt-3 max-w-xl text-base text-slate-600">
            We&apos;re pulling the confirmed booking details for PNR {pnr}.
          </p>
        </div>
      ) : null}

      {!isLoading && error ? (
        <div className="mx-auto max-w-3xl rounded-[32px] border border-slate-200 bg-white px-6 py-16 text-center shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Ticket not available</h1>
          <p className="mt-4 text-base text-slate-600">{error}</p>
          <button
            type="button"
            onClick={() => router.push("/trains")}
            className="mt-8 inline-flex items-center justify-center rounded-2xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white"
          >
            Book Another Train
          </button>
        </div>
      ) : null}

      {!isLoading && !error && ticket ? (
        <div className="mx-auto max-w-6xl space-y-6">
          <section className="rounded-[36px] border border-white/80 bg-white/90 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur sm:p-8 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold tracking-[0.12em] text-white">
                    CS
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                      CognexiaSafar
                    </p>
                    <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
                      Confirmed Ticket
                    </h1>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                  <Check className="h-4 w-4" />
                  CONFIRMED
                </span>
              </div>
            </div>

            <div className="mt-8 rounded-[28px] border border-emerald-100 bg-emerald-50 px-6 py-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">
                PNR Number
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <p className="text-4xl font-black tracking-[0.14em] text-slate-950 sm:text-5xl">
                  {ticket.pnr}
                </p>
                <button
                  type="button"
                  onClick={handleCopyPnr}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-700"
                >
                  <Copy className="h-4 w-4" />
                  Copy PNR
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
                <div className="flex items-center gap-3">
                  <TrainFront className="h-10 w-10 rounded-2xl bg-blue-50 p-2 text-blue-700" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Journey Details
                    </p>
                    <p className="text-xl font-semibold text-slate-950">
                      {ticket.trainNumber} - {ticket.trainName}
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-[26px] bg-slate-50 p-5">
                  <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                    <div>
                      <p className="text-2xl font-semibold text-slate-950">{ticket.departureTime}</p>
                      <p className="mt-2 text-base font-medium text-slate-950">{ticket.from}</p>
                      <p className="mt-1 text-sm text-slate-500">{ticket.date}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-slate-500">{ticket.duration}</p>
                      <div className="mt-3 h-px w-24 bg-gradient-to-r from-sky-300 via-blue-500 to-emerald-400" />
                      <p className="mt-3 text-sm text-slate-500">Direct journey</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-2xl font-semibold text-slate-950">{ticket.arrivalTime}</p>
                      <p className="mt-2 text-base font-medium text-slate-950">{ticket.to}</p>
                      <p className="mt-1 text-sm text-slate-500">{ticket.date}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-slate-200 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Class</p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">{ticket.class}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Quota</p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">{ticket.quota}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Platform</p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">{ticket.platform}</p>
                  </div>
                </div>
              </section>

              <aside className="space-y-6">
                <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
                  <h2 className="text-xl font-semibold tracking-tight text-slate-950">Fare Summary</h2>
                  <div className="mt-5 space-y-3 text-sm text-slate-600">
                    <div className="flex items-center justify-between gap-4">
                      <span>Base fare per adult</span>
                      <span className="font-semibold text-slate-950">Rs {ticket.fare.baseFare}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span>Catering charge</span>
                      <span className="font-semibold text-slate-950">Rs {ticket.fare.cateringCharge}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span>Tax</span>
                      <span className="font-semibold text-slate-950">Rs {ticket.fare.tax}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span>Reservation charge</span>
                      <span className="font-semibold text-slate-950">Rs {ticket.fare.reservationCharge}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span>Superfast charge</span>
                      <span className="font-semibold text-slate-950">Rs {ticket.fare.superfastCharge}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span>Refund shield</span>
                      <span className="font-semibold text-slate-950">Rs {ticket.fare.refundShield}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-dashed border-slate-300 pt-4 text-base font-semibold text-emerald-700">
                      <span>TOTAL PAID</span>
                      <span>Rs {ticket.fare.totalPayable}</span>
                    </div>
                  </div>
                </section>

                <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
                  <h2 className="text-xl font-semibold tracking-tight text-slate-950">Payment Info</h2>
                  <div className="mt-5 space-y-4">
                    <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Payment ID</p>
                      <p className="mt-1 font-semibold text-slate-950">{ticket.paymentInfo.paymentId}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Payment Method</p>
                      <p className="mt-1 font-semibold text-slate-950">{ticket.paymentInfo.paymentMethod}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Paid On</p>
                      <p className="mt-1 font-semibold text-slate-950">{formatDateTime(ticket.paymentInfo.paidAt)}</p>
                    </div>
                    <div className="rounded-2xl bg-emerald-50 p-4 text-sm">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">Status</p>
                      <p className="mt-1 font-semibold text-emerald-700">{ticket.paymentInfo.status}</p>
                    </div>
                  </div>
                </section>
              </aside>
            </div>

            <section className="mt-6 rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Passenger Details</h2>
              <div className="mt-5 overflow-x-auto">
                <table className="min-w-full border-collapse overflow-hidden rounded-3xl border border-slate-200">
                  <thead>
                    <tr className="bg-slate-50 text-left text-sm text-slate-500">
                      <th className="border border-slate-200 px-4 py-4 font-semibold">No</th>
                      <th className="border border-slate-200 px-4 py-4 font-semibold">Name</th>
                      <th className="border border-slate-200 px-4 py-4 font-semibold">Age</th>
                      <th className="border border-slate-200 px-4 py-4 font-semibold">Gender</th>
                      <th className="border border-slate-200 px-4 py-4 font-semibold">Berth</th>
                      <th className="border border-slate-200 px-4 py-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ticket.passengers.map((passenger, index) => (
                      <tr key={`${ticket.pnr}-${passenger.name}-${index}`} className="text-sm text-slate-700">
                        <td className="border border-slate-200 px-4 py-4">{index + 1}</td>
                        <td className="border border-slate-200 px-4 py-4 font-medium text-slate-950">{passenger.name}</td>
                        <td className="border border-slate-200 px-4 py-4">{passenger.age || "--"}</td>
                        <td className="border border-slate-200 px-4 py-4">{passenger.gender || "--"}</td>
                        <td className="border border-slate-200 px-4 py-4">{passenger.berth || "--"}</td>
                        <td className="border border-slate-200 px-4 py-4 font-semibold text-emerald-600">{passenger.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
              <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
                <h2 className="text-xl font-semibold tracking-tight text-slate-950">Contact</h2>
                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                    <Mail className="mt-0.5 h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Ticket sent to</p>
                      <p className="mt-1 text-sm font-medium text-slate-950">{ticket.contact.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                    <Phone className="mt-0.5 h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Mobile</p>
                      <p className="mt-1 text-sm font-medium text-slate-950">{ticket.contact.mobile}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <CalendarDays className="h-5 w-5 text-emerald-600" />
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Journey Date</p>
                    <p className="mt-2 text-sm font-semibold text-slate-950">{ticket.date}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <TrainFront className="h-5 w-5 text-emerald-600" />
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Booked On</p>
                    <p className="mt-2 text-sm font-semibold text-slate-950">{formatDateTime(ticket.bookedAt)}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <Mail className="h-5 w-5 text-emerald-600" />
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Order ID</p>
                    <p className="mt-2 text-sm font-semibold text-slate-950">{ticket.paymentInfo.orderId}</p>
                  </div>
                </div>
              </div>
            </section>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <button
                type="button"
                onClick={handleDownloadTicket}
                disabled={isGeneratingPdf}
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-4 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(16,185,129,0.28)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isGeneratingPdf ? (
                  <>
                    <Spinner className="text-white" />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <Download className="h-5 w-5" />
                    Download Ticket PDF
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleSendEmail}
                disabled={isSendingEmail}
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSendingEmail ? (
                  <>
                    <Spinner />
                    Sending Email...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Email Ticket
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => router.push("/")}
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-slate-950"
              >
                <Home className="h-5 w-5" />
                Back to Home
              </button>
            </div>
          </section>

          <div
            aria-hidden="true"
            style={{
              position: "fixed",
              top: 0,
              left: "-10000px",
              opacity: 0,
              pointerEvents: "none",
            }}
          >
            <TicketPDF ref={ticketRef} ticket={ticket} />
          </div>
        </div>
      ) : null}
    </main>
  );
}
