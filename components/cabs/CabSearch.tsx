'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

type TripMode = 'one-way' | 'round-trip' | 'airport' | 'hourly'

const HOURLY_PACKAGES = [
  '1 hr · 10 kms',
  '2 hrs · 20 kms',
  '4 hrs · 40 kms',
  '8 hrs · 80 kms',
  '10 hrs · 100 kms',
  '12 hrs · 120 kms',
]

const TABS: { label: string; value: TripMode; badge?: boolean }[] = [
  { label: 'One-Way', value: 'one-way' },
  { label: 'Round-Trip', value: 'round-trip' },
  { label: 'Airport Transfers', value: 'airport' },
  { label: 'Hourly Rentals', value: 'hourly', badge: true },
]

function NewPill() {
  return (
    <span className="bg-amber-500 text-amber-950 text-[8px] font-bold px-1.5 py-0.5 rounded-md tracking-wider uppercase leading-none">
      New
    </span>
  )
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-[10px] font-semibold tracking-[1px] uppercase text-slate-400 mb-1 select-none">
      {children}
    </span>
  )
}

function SwapButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20
        w-8 h-8 rounded-full bg-white border border-slate-200
        shadow-sm flex items-center justify-center text-slate-400
        hover:border-blue-500 hover:text-blue-600 hover:shadow-md transition-all duration-200"
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path
          d="M1 3.5h10M1 3.5l2.5-2.5M1 3.5l2.5 2.5M11 8.5H1M11 8.5L8.5 6M11 8.5L8.5 11"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

function SearchButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex items-center gap-2 px-5 py-3 rounded-xl
        bg-blue-600 hover:bg-blue-700 active:scale-[.98]
        text-white text-[13px] font-semibold tracking-wide
        transition-all duration-200 shadow-sm hover:shadow-md
        disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap">
      Search
    </button>
  )
}

function FieldCard({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`bg-white border border-slate-200 rounded-xl px-4 py-3 hover:border-blue-400 transition-colors duration-150 cursor-pointer ${className}`}
    >
      {children}
    </div>
  )
}

function LocationInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? 'City or area'}
        className="w-full text-[15px] font-semibold text-slate-800 placeholder:text-slate-300
          placeholder:font-normal focus:outline-none bg-transparent leading-snug"
      />
    </div>
  )
}

function DateField({
  label,
  value,
  onChange,
  clearable,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  clearable?: boolean
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="flex items-center gap-1">
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="text-[15px] font-semibold text-slate-800 focus:outline-none bg-transparent w-full"
        />
        {clearable && value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-slate-300 hover:text-slate-500 transition-colors"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

function TimeField({
  label,
  value,
  onChange,
  muted,
  hint,
}: {
  label: string
  value: string
  onChange?: (v: string) => void
  muted?: boolean
  hint?: string
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      {muted ? (
        <span className="text-[15px] font-semibold text-slate-200">—</span>
      ) : (
        <>
          <input
            type="time"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            className="text-[15px] font-semibold text-slate-800 focus:outline-none bg-transparent w-full"
          />
          {hint && <p className="text-[10px] text-slate-400 italic mt-1 leading-tight">{hint}</p>}
        </>
      )}
    </div>
  )
}

function StopRow({
  index,
  value,
  onChange,
  onRemove,
}: {
  index: number
  value: string
  onChange: (v: string) => void
  onRemove: () => void
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-100
      hover:border-blue-100 transition-colors">
      <span className="text-[9px] font-bold tracking-[1px] uppercase text-slate-400 shrink-0 min-w-[40px]">
        Stop {index + 1}
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter city or area"
        className="flex-1 text-sm font-medium text-slate-700 placeholder:text-slate-300
          placeholder:font-normal focus:outline-none bg-transparent"
      />
      <button
        type="button"
        onClick={onRemove}
        className="w-5 h-5 rounded-full border border-slate-200 flex items-center justify-center
          text-slate-300 hover:border-red-300 hover:text-red-400 hover:bg-red-50 transition-all duration-150 shrink-0"
      >
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
          <path d="M1 1l6 6M7 1L1 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}

function AddStopButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 text-[13px] font-medium text-blue-600
        hover:text-blue-800 transition-colors group"
    >
      <span className="w-[22px] h-[22px] rounded-full border-[1.5px] border-blue-500 flex items-center justify-center
        group-hover:border-blue-700 group-hover:bg-blue-50 transition-all text-blue-500 text-base leading-none">
        +
      </span>
      Add More Stops
      <NewPill />
    </button>
  )
}

export default function CabSearch() {
  const router = useRouter()
  const [mode, setMode] = useState<TripMode>('one-way')
  const [pickup, setPickup] = useState('')
  const [drop, setDrop] = useState('')
  const [departure, setDeparture] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [pickupTime, setPickupTime] = useState('10:00')
  const [dropTime, setDropTime] = useState('21:45')
  const [stops, setStops] = useState<string[]>([])
  const [hourlyPackage, setHourlyPackage] = useState(HOURLY_PACKAGES[0])

  const addStop = () => setStops((s) => [...s, ''])
  const removeStop = (i: number) => setStops((s) => s.filter((_, idx) => idx !== i))
  const updateStop = (i: number, val: string) =>
    setStops((s) => s.map((v, idx) => (idx === i ? val : v)))
  const swap = () => {
    setPickup(drop)
    setDrop(pickup)
  }

  const handleSearch = () => {
    if (!pickup || !drop) {
      alert('Add pickup and drop location')
      return
    }
    if (pickup === drop) {
      alert('Do not enter pickup and drop location same')
      return
    }
    const params = new URLSearchParams({
      mode,
      from: pickup,
      to: drop,
      date: departure,
      returnDate,
      time: pickupTime,
      dropTime,
      package: hourlyPackage,
      stops: stops.join(','),
    })
    router.push(`/cabs/search?${params.toString()}`)
  }

  const StopsSection =
    stops.length > 0 ? (
      <div className="flex flex-col gap-2 mt-3">
        {stops.map((stop, i) => (
          <StopRow
            key={i}
            index={i}
            value={stop}
            onChange={(v) => updateStop(i, v)}
            onRemove={() => removeStop(i)}
          />
        ))}
      </div>
    ) : null

  return (
    <div className="w-full font-sans">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/60 overflow-hidden">

        {/* Pill Tab Header */}
        <div className="flex items-center gap-2 px-4 pt-4 pb-0">
          {TABS.map((tab) => {
            const active = mode === tab.value
            return (
              <button
                key={tab.value}
                onClick={() => setMode(tab.value)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-[13px] font-semibold
                  border select-none transition-all duration-200 whitespace-nowrap
                  ${
                    active
                      ? 'bg-blue-100 border-blue-200 text-blue-600'
                      : 'bg-white border-slate-200 text-slate-500 hover:border-blue-200 hover:text-blue-500'
                  }`}
              >
                {tab.label}
                {tab.badge && <NewPill />}
              </button>
            )
          })}
        </div>

        <div className="border-t border-slate-100 mt-4" />

        <div className="overflow-hidden">

          {/* ONE-WAY */}
          {mode === 'one-way' && (
            <div className="p-4 flex flex-col gap-3">
              <div className="flex items-stretch gap-3">
                <div className="flex flex-[2.5] items-stretch gap-3 relative">
                  <FieldCard className="flex-1">
                    <LocationInput label="From" value={pickup} onChange={setPickup} placeholder="Mumbai" />
                  </FieldCard>
                  <SwapButton onClick={swap} />
                  <FieldCard className="flex-1">
                    <LocationInput label="To" value={drop} onChange={setDrop} placeholder="Pune" />
                  </FieldCard>
                </div>
                <FieldCard className="flex-1">
                  <DateField label="Departure" value={departure} onChange={setDeparture} />
                </FieldCard>
                <FieldCard className="flex-1">
                  <DateField label="Return" value={returnDate} onChange={setReturnDate} />
                </FieldCard>
                <FieldCard className="flex-1">
                  <TimeField label="Pickup Time" value={pickupTime} onChange={setPickupTime} />
                </FieldCard>
                <FieldCard className="flex-1">
                  <TimeField label="Drop Time" value={dropTime} onChange={setDropTime} />
                </FieldCard>
              </div>

              {StopsSection}

              <div className="flex items-center justify-between pt-1">
                <AddStopButton onClick={addStop} />
                <SearchButton onClick={handleSearch} />
              </div>
            </div>
          )}

          {/* ROUND-TRIP */}
          {mode === 'round-trip' && (
            <div className="p-4 flex flex-col gap-3">
              <div className="flex items-stretch gap-3">
                <div className="flex flex-[2.5] items-stretch gap-3 relative">
                  <FieldCard className="flex-1">
                    <LocationInput label="From" value={pickup} onChange={setPickup} placeholder="Mumbai" />
                  </FieldCard>
                  <SwapButton onClick={swap} />
                  <FieldCard className="flex-1">
                    <LocationInput label="To" value={drop} onChange={setDrop} placeholder="Goa" />
                  </FieldCard>
                </div>
                <FieldCard className="flex-1">
                  <DateField label="Departure" value={departure} onChange={setDeparture} />
                </FieldCard>
                <FieldCard className="flex-1">
                  <DateField label="Return" value={returnDate} onChange={setReturnDate} clearable />
                </FieldCard>
                <FieldCard className="flex-1">
                  <TimeField label="Pickup Time" value={pickupTime} onChange={setPickupTime} />
                </FieldCard>
                <FieldCard className="flex-1">
                  <TimeField label="Drop Time" value="" muted />
                </FieldCard>
              </div>

              {StopsSection}

              <div className="flex items-center justify-between pt-1">
                <AddStopButton onClick={addStop} />
                <SearchButton onClick={handleSearch} />
              </div>
            </div>
          )}

          {/* AIRPORT */}
          {mode === 'airport' && (
            <div className="p-4 flex flex-col gap-3">
              <div className="flex items-stretch gap-3">
                <FieldCard className="flex-[1.5]">
                  <LocationInput label="From" value={pickup} onChange={setPickup} placeholder="Pick up location" />
                </FieldCard>
                <FieldCard className="flex-[1.5] border-blue-200 bg-blue-50/40">
                  <LocationInput label="To" value={drop} onChange={setDrop} placeholder="Airport / Drop location" />
                </FieldCard>
                <FieldCard className="flex-1">
                  <DateField label="Date" value={departure} onChange={setDeparture} />
                </FieldCard>
                <FieldCard className="flex-1">
                  <TimeField
                    label="Pickup Time"
                    value={pickupTime}
                    onChange={setPickupTime}
                    hint="as per journey city timezone"
                  />
                </FieldCard>
              </div>
              <div className="flex justify-end pt-1">
                <SearchButton onClick={handleSearch} disabled={!pickup || !drop} />
              </div>
            </div>
          )}

          {/* HOURLY */}
          {mode === 'hourly' && (
            <div className="p-4 flex flex-col gap-3">
              <div className="flex items-stretch gap-3">
                <FieldCard className="flex-[2]">
                  <LocationInput
                    label="Pickup Location"
                    value={pickup}
                    onChange={setPickup}
                    placeholder="Bangalore"
                  />
                </FieldCard>
                <FieldCard className="flex-1">
                  <DateField label="Pickup Date" value={departure} onChange={setDeparture} />
                </FieldCard>
                <FieldCard className="flex-1">
                  <TimeField label="Pickup Time" value={pickupTime} onChange={setPickupTime} />
                </FieldCard>
                <FieldCard className="flex-[1.4]">
                  <FieldLabel>Package</FieldLabel>
                  <div className="relative">
                    <select
                      value={hourlyPackage}
                      onChange={(e) => setHourlyPackage(e.target.value)}
                      className="text-[15px] font-semibold text-slate-800 focus:outline-none bg-transparent
                        w-full cursor-pointer appearance-none pr-5"
                    >
                      {HOURLY_PACKAGES.map((pkg) => (
                        <option key={pkg} value={pkg}>{pkg}</option>
                      ))}
                    </select>
                    <svg
                      className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                      width="12" height="12" viewBox="0 0 12 12" fill="none"
                    >
                      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </FieldCard>
              </div>
              <div className="flex justify-end pt-1">
                <SearchButton onClick={handleSearch} disabled={!pickup} />
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}