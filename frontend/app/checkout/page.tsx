import { Suspense } from "react";
import BookingSteps from "@/components/checkout/BookingSteps";
import ConfirmCard from "@/components/checkout/ConfirmCard";
import OrderSummary from "@/components/checkout/OrderSummary";
import PaymentForm from "@/components/checkout/PaymentForm";
import PromoCode from "@/components/checkout/PromoCode";

function CheckoutContent() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <BookingSteps />
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-6">
            <PaymentForm />
            <ConfirmCard />
          </div>
          <div className="space-y-6">
            <OrderSummary />
            <PromoCode />
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckoutFallback() {
  return <div className="min-h-screen bg-gray-50 px-4 py-8" />;
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<CheckoutFallback />}>
      <CheckoutContent />
    </Suspense>
  );
}
