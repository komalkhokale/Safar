// components/trains/index.ts
// Barrel export — import anything from "@/components/trains"

// Constants & types
export * from "./constants";

// Helpers & types
export * from "./helpers";

// UI components
export { default as TrainHero } from "./TrainHero";
export { default as TrainSearchForm, BookingTabsStrip } from "./TrainSearchForm";
export { default as TrainOffers } from "./OffersSection";
export { default as TrainDetailHeader } from "./TrainDetailHeader";
export { default as RefundShield } from "./RefundShield";
export { default as TravellerSection } from "./TravellerSection";
export type { TravellerForm } from "./TravellerSection";
export { default as IrctcSection } from "./IrctcSection";
export { default as OffersSection } from "./OffersSection";
export { default as BookingSidebar } from "./BookingSidebar";
export { default as TrainResultsClient } from "./TrainResultsClient";
export { default as TrainDetailClient } from "./TrainDetailClient";
