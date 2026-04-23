import PlaceholderPage from "@/components/ui/PlaceholderPage";

export default async function TrainDetailPage({ params }: { params: Promise<{ trainId: string }> }) {
  const { trainId } = await params;

  return (
    <PlaceholderPage
      title={`Train ${trainId}`}
      description="This train detail route now builds correctly and is ready for live schedule and fare data."
      primaryHref="/trains"
      primaryLabel="Back to trains"
    />
  );
}
