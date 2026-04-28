'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import TripsterHero from '@/components/layout/TripsterHero';
import DealsOffers from "@/components/home/DealsOffers ";
import PromoSections from '@/components/promoadd/PromoSection';
import Flightsearch from '@/components/flight/FlightSearch';

const popularCities = [
  'Mumbai','Delhi','Bangalore','Pune','Hyderabad','Kolkata',
  'Goa','Chennai','Jaipur','Ahmedabad','Chandigarh','Dehradun',
]

function getTodayDateValue() {
  const today = new Date()
  const timezoneAdjusted = new Date(
    today.getTime() - today.getTimezoneOffset() * 60 * 1000
  )
  return timezoneAdjusted.toISOString().slice(0, 10)
}

const defaultForm = {
  from: 'Mumbai',
  to: 'Pune',
  date: getTodayDateValue(),
  time: '10:00',
  stop: '',
  tripType: '1 Guest', // ✅ FIXED
}

function SwapIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 20 20">
      <path d="M4 7h10M14 7l-2.6-2.6M14 7l-2.6 2.6M16 13H6M6 13l2.6-2.6M6 13l2.6 2.6"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function SearchArrowIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24">
      <path d="M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
      <path d="m13 6 6 6-6 6" stroke="currentColor" strokeWidth="2.2"/>
    </svg>
  )
}

function HomeLocationPanel({ label, query, options, onQueryChange, onSelect }) {
  return (
    <div className="absolute left-0 top-full z-30 mt-2 w-full rounded-xl border bg-white shadow-lg">
      <div className="p-3 border-b">
        <input
          autoFocus
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={label}
          className="w-full outline-none"
        />
      </div>

      <div className="p-3 text-xs text-gray-400">Popular Cities</div>

      <div className="max-h-60 overflow-y-auto">
        {options.length ? options.map((city) => (
          <button
            key={city}
            onClick={() => onSelect(city)}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
          >
            {city}
          </button>
        )) : (
          <div className="p-4 text-sm text-gray-500">No results</div>
        )}
      </div>
    </div>
  )
}

export default function HomePage() {
  const router = useRouter()
  const searchRef = useRef(null)

  const [form, setForm] = useState(defaultForm)
  const [activePanel, setActivePanel] = useState(null)

  const [query, setQuery] = useState({
    from: defaultForm.from,
    to: defaultForm.to,
  })

  useEffect(() => {
    function close(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setActivePanel(null)
      }
    }

    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function swap() {
    setForm((prev) => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }))
  }

  function search() {
    if (!form.from || !form.to) return
    if (form.from === form.to) {
      alert('Pickup & destination same nahi chalnar')
      return
    }

    const params = new URLSearchParams({
      from: form.from,
      to: form.to,
      date: form.date,
      time: form.time,
      tripType: form.tripType,
    })

    if (form.stop) params.set('stop', form.stop)

    router.push(`/search?${params.toString()}`)
  }

  function select(field, value) {
    update(field, value)
    setQuery((q) => ({ ...q, [field]: value }))
    setActivePanel(null)
  }

  const fromOptions = popularCities.filter(c =>
    c.toLowerCase().includes(query.from.toLowerCase())
  )

  const toOptions = popularCities.filter(c =>
    c.toLowerCase().includes(query.to.toLowerCase())
  )

  return (
  
  <>
   <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div
        ref={searchRef}
        className="bg-white p-4 rounded-full shadow-lg w-full max-w-4xl grid lg:grid-cols-5 gap-2"
      >

        {/* FROM / TO */}
        <div className="relative col-span-2">
          <button onClick={() => setActivePanel('from')} className="w-full text-left">
            <div className="font-semibold">{form.from}</div>
            <div className="text-sm text-gray-400">Pickup</div>
          </button>

          <button onClick={() => setActivePanel('to')} className="w-full text-left mt-2">
            <div className="font-semibold">{form.to}</div>
            <div className="text-sm text-gray-400">Destination</div>
          </button>

          <button onClick={swap} className="absolute right-2 top-1/2 -translate-y-1/2">
            <SwapIcon />
          </button>

          {activePanel === 'from' && (
            <HomeLocationPanel
              label="From"
              query={query.from}
              options={fromOptions}
              onQueryChange={(v) => setQuery(q => ({ ...q, from: v }))}
              onSelect={(v) => select('from', v)}
            />
          )}

          {activePanel === 'to' && (
            <HomeLocationPanel
              label="To"
              query={query.to}
              options={toOptions}
              onQueryChange={(v) => setQuery(q => ({ ...q, to: v }))}
              onSelect={(v) => select('to', v)}
            />
          )}
        </div>

        {/* DATE */}
        <div>
          <div className="text-xs font-bold">Date</div>
          <input
            type="date"
            value={form.date}
            onChange={(e) => update('date', e.target.value)}
            className="w-full"
          />
        </div>

        {/* TIME */}
        <div>
          <div className="text-xs font-bold">Time</div>
          <input
            type="time"
            value={form.time}
            onChange={(e) => update('time', e.target.value)}
            className="w-full"
          />
        </div>

        {/* SEARCH */}
        <button
          onClick={search}
          className="bg-blue-600 text-white rounded-full flex items-center justify-center"
        >
          <SearchArrowIcon />
        </button>

      </div>
    </div>
  
          <div>

            <div className="relative">
                    <TripsterHero
                      title="Travel by Cabs, travel smart"
                      backgroundImage="./media/flights/flight-banner.jpg"
                    />
                   
            </div>
                  <DealsOffers defaultCategory="cabs"/>
                   <PromoSections type="Cab" />
          </div>

  </>
      
  )
}