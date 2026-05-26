import TrainSearchForm from "@/components/trains/TrainSearchForm";
import PromoSections from "@/components/promoadd/PromoSection";
import DealsOffers from "@/components/home/DealsOffers ";

export const metadata = {
  title: "Book Train Tickets | CognexiaSafar",
  description:
    "Search, compare and book Indian train tickets. Real-time availability, fare options and seamless IRCTC integration.",
};

export default function TrainsPage() {
  return (
    <>
      <section className="bg-[#f4f6f9] px-4 pb-12 pt-3">
        <div
          className="relative mx-auto flex min-h-[280px] w-full max-w-[1240px] items-center justify-center overflow-hidden rounded-[28px] bg-cover bg-center px-4 pb-16 text-center sm:min-h-[280px]"
          style={{ backgroundImage: "url('/media/trains/trains-banner.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/55" />
          <h1 className="relative z-10 text-3xl font-bold text-white sm:text-[34px]">
            Travel by train, travel smart.
          </h1>
        </div>

        <div className="relative z-10 mx-auto -mt-16 w-full max-w-[864px] sm:-mt-16">
          <TrainSearchForm />
        </div>
      </section>

      <DealsOffers defaultCategory="train" />
      <PromoSections type="Train" />
    </>
  );
}
