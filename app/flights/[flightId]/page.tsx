import PlaceholderPage from "@/components/ui/PlaceholderPage";

export default async function FlightDetailPage({ params }: { params: Promise<{ flightId: string }> }) {
  const { flightId } = await params;

  return (
    <PlaceholderPage
      title={`Flight ${flightId}`}
      description="This flight detail route now builds correctly and is ready for real itinerary data."
      primaryHref="/flights"
      primaryLabel="Back to flights"
    />
  );
}
