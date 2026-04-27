'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  BenefitsBar,
  CabCard,
  Header,
  PromotionBanner,
  Sidebar,
} from '../../components/Shared'
import { cabs } from '../../data/cabs'

function getTodayDateValue() {
  const today = new Date()
  const timezoneAdjusted = new Date(today.getTime() - today.getTimezoneOffset() * 60 * 1000)
  return timezoneAdjusted.toISOString().slice(0, 10)
}

const defaultForm = {
  tripType: 'Outstation One-Way',
  from: 'Delhi',
  to: 'Agra',
  date: getTodayDateValue(),
  time: '08:30',
  stop: '',
}

const openSectionDefaults = {
  fuel: true,
  seating: true,
  category: true,
}

function getFormFromSearchParams(searchParams) {
  return {
    tripType: searchParams.get('tripType') || defaultForm.tripType,
    from: searchParams.get('from') || defaultForm.from,
    to: searchParams.get('to') || defaultForm.to,
    date: searchParams.get('date') || defaultForm.date,
    time: searchParams.get('time') || defaultForm.time,
    stop: searchParams.get('stop') || defaultForm.stop,
  }
}

function getFilterSections(items) {
  const groups = [
    { key: 'fuel', title: 'Fuel Type', values: items.map((cab) => cab.fuel) },
    { key: 'seating', title: 'Seating Capacity', values: items.map((cab) => `${cab.seats} Seats`) },
    { key: 'category', title: 'Cab Category', values: items.map((cab) => cab.category) },
  ]

  return groups.map((group) => {
    const counts = group.values.reduce((accumulator, value) => {
      accumulator[value] = (accumulator[value] ?? 0) + 1
      return accumulator
    }, {})

    return {
      key: group.key,
      title: group.title,
      items: Object.entries(counts).map(([label, count]) => ({ label, count })),
    }
  })
}

function SearchPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [form, setForm] = useState(() => getFormFromSearchParams(searchParams))
  const [selectedFilters, setSelectedFilters] = useState({
    fuel: [],
    seating: [],
    category: [],
  })
  const [openSections, setOpenSections] = useState(openSectionDefaults)
  const [isPending, setIsPending] = useState(false)

  const sections = getFilterSections(cabs)

  const filteredCabs = cabs.filter((cab) => {
    const matchesFuel =
      selectedFilters.fuel.length === 0 || selectedFilters.fuel.includes(cab.fuel)
    const matchesSeating =
      selectedFilters.seating.length === 0 ||
      selectedFilters.seating.includes(`${cab.seats} Seats`)
    const matchesCategory =
      selectedFilters.category.length === 0 ||
      selectedFilters.category.includes(cab.category)

    return matchesFuel && matchesSeating && matchesCategory
  })

  function handleFieldChange(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSwapLocations() {
    setForm((current) => ({ ...current, from: current.to, to: current.from }))
  }

  function handleToggleStop() {
    setForm((current) => ({
      ...current,
      stop: current.stop ? '' : 'Mathura',
    }))
  }

  function handleSearch() {
    setIsPending(true)

    const params = new URLSearchParams({
      tripType: form.tripType,
      from: form.from,
      to: form.to,
      date: form.date,
      time: form.time,
    })

    if (form.stop) {
      params.set('stop', form.stop)
    }

    window.setTimeout(() => {
      router.replace(`/search?${params.toString()}`)
      setIsPending(false)
    }, 300)
  }

  function handleToggleSection(sectionKey) {
    setOpenSections((current) => ({
      ...current,
      [sectionKey]: !current[sectionKey],
    }))
  }

  function handleToggleFilter(sectionKey, value) {
    setSelectedFilters((current) => {
      const activeValues = current[sectionKey]
      const nextValues = activeValues.includes(value)
        ? activeValues.filter((item) => item !== value)
        : [...activeValues, value]

      return {
        ...current,
        [sectionKey]: nextValues,
      }
    })
  }

  function handleClearSection(sectionKey) {
    setSelectedFilters((current) => ({
      ...current,
      [sectionKey]: [],
    }))
  }

  function handleClearAll() {
    setSelectedFilters({
      fuel: [],
      seating: [],
      category: [],
    })
  }

  const routeSummary = `${form.from} to ${form.to} on ${form.date} at ${form.time}${
    form.stop ? ` via ${form.stop}` : ''
  }`
  const activeFilterCount = Object.values(selectedFilters).reduce(
    (total, items) => total + items.length,
    0
  )
  const lowestFare =
    filteredCabs.length > 0
      ? Math.min(...filteredCabs.map((cab) => cab.price + cab.taxes))
      : null

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f2f9ff_0%,#f8fbff_24%,#f4f8fb_100%)]">
      <Header
        form={form}
        onFieldChange={handleFieldChange}
        onSearch={handleSearch}
        onSwapLocations={handleSwapLocations}
        onToggleStop={handleToggleStop}
        isPending={isPending}
      />

      <main className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <BenefitsBar routeSummary={routeSummary} />

        <div className="grid gap-5 xl:grid-cols-[300px_minmax(0,1fr)]">
          <Sidebar
            sections={sections}
            openSections={openSections}
            selectedFilters={selectedFilters}
            onToggleSection={handleToggleSection}
            onToggleFilter={handleToggleFilter}
            onClearSection={handleClearSection}
            onClearAll={handleClearAll}
          />

          <section className="space-y-6">
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
              <div className="rounded-[28px] border border-[#cfe6f7] bg-[linear-gradient(180deg,#ffffff_0%,#eef8ff_100%)] px-6 py-6 text-[#12344a] shadow-[0_18px_50px_rgba(21,89,143,0.08)]">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1486d9]">
                  Booking overview
                </p>
                <h1 className="mt-2 text-[28px] font-bold leading-tight">
                  {filteredCabs.length} cabs ready for {form.from} to {form.to}
                </h1>
                

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-[20px] border border-[#dcebf6] bg-white px-4 py-3">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1486d9]">
                      Route
                    </p>
                    <p className="mt-2 text-[16px] font-semibold text-[#12344a]">
                      {form.from} to {form.to}
                    </p>
                  </div>
                  <div className="rounded-[20px] border border-[#dcebf6] bg-white px-4 py-3">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1486d9]">
                      Active filters
                    </p>
                    <p className="mt-2 text-[16px] font-semibold text-[#12344a]">
                      {activeFilterCount > 0 ? activeFilterCount : 'None'}
                    </p>
                  </div>
                  <div className="rounded-[20px] border border-[#dcebf6] bg-white px-4 py-3">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1486d9]">
                      Lowest fare
                    </p>
                    <p className="mt-2 text-[16px] font-semibold text-[#12344a]">
                      {lowestFare ? `Rs ${lowestFare.toLocaleString('en-IN')}` : 'Unavailable'}
                    </p>
                  </div>
                </div>
              </div>

              <PromotionBanner />
            </div>



            {filteredCabs.length > 0 ? (
              filteredCabs.map((cab) => (
                <CabCard
                  key={cab.id}
                  cab={cab}
                  href={{
                    pathname: `/cab/${cab.id}`,
                    query: {
                      tripType: form.tripType,
                      from: form.from,
                      to: form.to,
                      date: form.date,
                      time: form.time,
                      ...(form.stop ? { stop: form.stop } : {}),
                    },
                  }}
                />
              ))
            ) : (
              <div className="rounded-[24px] bg-white p-6 text-center shadow-sm ring-1 ring-black/5">
                <h2 className="text-[22px] font-bold text-[#121926]">No cabs match these filters</h2>
                <p className="mt-2 text-[#5b6472]">
                  Clear the active filters to view all rides on this route.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

    
    </div>
  )
}

function SearchPageFallback() {
  return <div className="min-h-screen bg-[#f4f5f7]" />
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchPageFallback />}>
      <SearchPageContent />
    </Suspense>
  )
}
