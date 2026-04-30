// 'use client'

// import { useState } from "react";
// import { useRouter } from "next/navigation"; 

// export default function CabSearch() {
//   const router = useRouter()  

//   const [pickup, setPickup] = useState("");
//   const [drop, setDrop] = useState("");
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");

//   const handleSearch = () => {
   
//     if (!pickup || !drop) return;
//     if (pickup === drop) {
//       alert("Pickup & destination same nahi chalnar");
//       return;
//     }

//     // URLSearchParams बनवा
//     const params = new URLSearchParams({
//       from: pickup,
//       to: drop,
//       date,
//       time,
//     });

//     // Redirect
//     router.push(`/search?${params.toString()}`);
//   };

//   return (
//     <div className="bg-white rounded-2xl border border-gray-200 px-6 py-5">
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">

//         {/* Pickup */}
//         <div>
//           <label className="block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1.5">
//             Pickup
//           </label>
//           <div className="relative">
//             <span className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-emerald-500 rounded-full" />
//             <input
//               type="text"
//               value={pickup}
//               onChange={(e) => setPickup(e.target.value)}
//               placeholder="Enter pickup location"
//               className="w-full pl-7 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
//             />
//           </div>
//         </div>

//         {/* Drop */}
//         <div>
//           <label className="block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1.5">
//             Drop
//           </label>
//           <div className="relative">
//             <span className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-orange-500 rounded-sm" />
//             <input
//               type="text"
//               value={drop}
//               onChange={(e) => setDrop(e.target.value)}
//               placeholder="Enter drop location"
//               className="w-full pl-7 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
//             />
//           </div>
//         </div>

//         {/* Date */}
//         <div>
//           <label className="block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1.5">
//             Date
//           </label>
//           <input
//             type="date"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
//           />
//         </div>

//         {/* Time */}
//         <div>
//           <label className="block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1.5">
//             Time
//           </label>
//           <input
//             type="time"
//             value={time}
//             onChange={(e) => setTime(e.target.value)}
//             className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
//           />
//         </div>

//         {/* Button */}
//         <div className="md:col-span-4 lg:col-span-1">
//           <button
//             onClick={handleSearch}
//             className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2 px-5 rounded-lg transition-colors"
//           >
//             Search Cabs
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

'use client'


import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, CalendarDays, Clock } from "lucide-react";

export default function CabSearch() {
  const router = useRouter();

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


  const handleSearch = () => {
    if (!pickup || !drop) return;

    if (pickup === drop) {
      alert("Pickup & destination same nahi chalnar");
      return;
    }

    const params = new URLSearchParams({
      from: pickup,
      to: drop,
      date,
      time,
    });

    router.push(`/search?${params.toString()}`);
  };

const MODES: { label: string; value: TripMode; badge?: boolean }[] = [
  { label: 'One-Way', value: 'one-way' },
  { label: 'Round-Trip', value: 'round-trip' },
  { label: 'Airport', value: 'airport' },
  { label: 'Hourly', value: 'hourly', badge: true },
]

const TABS: { label: string; value: TripMode; badge?: boolean }[] = [
  { label: 'Outstation One-Way', value: 'one-way' },
  { label: 'Outstation Round-Trip', value: 'round-trip' },
  { label: 'Airport Transfers', value: 'airport' },
  { label: 'Hourly Rentals', value: 'hourly', badge: true },
]



function NewPill() {
  return (

    <div className="bg-white shadow-xl rounded-2xl p-6 border border-gray-200 w-4xl">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">

        {/* Pickup */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-600">Pickup</label>
          <div className="flex items-center gap-3 border border-gray-300 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 transition">
            <MapPin size={18} className="text-blue-500" />
            <input
              type="text"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder="Enter pickup"
              className="w-full outline-none text-base"
            />
          </div>
        </div>

        {/* Drop */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-600">Drop</label>
          <div className="flex items-center gap-3 border border-gray-300 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 transition">
            <MapPin size={18} className="text-blue-500" />
            <input
              type="text"
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              placeholder="Enter destination"
              className="w-full outline-none text-base"
            />
          </div>
        </div>

        {/* Date */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-600">Date</label>

          <div className="flex items-center border border-gray-300 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full outline-none text-base bg-transparent appearance-none"
            />

          </div>
        </div>

        {/* Time */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-600">Time</label>
          <div className="flex items-center gap-3 border border-gray-300 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full outline-none text-base"
            />
          </div>
        </div>

        {/* Button */}
        <div className="flex items-end">
          <button
            onClick={handleSearch}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold py-3 rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            Search Ride
          </button>
        </div>


    <span className="bg-amber-500 text-amber-950 text-[8px] font-bold px-1.5 py-0.5 rounded-md tracking-wider uppercase leading-none">
      New
    </span>
  )
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-[9px] font-semibold tracking-[2px] uppercase text-slate-400 mb-1.5 select-none">
      {children}
    </span>
  )
}

function Dot({ color }: { color: 'blue' | 'orange' | 'green' | 'purple' }) {
  const map = {
    blue: 'bg-blue-600',
    orange: 'bg-orange-400',
    green: 'bg-emerald-500',
    purple: 'bg-purple-500',
  }
  return <span className={`inline-block w-[7px] h-[7px] rounded-full shrink-0 ${map[color]}`} />
}

function SwapButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute right-[-15px] top-1/2 -translate-y-1/2 z-10
        w-[30px] h-[30px] rounded-full bg-white border border-slate-200
        shadow-sm flex items-center justify-center text-slate-400
        hover:border-blue-500 hover:text-blue-600 hover:shadow-md transition-all duration-200"
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path
          d="M1 3.5h10M1 3.5l2.5-2.5M1 3.5l2.5 2.5M11 8.5H1M11 8.5L8.5 6M11 8.5L8.5 11"
          stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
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
      className="flex items-center gap-2 px-9 py-3 rounded-xl
        bg-[#0E1E35] hover:bg-blue-700 active:scale-[.98]
        text-white text-[11px] font-semibold tracking-[1.5px] uppercase
        transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-blue-900/20
        disabled:opacity-40 disabled:cursor-not-allowed"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="6" cy="6" r="4.5" stroke="white" strokeWidth="1.3" />
        <path d="M10 10l2.5 2.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      Search Cabs
    </button>
  )
}

function Field({
  children,
  wide,
  narrow,
  highlight,
}: {
  children: React.ReactNode
  wide?: boolean
  narrow?: boolean
  highlight?: boolean
}) {
  return (
    <div
      className={`
        px-6 py-[22px] border-r border-slate-100 last:border-r-0
        hover:bg-slate-50/80 transition-colors duration-150 cursor-pointer
        ${wide ? 'flex-[1.4]' : narrow ? 'flex-[0.7]' : 'flex-1'}
        ${highlight ? 'bg-blue-50/60' : ''}
      `}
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
  dot,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  dot: 'blue' | 'orange' | 'green' | 'purple'
}) {
  return (
    <div>
      <FieldLabel>
        <span className="inline-flex items-center gap-1.5">
          <Dot color={dot} />
          {label}
        </span>
      </FieldLabel>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? 'City or area'}
        className="w-full text-[17px] font-medium text-slate-800 placeholder:text-slate-200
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
          className="text-[17px] font-medium text-slate-800 focus:outline-none bg-transparent w-full"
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
        <span className="text-[17px] font-medium text-slate-200">—</span>
      ) : (
        <>
          <input
            type="time"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            className="text-[17px] font-medium text-slate-800 focus:outline-none bg-transparent w-full"
          />
          {hint && <p className="text-[10px] text-slate-300 italic mt-1 leading-tight">{hint}</p>}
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

function Footer({
  onSearch,
  onAddStop,
  centered,
  disabled,
}: {
  onSearch: () => void
  onAddStop?: () => void
  centered?: boolean
  disabled?: boolean
}) {
  return (
    <div className={`px-6 py-4 flex items-center border-t border-slate-100 bg-slate-50/60
      ${centered ? 'justify-end' : 'justify-between'}`}>
      {!centered && onAddStop && <AddStopButton onClick={onAddStop} />}
      <SearchButton onClick={onSearch} disabled={disabled} />
    </div>
  )
}

/* ══════════════════════════════════════
   MAIN EXPORT
══════════════════════════════════════ */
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
  const swap = () => { setPickup(drop); setDrop(pickup) }

  const handleSearch = () => {
    const params = new URLSearchParams({
      mode, from: pickup, to: drop,
      date: departure, returnDate,
      time: pickupTime, dropTime,
      package: hourlyPackage,
      stops: stops.join(','),
    })
    router.push(`/search?${params.toString()}`)
  }

  const StopsSection = stops.length > 0 ? (
    <div className="px-6 pb-3 flex flex-col gap-2">
      {stops.map((stop, i) => (
        <StopRow
          key={i} index={i} value={stop}
          onChange={(v) => updateStop(i, v)}
          onRemove={() => removeStop(i)}
        />
      ))}
    </div>
  ) : null

  return (
    <div className="w-full font-sans">

   
      <div className="relative bg-[#0E1E35] rounded-t-2xl px-9 pt-9 pb-0 overflow-hidden">

       
        <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full border border-amber-500/10 pointer-events-none" />
        <div className="absolute top-5 right-5 w-36 h-36 rounded-full border border-amber-500/[0.06] pointer-events-none" />

        <div className="relative z-10 flex items-end gap-0.5">
          {TABS.map((tab) => {
            const active = mode === tab.value
            return (
              <button
                key={tab.value}
                onClick={() => setMode(tab.value)}
                className={`flex items-center gap-2 px-5 py-2.5 text-[11px] font-medium tracking-[0.5px]
                  uppercase rounded-t-[10px] border select-none transition-all duration-200
                  ${active
                    ? 'bg-white border-slate-200 border-b-white text-slate-800 -mb-px pb-3 z-10 shadow-[0_-2px_10px_rgba(0,0,0,0.06)]'
                    : 'bg-transparent border-transparent text-white/40 hover:text-white/70'
                  }`}
              >
                {tab.label}
                {tab.badge && <NewPill />}
              </button>
            )
          })}
        </div>
      </div>

     
      <div className="bg-white rounded-b-2xl border border-slate-200 border-t-0 shadow-xl shadow-slate-200/60 overflow-hidden">

        {/* ONE-WAY */}
        {mode === 'one-way' && (
          <>
            <div className="flex items-stretch divide-x divide-slate-100">
              <div className="flex flex-[2.8] relative">
                <Field wide>
                  <LocationInput label="From" value={pickup} onChange={setPickup} placeholder="Mumbai" dot="blue" />
                </Field>
                <SwapButton onClick={swap} />
                <Field wide>
                  <LocationInput label="To" value={drop} onChange={setDrop} placeholder="Pune" dot="orange" />
                </Field>
              </div>
              <Field narrow>
                <DateField label="Departure" value={departure} onChange={setDeparture} />
              </Field>
              <Field narrow>
                <DateField label="Return" value={returnDate} onChange={setReturnDate} />
              </Field>
              <Field narrow>
                <TimeField label="Pickup Time" value={pickupTime} onChange={setPickupTime} />
              </Field>
              <Field narrow>
                <TimeField label="Drop Time" value={dropTime} onChange={setDropTime} />
              </Field>
            </div>
            {StopsSection}
            <Footer onSearch={handleSearch} onAddStop={addStop} />
          </>
        )}

        {/* ROUND-TRIP */}
        {mode === 'round-trip' && (
          <>
            <div className="flex items-stretch divide-x divide-slate-100">
              <div className="flex flex-[2.8] relative">
                <Field wide>
                  <LocationInput label="From" value={pickup} onChange={setPickup} placeholder="Mumbai" dot="blue" />
                </Field>
                <SwapButton onClick={swap} />
                <Field wide>
                  <LocationInput label="To" value={drop} onChange={setDrop} placeholder="Goa" dot="orange" />
                </Field>
              </div>
              <Field narrow>
                <DateField label="Departure" value={departure} onChange={setDeparture} />
              </Field>
              <Field narrow>
                <DateField label="Return" value={returnDate} onChange={setReturnDate} clearable />
              </Field>
              <Field narrow>
                <TimeField label="Pickup Time" value={pickupTime} onChange={setPickupTime} />
              </Field>
              <Field narrow>
                <TimeField label="Drop Time" value="" muted />
              </Field>
            </div>
            {StopsSection}
            <Footer onSearch={handleSearch} onAddStop={addStop} />
          </>
        )}

        {/* AIRPORT */}
        {mode === 'airport' && (
          <>
            <div className="flex items-stretch divide-x divide-slate-100">
              <Field wide>
                <LocationInput label="From" value={pickup} onChange={setPickup} placeholder="Pick up location" dot="green" />
              </Field>
              <Field wide highlight>
                <LocationInput label="To" value={drop} onChange={setDrop} placeholder="Airport / Drop location" dot="blue" />
              </Field>
              <Field narrow>
                <DateField label="Date" value={departure} onChange={setDeparture} />
              </Field>
              <div className="flex-[1.2] px-6 py-[22px] hover:bg-slate-50/80 transition-colors">
                <TimeField
                  label="Pickup Time"
                  value={pickupTime}
                  onChange={setPickupTime}
                  hint="as per journey city timezone"
                />
              </div>
            </div>
            <Footer onSearch={handleSearch} centered disabled={!pickup || !drop} />
          </>
        )}

        {/* HOURLY */}
        {mode === 'hourly' && (
          <>
            <div className="flex items-stretch divide-x divide-slate-100">
              <div className="flex-[2] px-6 py-[22px] hover:bg-slate-50/80 transition-colors border-r border-slate-100">
                <LocationInput
                  label="Pickup Location"
                  value={pickup}
                  onChange={setPickup}
                  placeholder="Bangalore"
                  dot="purple"
                />
              </div>
              <Field narrow>
                <DateField label="Pickup Date" value={departure} onChange={setDeparture} />
              </Field>
              <Field narrow>
                <TimeField label="Pickup Time" value={pickupTime} onChange={setPickupTime} />
              </Field>
              <div className="flex-[1.4] px-6 py-[22px] hover:bg-slate-50/80 transition-colors">
                <FieldLabel>Package</FieldLabel>
                <div className="relative">
                  <select
                    value={hourlyPackage}
                    onChange={(e) => setHourlyPackage(e.target.value)}
                    className="text-[17px] font-medium text-slate-800 focus:outline-none bg-transparent
                      w-full cursor-pointer appearance-none pr-5"
                  >
                    {HOURLY_PACKAGES.map((pkg) => (
                      <option key={pkg} value={pkg}>{pkg}</option>
                    ))}
                  </select>
                  <svg className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
            <Footer onSearch={handleSearch} centered disabled={!pickup} />
          </>
        )}

      </div>
    </div>
  )
}