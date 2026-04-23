
import PlaceholderPage from "@/components/ui/PlaceholderPage";

import React from 'react'
import TripsterHero from "@/components/layout/TripsterHero";
function page() {
  return (
    <>
     <PlaceholderPage
      title="Train search"
      description="This train route now has a valid page export and can be expanded into the real booking flow."
      primaryHref="/"
      primaryLabel="Back home"
    />
<TripsterHero
  title="Travel by bus, travel smart"
  subtitle="Comfortable rides across hundreds of routes"
  backgroundImage="/images/bus-bg.jpg"
/>
    </>
  )
}

export default page

