// 'use client'

// import Link from 'next/link'
// import { useEffect, useRef, useState } from 'react'

// const benefitItems = [
//   {
//     key: 'drivers',
//     title: 'Trusted Drivers',
//     shortTitle: 'Trusted Drivers',
//     description: 'Verified and experienced drivers with local know how',
//   },
//   {
//     key: 'clean',
//     title: 'Clean Cabs',
//     shortTitle: 'Clean Cabs',
//     description: 'Hygienic & sanitized rides from our trusted operators',
//   },
//   {
//     key: 'pickup',
//     title: 'On-Time Pickup',
//     shortTitle: 'On-Time Pickup',
//     description: 'Real time monitoring of cab allocated through command centre',
//   },
// ]

// const couponCode = 'MMTDELIGHT'
// const tripTypeOptions = [
//   {
//     title: 'Outstation One-Way',
//     description: 'Drop off that includes one lunch stop',
//   },
//   {
//     title: 'Outstation Round-Trip',
//     description: 'Return trip that includes multiple stops',
//   },
//   {
//     title: 'Airport Transfers',
//     description: 'Pre-book airport pickup & drop',
//   },
//   {
//     title: 'Hourly Rentals',
//     description: 'Car rental within the city',
//   },
// ]
// const popularCities = [
//   'Mumbai',
//   'Pune',
//   'Delhi',
//   'Agra',
//   'Bengaluru',
//   'Hyderabad',
//   'Chennai',
//   'Ahmedabad',
//   'Jaipur',
//   'Kolkata',
//   'Surat',
//   'Lucknow',
// ]

// function formatCurrency(value) {
//   return `Rs ${value.toLocaleString('en-IN')}`
// }

// function SearchField({ label, className = '', children }) {
//   return (
//     <div
//       className={`relative rounded-[22px] border border-[#cfe6f7] bg-white px-4 py-3 shadow-[0_12px_30px_rgba(26,86,134,0.08)] ${className}`}
//     >
//       <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#1486d9]">
//         {label}
//       </span>
//       {children}
//     </div>
//   )
// }

// function FieldChevron({ open }) {
//   return (
//     <svg
//       className={`h-4 w-4 shrink-0 text-[#4f6f86] transition ${open ? 'rotate-180' : ''}`}
//       viewBox="0 0 20 20"
//       fill="none"
//       aria-hidden="true"
//     >
//       <path d="m5 12 5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//     </svg>
//   )
// }

// function SearchIcon() {
//   return (
//     <svg className="h-5 w-5 text-[#4b5563]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
//       <circle cx="9" cy="9" r="5.75" stroke="currentColor" strokeWidth="1.8" />
//       <path d="m13.5 13.5 3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
//     </svg>
//   )
// }

// function TripTypePanel({ selectedValue, onSelect }) {
//   return (
//     <div className="absolute left-0 top-full z-30 mt-2 w-[280px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-[20px] border border-[#d7dde4] bg-white shadow-[0_24px_70px_rgba(15,23,42,0.24)]">
//       {tripTypeOptions.map((option, index) => {
//         const isActive = option.title === selectedValue

//         return (
//           <button
//             key={option.title}
//             type="button"
//             onClick={() => onSelect(option.title)}
//             className={`block w-full px-4 py-3 text-left transition ${
//               index > 0 ? 'border-t border-[#edf2f7]' : ''
//             } ${isActive ? 'bg-[#eef7ff]' : 'bg-white hover:bg-[#f8fbff]'}`}
//           >
//             <p className="text-[15px] font-bold text-[#111827]">{option.title}</p>
//             <p className="mt-1 text-[13px] leading-5 text-[#475569]">{option.description}</p>
//           </button>
//         )
//       })}
//     </div>
//   )
// }

// function LocationPanel({ fieldLabel, query, onQueryChange, options, onSelect }) {
//   return (
//     <div className="absolute left-0 top-full z-30 mt-2 w-[330px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-[20px] border border-[#d7dde4] bg-white shadow-[0_24px_70px_rgba(15,23,42,0.24)]">
//       <div className="border-b border-[#edf2f7] px-3 py-3">
//         <label className="flex items-center gap-2 rounded-xl border border-[#d8e1ea] bg-white px-3 py-2">
//           <SearchIcon />
//           <input
//             autoFocus
//             value={query}
//             onChange={(event) => onQueryChange(event.target.value)}
//             placeholder={fieldLabel}
//             className="w-full bg-transparent text-base font-semibold text-[#111827] outline-none placeholder:text-[#94a3b8]"
//           />
//         </label>
//       </div>

//       <div className="max-h-[260px] overflow-y-auto px-2 py-2">
//         {options.length > 0 ? (
//           options.map((city) => (
//             <button
//               key={city}
//               type="button"
//               onClick={() => onSelect(city)}
//               className="block w-full rounded-2xl px-4 py-3 text-left text-[15px] font-semibold text-[#111827] transition hover:bg-[#f4f8fc]"
//             >
//               {city}
//             </button>
//           ))
//         ) : (
//           <div className="px-4 py-10 text-center text-sm text-[#64748b]">No matching city found.</div>
//         )}
//       </div>
//     </div>
//   )
// }

// function CarIllustration() {
//   return (
//     <svg className="h-16 w-24" viewBox="0 0 160 80" fill="none" aria-hidden="true">
//       <path d="M41 25h42c8 0 16 3 22 8l11 9c4 3 6 8 6 13v5H27v-9c0-4 1-8 4-11l10-11c2-3 6-4 10-4Z" fill="#7db0da" />
//       <path d="M54 28h19c7 0 14 3 19 8l7 7H43l6-9c1-4 3-6 5-6Z" fill="#0f172a" />
//       <path d="M24 52h104c3 0 6 2 6 5v5H18v-5c0-3 3-5 6-5Z" fill="#4d84b5" />
//       <circle cx="44" cy="63" r="10" fill="#1f2937" />
//       <circle cx="44" cy="63" r="5" fill="#f8fafc" />
//       <circle cx="114" cy="63" r="10" fill="#1f2937" />
//       <circle cx="114" cy="63" r="5" fill="#f8fafc" />
//       <path d="M12 45h16v9H10c-2 0-4-2-4-4v-1c0-2 3-4 6-4Z" fill="#e0565b" />
//       <path d="M134 47h13c4 0 7 3 7 7v1h-20v-8Z" fill="#ffcc4d" />
//     </svg>
//   )
// }

// function FilterChevron({ open }) {
//   return (
//     <svg
//       className={`h-4 w-4 text-[#5b6472] transition ${open ? 'rotate-180' : ''}`}
//       viewBox="0 0 20 20"
//       fill="none"
//       aria-hidden="true"
//     >
//       <path d="m5 12 5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//     </svg>
//   )
// }

// function OfferIcon() {
//   return (
//     <svg className="h-12 w-12 text-[#1aa0ee]" viewBox="0 0 48 48" fill="none" aria-hidden="true">
//       <path
//         d="M24 3.5 29 7l6.1-.4 2.7 5.5 5.6 2.6-.4 6.1 3.5 5-3.5 5 .4 6.1-5.6 2.6-2.7 5.5-6.1-.4-5 3.5-5-3.5-6.1.4-2.7-5.5L4.8 37l.4-6.1-3.5-5 3.5-5-.4-6.1 5.6-2.6 2.7-5.5L19 7l5-3.5Z"
//         fill="currentColor"
//       />
//       <path d="m18 30 12-12" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
//       <circle cx="18" cy="18" r="2.4" fill="white" />
//       <circle cx="30" cy="30" r="2.4" fill="white" />
//     </svg>
//   )
// }

// function ChatBubbleIcon() {
//   return (
//     <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//       <path
//         d="M8 10h8M8 14h5m8-2c0 4.4-4 8-9 8-1.3 0-2.6-.2-3.8-.7L3 20l1.1-4A7.6 7.6 0 0 1 3 12c0-4.4 4-8 9-8s9 3.6 9 8Z"
//         stroke="currentColor"
//         strokeWidth="1.8"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   )
// }

// function DriverBadgeIcon() {
//   return (
//     <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//       <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
//       <circle cx="12" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.8" />
//       <path d="M8.4 16.4c.9-1.8 2.1-2.7 3.6-2.7 1.6 0 2.8.9 3.7 2.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
//     </svg>
//   )
// }

// function CleanCabIcon() {
//   return (
//     <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//       <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
//       <path d="m8.6 12.4 2.1 2.1 4.7-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//     </svg>
//   )
// }

// function PickupIcon() {
//   return (
//     <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//       <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
//       <path d="M12 7.7v4.7l3 1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//       <path d="m9.1 5.8.8 1.7M14.1 7.5l.8-1.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
//     </svg>
//   )
// }

// function CloseIcon() {
//   return (
//     <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
//       <path d="m6 6 8 8M14 6l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
//     </svg>
//   )
// }

// function InfoIcon() {
//   return (
//     <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
//       <circle cx="10" cy="10" r="7.2" stroke="currentColor" strokeWidth="1.6" />
//       <path d="M10 8.3v4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
//       <circle cx="10" cy="5.8" r="1" fill="currentColor" />
//     </svg>
//   )
// }

// function BenefitIcon({ benefitKey }) {
//   if (benefitKey === 'drivers') {
//     return <DriverBadgeIcon />
//   }

//   if (benefitKey === 'clean') {
//     return <CleanCabIcon />
//   }

//   return <PickupIcon />
// }

// function ConfidenceModal({ activeItem, onClose }) {
//   return (
//     <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0f172a]/35 px-4 py-6">
//       <div className="relative w-full max-w-[600px] rounded-[22px] bg-white p-5 shadow-[0_28px_90px_rgba(15,23,42,0.28)] sm:p-6">
//         <button
//           type="button"
//           onClick={onClose}
//           className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#6b7280] text-white transition hover:bg-[#4b5563]"
//           aria-label="Close details"
//         >
//           <CloseIcon />
//         </button>

//         <h3 className="pr-8 text-[22px] font-bold leading-tight text-[#111827]">Guaranteed on-time cabs!</h3>
//         <p className="mt-2 text-[14px] text-[#5b6472]">
//           Travel with our handpicked suppliers, carefully selected for your comfort
//         </p>

//         <div className="mt-6">
//           <p className="text-[16px] font-bold text-[#111827]">How Do We Ensure This?</p>

//           <div className="mt-5 space-y-4">
//             {benefitItems.map((item) => {
//               const isActive = activeItem?.key === item.key

//               return (
//                 <div
//                   key={item.key}
//                   className={`flex items-start gap-3 rounded-2xl px-1 py-1 ${
//                     isActive ? 'bg-[#f4faff]' : ''
//                   }`}
//                 >
//                   <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#1b9df0] text-[#1b9df0]">
//                     <BenefitIcon benefitKey={item.key} />
//                   </div>
//                   <div>
//                     <p className="text-[15px] font-bold text-[#111827]">{item.title}</p>
//                     <p className="text-[14px] text-[#4b5563]">{item.description}</p>
//                   </div>
//                 </div>
//               )
//             })}
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={onClose}
//           className="mt-7 w-full rounded-[16px] border-2 border-[#1b9df0] px-5 py-2.5 text-[15px] font-bold text-[#1585d6] transition hover:bg-[#f4faff]"
//         >
//           Ok, Got it!
//         </button>
//       </div>
//     </div>
//   )
// }

// export function Header({ form, onFieldChange, onSearch, onSwapLocations, onToggleStop, isPending }) {
//   const [activePanel, setActivePanel] = useState(null)
//   const [locationQuery, setLocationQuery] = useState({
//     from: '',
//     to: '',
//   })
//   const headerRef = useRef(null)

//   useEffect(() => {
//     function handlePointerDown(event) {
//       if (headerRef.current && !headerRef.current.contains(event.target)) {
//         setActivePanel(null)
//       }
//     }

//     function handleKeyDown(event) {
//       if (event.key === 'Escape') {
//         setActivePanel(null)
//       }
//     }

//     document.addEventListener('mousedown', handlePointerDown)
//     document.addEventListener('keydown', handleKeyDown)

//     return () => {
//       document.removeEventListener('mousedown', handlePointerDown)
//       document.removeEventListener('keydown', handleKeyDown)
//     }
//   }, [])

//   function togglePanel(panelName) {
//     setActivePanel((current) => (current === panelName ? null : panelName))
//   }

//   function handleTripTypeSelect(value) {
//     onFieldChange('tripType', value)
//     setActivePanel(null)
//   }

//   function handleLocationQuery(field, value) {
//     setLocationQuery((current) => ({
//       ...current,
//       [field]: value,
//     }))
//   }

//   function handleLocationSelect(field, value) {
//     onFieldChange(field, value)
//     setLocationQuery((current) => ({
//       ...current,
//       [field]: value,
//     }))
//     setActivePanel(null)
//   }

//   function openLocationPanel(field) {
//     setActivePanel((current) => (current === field ? null : field))
//     setLocationQuery((current) => ({
//       ...current,
//       [field]: form[field],
//     }))
//   }

//   const fromOptions = popularCities.filter((city) =>
//     city.toLowerCase().includes(locationQuery.from.toLowerCase())
//   )
//   const toOptions = popularCities.filter((city) =>
//     city.toLowerCase().includes(locationQuery.to.toLowerCase())
//   )

//   return (
//     <header
//       ref={headerRef}
//       className="border-b border-[#dcebf6] bg-[linear-gradient(180deg,#eef8ff_0%,#dff0ff_100%)] px-4 py-5 shadow-[0_14px_40px_rgba(31,143,245,0.08)] sm:px-6 lg:px-8"
//     >
//       <div className="mx-auto w-full max-w-[1280px]">
//         <div className="rounded-[30px] border border-[#cfe6f7] bg-[linear-gradient(180deg,#ffffff_0%,#f6fbff_100%)] p-3 shadow-[0_24px_60px_rgba(21,89,143,0.1)] sm:p-4">
//           <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[1.05fr_1fr_auto_1fr_0.9fr_0.9fr_auto]">
//           <SearchField label="Trip Type">
//             <button
//               type="button"
//               onClick={() => togglePanel('tripType')}
//               className="flex w-full items-center justify-between gap-3 bg-transparent text-left text-[15px] font-semibold text-[#12344a] outline-none"
//             >
//               <span className="truncate">{form.tripType}</span>
//               <FieldChevron open={activePanel === 'tripType'} />
//             </button>

//             {activePanel === 'tripType' ? (
//               <TripTypePanel selectedValue={form.tripType} onSelect={handleTripTypeSelect} />
//             ) : null}
//           </SearchField>

//           <SearchField label="From">
//             <button
//               type="button"
//               onClick={() => openLocationPanel('from')}
//               className="flex w-full items-center justify-between gap-3 bg-transparent text-left text-[15px] font-semibold text-[#12344a] outline-none"
//             >
//               <span className="truncate">{form.from || 'Pickup city'}</span>
//               <FieldChevron open={activePanel === 'from'} />
//             </button>

//             {activePanel === 'from' ? (
//               <LocationPanel
//                 fieldLabel="From"
//                 query={locationQuery.from}
//                 onQueryChange={(value) => handleLocationQuery('from', value)}
//                 options={fromOptions}
//                 onSelect={(value) => handleLocationSelect('from', value)}
//               />
//             ) : null}
//           </SearchField>

//           <button
//             type="button"
//             onClick={onSwapLocations}
//             className="flex min-h-[76px] items-center justify-center rounded-[22px] border border-[#cfe6f7] bg-[#f2f9ff] px-4 text-xs font-bold uppercase tracking-[0.14em] text-[#1486d9] transition hover:border-[#6fc7ff] hover:bg-[#e9f6ff] sm:col-span-2 xl:col-span-1"
//           >
//             Swap
//           </button>

//           <SearchField label="To">
//             <button
//               type="button"
//               onClick={() => openLocationPanel('to')}
//               className="flex w-full items-center justify-between gap-3 bg-transparent text-left text-[15px] font-semibold text-[#12344a] outline-none"
//             >
//               <span className="truncate">{form.to || 'Drop city'}</span>
//               <FieldChevron open={activePanel === 'to'} />
//             </button>

//             {activePanel === 'to' ? (
//               <LocationPanel
//                 fieldLabel="To"
//                 query={locationQuery.to}
//                 onQueryChange={(value) => handleLocationQuery('to', value)}
//                 options={toOptions}
//                 onSelect={(value) => handleLocationSelect('to', value)}
//               />
//             ) : null}
//           </SearchField>

//           <SearchField label="Pick-Up Date">
//             <input
//               type="date"
//               value={form.date}
//               onChange={(event) => onFieldChange('date', event.target.value)}
//               className="w-full bg-transparent text-[15px] font-semibold text-[#12344a] outline-none [color-scheme:light]"
//             />
//           </SearchField>

//           <SearchField label="Pick-Up Time">
//             <input
//               type="time"
//               value={form.time}
//               onChange={(event) => onFieldChange('time', event.target.value)}
//               className="w-full bg-transparent text-[15px] font-semibold text-[#12344a] outline-none [color-scheme:light]"
//             />
//           </SearchField>

//           <button
//             type="button"
//             onClick={onSearch}
//             className="min-h-[76px] rounded-[22px] bg-[linear-gradient(135deg,#1fa2f2_0%,#0e84df_100%)] px-5 py-3 text-base font-bold tracking-wide text-white shadow-[0_20px_50px_rgba(31,143,245,0.28)] transition hover:brightness-105 sm:col-span-2 xl:col-span-1"
//           >
//             {isPending ? 'Updating...' : 'Search'}
//           </button>
//           </div>

//           <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
//             <button
//               type="button"
//               onClick={onToggleStop}
//               className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition ${
//                 form.stop
//                   ? 'border-[#7bcfff] bg-[#1490e1] text-white'
//                   : 'border-[#cfe6f7] bg-[#f4fbff] text-[#1486d9] hover:border-[#63ccff]'
//               }`}
//             >
//               <span className="text-base leading-none">+</span>
//               {form.stop ? `Stop: ${form.stop}` : 'Add a stop'}
//             </button>

//             <p className="text-[13px] text-[#4e7191]">
//               Update the route, use filters, then choose a cab to continue the booking flow.
//             </p>
//           </div>

//           {form.stop ? (
//             <div className="mt-3 rounded-[20px] border border-[#cfe6f7] bg-[#f4fbff] p-4">
//               <label className="block">
//                 <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#1486d9]">
//                   Stop Location
//                 </span>
//                 <input
//                   value={form.stop}
//                   onChange={(event) => onFieldChange('stop', event.target.value)}
//                   className="w-full rounded-xl border border-[#cfe6f7] bg-white px-4 py-2.5 text-[15px] text-[#12344a] outline-none placeholder:text-[#88a3b9] focus:border-[#5ad3ff]"
//                   placeholder="Add a pickup or refreshment stop"
//                 />
//               </label>
//             </div>
//           ) : null}
//         </div>
//       </div>
//     </header>
//   )
// }

// export function Sidebar({
//   sections,
//   openSections,
//   selectedFilters,
//   onToggleSection,
//   onToggleFilter,
//   onClearSection,
//   onClearAll,
// }) {
//   return (
//     <aside className="self-start overflow-hidden rounded-[28px] bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] ring-1 ring-black/5 xl:sticky xl:top-5">
//       <div className="flex items-center justify-between border-b border-[#d9dde3] px-4 py-4">
//         <div>
//           <h2 className="text-[18px] font-bold text-[#121926]">Filters</h2>
//           <p className="mt-1 text-[13px] text-[#5b6472]">Refine the list instantly.</p>
//         </div>
//         <button type="button" onClick={onClearAll} className="text-[13px] font-semibold text-[#0b7cc4] hover:text-[#085f95]">
//           Clear all
//         </button>
//       </div>

//       {sections.map((section, sectionIndex) => {
//         const selectedCount = selectedFilters[section.key].length
//         const isOpen = openSections[section.key]

//         return (
//           <section key={section.key} className={sectionIndex > 0 ? 'border-t border-[#d9dde3]' : ''}>
//             <div className="flex items-center justify-between px-4 py-4">
//               <button
//                 type="button"
//                 onClick={() => onToggleSection(section.key)}
//                 className="flex flex-1 items-center justify-between gap-3 text-left"
//               >
//                 <div>
//                   <h3 className="text-[15px] font-bold text-[#26313f]">{section.title}</h3>
//                   <p className="mt-1 text-[13px] text-[#5b6472]">
//                     {selectedCount > 0 ? `${selectedCount} selected` : `${section.items.length} available`}
//                   </p>
//                 </div>
//                 <FilterChevron open={isOpen} />
//               </button>

//               {selectedCount > 0 ? (
//                 <button
//                   type="button"
//                   onClick={() => onClearSection(section.key)}
//                   className="ml-3 text-[13px] font-semibold text-[#b08968] hover:text-[#8f6f54]"
//                 >
//                   Clear
//                 </button>
//               ) : null}
//             </div>

//             {isOpen ? (
//               <div className="space-y-2.5 px-4 pb-5">
//                 {section.items.map((item) => {
//                   const checked = selectedFilters[section.key].includes(item.label)

//                   return (
//                     <label
//                       key={item.label}
//                       className={`flex cursor-pointer items-center gap-3 rounded-[18px] border px-3 py-2.5 text-[14px] transition ${
//                         checked
//                           ? 'border-[#86d8ff] bg-[#ebf8ff] text-[#0d4b73]'
//                           : 'border-[#eef2f7] bg-[#f8fafc] text-[#374151] hover:border-[#d8e5ef]'
//                       }`}
//                     >
//                       <input
//                         type="checkbox"
//                         checked={checked}
//                         onChange={() => onToggleFilter(section.key, item.label)}
//                         className="h-5 w-5 rounded-[4px] border border-[#9ca3af] text-[#1f8ff5] accent-[#1f8ff5]"
//                       />
//                       <span>{item.label}</span>
//                       <span className="ml-auto text-[13px] text-[#5b6472]">({item.count})</span>
//                     </label>
//                   )
//                 })}
//               </div>
//             ) : null}
//           </section>
//         )
//       })}
//     </aside>
//   )
// }

// export function BenefitsBar({ routeSummary }) {
//   const [activeMessage, setActiveMessage] = useState(0)
//   const [showModal, setShowModal] = useState(false)

//   function handleBenefitClick(index) {
//     setActiveMessage(index)
//   }

//   return (
//     <>

//       <p className="mt-3 px-1 text-[14px] font-medium text-[#486783]">{routeSummary}</p>

//       {showModal ? (
//         <ConfidenceModal activeItem={benefitItems[activeMessage]} onClose={() => setShowModal(false)} />
//       ) : null}
//     </>
//   )
// }

// export function PromotionBanner() {
//   const [copied, setCopied] = useState(false)

//   async function handleCopy() {
//     try {
//       if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
//         await navigator.clipboard.writeText(couponCode)
//       }
//       setCopied(true)
//       window.setTimeout(() => setCopied(false), 1800)
//     } catch {
//       setCopied(false)
//     }
//   }

// }

// export function CabCard({ cab, href }) {
//   const fuelBadgeClass =
//     cab.fuel === 'Electric'
//       ? 'bg-[#0d96ff]'
//       : cab.fuel === 'Diesel' || cab.fuel === 'Petrol'
//         ? 'bg-[#e28724]'
//         : 'bg-[#03a887]'

//   return (
//     <article className="overflow-hidden rounded-[28px] border border-[#e6edf4] bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
//       <div className="flex flex-col gap-5 p-4 sm:p-5 md:flex-row md:items-start md:justify-between">
//         <div className="flex min-w-0 gap-4">
//           <div className="overflow-hidden rounded-[18px] bg-[#d8ebfb]">
//             <div className="flex h-[96px] w-[98px] items-center justify-center px-2">
//               <CarIllustration />
//             </div>
//             <div className={`px-3 py-1.5 text-center text-[13px] font-semibold text-white ${fuelBadgeClass}`}>{cab.fuel}</div>
//           </div>

//           <div className="min-w-0 pt-1">
//             <div className="mb-2 flex flex-wrap items-center gap-2">
//               <h3 className="text-[19px] font-bold leading-tight text-[#121926]">{cab.name}</h3>
//               <span className="rounded-md bg-[#045fb4] px-2 py-0.5 text-[13px] font-bold text-white">{cab.rating}/5</span>
//             </div>
//             <p className="text-[14px] text-[#5b6472]">{cab.model}</p>
//             <p className="mt-1 text-[14px] text-[#111827]">
//               {cab.ac ? 'AC' : 'Non AC'} | {cab.seats} Seats | {cab.category}
//             </p>
//             <div className="mt-3 flex flex-wrap gap-2">
//               {cab.highlights.map((highlight) => (
//                 <span key={highlight} className="rounded-full bg-[#eef6ff] px-3 py-1 text-xs font-semibold text-[#245676]">
//                   {highlight}
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>

//         <div className="flex w-full flex-col items-start gap-3 md:w-auto md:min-w-[220px] md:items-end md:text-right">
//           {cab.discount > 0 ? (
//             <div className="text-[13px]">
//               <span className="font-bold text-[#008e87]">{cab.discount}% Off</span>{' '}
//               <span className="text-[#9aa3af] line-through">{formatCurrency(cab.originalPrice)}</span>
//             </div>
//           ) : (
//             <div className="text-[13px] font-semibold text-[#0d8d8b]">Best available fare</div>
//           )}

//           <div>
//             <div className="text-[18px] font-bold leading-none text-[#121926]">{formatCurrency(cab.price)}</div>
//             <div className="mt-1 text-[14px] text-[#6b7280]">+ {formatCurrency(cab.taxes)} taxes & charges</div>
//           </div>

//           <div className="rounded-[18px] bg-[#f8fafc] px-4 py-3 text-[14px] text-[#475569]">
//             Total trip estimate: <span className="font-bold text-[#111827]">{formatCurrency(cab.price + cab.taxes)}</span>
//           </div>

//           <Link
//             href={href}
//             className="inline-flex min-h-[50px] w-full items-center justify-center rounded-[18px] bg-[#1aa0ee] px-6 py-3 text-[14px] font-bold text-white transition hover:bg-[#0f91dd] md:min-w-[180px] md:w-auto"
//           >
//             Select cab
//           </Link>
//         </div>
//       </div>

//       {cab.upsell ? (
//         <div className="border-t border-[#e7eff7] bg-[#eff8ff] px-5 py-3 text-[14px] text-[#0f172a]">
//           <span className="font-semibold text-[#ff9c2b]">+</span> {cab.upsell}
//         </div>
//       ) : null}
//     </article>
//   )
// }

// export function ChatWidget() {
//   const [open, setOpen] = useState(false)

//   return (
//     <div className="fixed bottom-5 right-5 z-20">
//       {open ? (
//         <div className="mb-3 w-[300px] rounded-[24px] border border-[#d4dbe4] bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.18)]">
//           <div className="flex items-start justify-between gap-3">
//             <div>
//               <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#1f8ff5]">Trip assistant</p>
//               <h3 className="mt-1 text-[17px] font-bold text-[#111827]">Need help before booking?</h3>
//             </div>
//             <button
//               type="button"
//               onClick={() => setOpen(false)}
//               className="rounded-full bg-[#eef6ff] px-3 py-1 text-[13px] font-semibold text-[#0d65a1]"
//             >
//               Close
//             </button>
//           </div>

//           <div className="mt-4 space-y-2">
//             <button type="button" className="w-full rounded-[18px] bg-[#f8fafc] px-4 py-2.5 text-left text-[13px] text-[#334155] hover:bg-[#eef6ff]">
//               Show only electric cabs
//             </button>
//             <button type="button" className="w-full rounded-[18px] bg-[#f8fafc] px-4 py-2.5 text-left text-[13px] text-[#334155] hover:bg-[#eef6ff]">
//               Compare luggage-friendly options
//             </button>
//             <button type="button" className="w-full rounded-[18px] bg-[#f8fafc] px-4 py-2.5 text-left text-[13px] text-[#334155] hover:bg-[#eef6ff]">
//               Help me complete my booking
//             </button>
//           </div>

//           <p className="mt-4 text-[13px] text-[#64748b]">This assistant panel is now clickable and ready for future API wiring.</p>
//         </div>
//       ) : null}

//       <button
//         type="button"
//         onClick={() => setOpen((current) => !current)}
//         className="flex items-center gap-3 rounded-full border border-[#d4dbe4] bg-white px-4 py-2.5 shadow-[0_10px_30px_rgba(15,23,42,0.14)]"
//       >
//         <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#dfeafe] bg-[#2d82f3] text-white shadow-md">
//           <ChatBubbleIcon />
//         </div>
//         <span className="pr-2 text-[14px] font-semibold text-[#1e63d5]">Trip assistant</span>
//       </button>
//     </div>
//   )
// }

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* ─── Design Tokens (Blue Theme) ─────────────────────────────────────────── */
const blue = {
  50: "#EFF6FF",
  100: "#DBEAFE",
  200: "#BFDBFE",
  300: "#93C5FD",
  400: "#60A5FA",
  500: "#3B82F6",
  600: "#2563EB",
  700: "#1D4ED8",
  800: "#1E40AF",
  900: "#1E3A8A",
};

/* ─── Data ───────────────────────────────────────────────────────────────── */
const benefitItems = [
  {
    key: "drivers",
    title: "Trusted Drivers",
    shortTitle: "Trusted Drivers",
    description: "Verified and experienced drivers with local know-how",
  },
  {
    key: "clean",
    title: "Clean Cabs",
    shortTitle: "Clean Cabs",
    description: "Hygienic & sanitized rides from our trusted operators",
  },
  {
    key: "pickup",
    title: "On-Time Pickup",
    shortTitle: "On-Time Pickup",
    description: "Real-time monitoring of cab allocated through command centre",
  },
];

const couponCode = "MMTDELIGHT";

const tripTypeOptions = [
  {
    title: "Outstation One-Way",
    description: "Drop off that includes one lunch stop",
  },
  {
    title: "Outstation Round-Trip",
    description: "Return trip that includes multiple stops",
  },
  { title: "Airport Transfers", description: "Pre-book airport pickup & drop" },
  { title: "Hourly Rentals", description: "Car rental within the city" },
];

const popularCities = [
  "Mumbai",
  "Pune",
  "Delhi",
  "Agra",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Ahmedabad",
  "Jaipur",
  "Kolkata",
  "Surat",
  "Lucknow",
];

/* ─── Helpers ────────────────────────────────────────────────────────────── */
function formatCurrency(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

/* ─── Tiny shared icons ──────────────────────────────────────────────────── */
function ChevronIcon({ open }) {
  return (
    <svg
      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      style={{ color: blue[500] }}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m5 12 5-5 5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      className="h-5 w-5"
      style={{ color: blue[400] }}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="5.75" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="m13.5 13.5 3 3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="m6 6 8 8M14 6l-8 8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChatBubbleIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 10h8M8 14h5m8-2c0 4.4-4 8-9 8-1.3 0-2.6-.2-3.8-.7L3 20l1.1-4A7.6 7.6 0 0 1 3 12c0-4.4 4-8 9-8s9 3.6 9 8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DriverBadgeIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8.4 16.4c.9-1.8 2.1-2.7 3.6-2.7 1.6 0 2.8.9 3.7 2.7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CleanCabIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="m8.6 12.4 2.1 2.1 4.7-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PickupIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 7.7v4.7l3 1.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BenefitIcon({ benefitKey }) {
  if (benefitKey === "drivers") return <DriverBadgeIcon />;
  if (benefitKey === "clean") return <CleanCabIcon />;
  return <PickupIcon />;
}

/* ─── Car SVG illustration ───────────────────────────────────────────────── */
function CarIllustration() {
  return (
    <svg
      className="h-16 w-24"
      viewBox="0 0 160 80"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M41 25h42c8 0 16 3 22 8l11 9c4 3 6 8 6 13v5H27v-9c0-4 1-8 4-11l10-11c2-3 6-4 10-4Z"
        fill={blue[400]}
      />
      <path
        d="M54 28h19c7 0 14 3 19 8l7 7H43l6-9c1-4 3-6 5-6Z"
        fill={blue[900]}
      />
      <path d="M24 52h104c3 0 6 2 6 5v5H18v-5c0-3 3-5 6-5Z" fill={blue[600]} />
      <circle cx="44" cy="63" r="10" fill="#1f2937" />
      <circle cx="44" cy="63" r="5" fill="#f8fafc" />
      <circle cx="114" cy="63" r="10" fill="#1f2937" />
      <circle cx="114" cy="63" r="5" fill="#f8fafc" />
      <path d="M12 45h16v9H10c-2 0-4-2-4-4v-1c0-2 3-4 6-4Z" fill="#ef4444" />
      <path d="M134 47h13c4 0 7 3 7 7v1h-20v-8Z" fill="#fbbf24" />
    </svg>
  );
}

/* ─── Search field wrapper ───────────────────────────────────────────────── */
function SearchField({ label, className = "", children }) {
  return (
    <div
      className={`relative rounded-2xl border bg-white px-4 py-3 transition-shadow hover:shadow-md ${className}`}
      style={{
        borderColor: blue[200],
        boxShadow: "0 2px 8px rgba(37,99,235,0.06)",
      }}
    >
      <span
        className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest"
        style={{ color: blue[500] }}
      >
        {label}
      </span>
      {children}
    </div>
  );
}

/* ─── Dropdown panels ────────────────────────────────────────────────────── */
function TripTypePanel({ selectedValue, onSelect }) {
  return (
    <div
      className="absolute left-0 top-full z-30 mt-2 w-72 overflow-hidden rounded-2xl border bg-white"
      style={{
        borderColor: blue[200],
        boxShadow: "0 20px 60px rgba(37,99,235,0.14)",
      }}
    >
      {tripTypeOptions.map((option, i) => {
        const isActive = option.title === selectedValue;
        return (
          <button
            key={option.title}
            type="button"
            onClick={() => onSelect(option.title)}
            className="block w-full px-4 py-3 text-left transition"
            style={{
              borderTop: i > 0 ? `1px solid ${blue[100]}` : "none",
              background: isActive ? blue[50] : "white",
            }}
          >
            <p
              className="text-sm font-bold"
              style={{ color: isActive ? blue[700] : "#111827" }}
            >
              {option.title}
            </p>
            <p className="mt-0.5 text-xs" style={{ color: "#6b7280" }}>
              {option.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}

function LocationPanel({
  fieldLabel,
  query,
  onQueryChange,
  options,
  onSelect,
}) {
  return (
    <div
      className="absolute left-0 top-full z-30 mt-2 w-80 overflow-hidden rounded-2xl border bg-white"
      style={{
        borderColor: blue[200],
        boxShadow: "0 20px 60px rgba(37,99,235,0.14)",
        maxWidth: "calc(100vw - 2rem)",
      }}
    >
      <div className="border-b px-3 py-3" style={{ borderColor: blue[100] }}>
        <label
          className="flex items-center gap-2 rounded-xl border px-3 py-2"
          style={{ borderColor: blue[200] }}
        >
          <SearchIcon />
          <input
            autoFocus
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={`Search ${fieldLabel}`}
            className="w-full bg-transparent text-sm font-semibold outline-none"
            style={{ color: "#111827" }}
          />
        </label>
      </div>
      <div className="max-h-64 overflow-y-auto px-2 py-2">
        {options.length > 0 ? (
          options.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => onSelect(city)}
              className="block w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition hover:bg-[#EFF6FF]"
              style={{ color: "#111827" }}
            >
              {city}
            </button>
          ))
        ) : (
          <div
            className="px-4 py-10 text-center text-sm"
            style={{ color: "#94a3b8" }}
          >
            No city found.
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Confidence modal ───────────────────────────────────────────────────── */
function ConfidenceModal({ activeItem, onClose }) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center px-4"
      style={{ background: "rgba(15,23,42,0.40)" }}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white p-6"
        style={{ boxShadow: "0 32px 80px rgba(30,64,175,0.20)" }}
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-white transition"
          style={{ background: blue[500] }}
          aria-label="Close"
        >
          <CloseIcon />
        </button>

        {/* Header */}
        <div
          className="mb-6 rounded-2xl px-4 py-4"
          style={{ background: blue[50], border: `1px solid ${blue[200]}` }}
        >
          <h3 className="text-xl font-bold" style={{ color: blue[900] }}>
            Guaranteed on-time cabs!
          </h3>
          <p className="mt-1 text-sm" style={{ color: blue[600] }}>
            Travel with our handpicked suppliers, carefully selected for your
            comfort.
          </p>
        </div>

        <p
          className="mb-4 text-sm font-bold uppercase tracking-widest"
          style={{ color: blue[500] }}
        >
          How do we ensure this?
        </p>

        <div className="space-y-3">
          {benefitItems.map((item) => {
            const isActive = activeItem?.key === item.key;
            return (
              <div
                key={item.key}
                className="flex items-start gap-3 rounded-2xl px-4 py-3 transition"
                style={{
                  background: isActive ? blue[50] : "transparent",
                  border: isActive
                    ? `1px solid ${blue[200]}`
                    : "1px solid transparent",
                }}
              >
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                  style={{ background: blue[100], color: blue[600] }}
                >
                  <BenefitIcon benefitKey={item.key} />
                </div>
                <div>
                  <p className="text-sm font-bold" style={{ color: blue[900] }}>
                    {item.title}
                  </p>
                  <p className="text-sm" style={{ color: "#4b5563" }}>
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-2xl py-3 text-sm font-bold text-white transition hover:brightness-105"
          style={{
            background: `linear-gradient(135deg, ${blue[500]}, ${blue[700]})`,
          }}
        >
          Ok, Got it!
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   HEADER
═══════════════════════════════════════════════════════════════════════════ */
export function Header({
  form,
  onFieldChange,
  onSearch,
  onSwapLocations,
  onToggleStop,
  isPending,
}) {
  const [activePanel, setActivePanel] = useState(null);
  const [locationQuery, setLocationQuery] = useState({ from: "", to: "" });
  const headerRef = useRef(null);

  useEffect(() => {
    function handlePointerDown(e) {
      if (headerRef.current && !headerRef.current.contains(e.target))
        setActivePanel(null);
    }
    function handleKeyDown(e) {
      if (e.key === "Escape") setActivePanel(null);
    }
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function togglePanel(name) {
    setActivePanel((c) => (c === name ? null : name));
  }
  function handleTripTypeSelect(value) {
    onFieldChange("tripType", value);
    setActivePanel(null);
  }
  function handleLocationQuery(field, value) {
    setLocationQuery((c) => ({ ...c, [field]: value }));
  }
  function handleLocationSelect(field, value) {
    onFieldChange(field, value);
    setLocationQuery((c) => ({ ...c, [field]: value }));
    setActivePanel(null);
  }
  function openLocationPanel(field) {
    setActivePanel((c) => (c === field ? null : field));
    setLocationQuery((c) => ({ ...c, [field]: form[field] }));
  }

  const fromOptions = popularCities.filter((c) =>
    c.toLowerCase().includes(locationQuery.from.toLowerCase()),
  );
  const toOptions = popularCities.filter((c) =>
    c.toLowerCase().includes(locationQuery.to.toLowerCase()),
  );

  return (
    <header
      ref={headerRef}
      className="px-4 py-5 sm:px-6 lg:px-8"
      style={{
        background: `linear-gradient(180deg, ${blue[50]} 0%, ${blue[100]} 100%)`,
        borderBottom: `1px solid ${blue[200]}`,
        boxShadow: "0 4px 24px rgba(37,99,235,0.06)",
      }}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {/* Brand strip */}
        <div className="mb-4 flex items-center gap-2">
          <div
            className="h-8 w-8 rounded-xl flex items-center justify-center"
            style={{ background: blue[600] }}
          >
            <svg
              className="h-4 w-4 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18.92 6.01A11.89 11.89 0 0 0 12 4C9.12 4 6.57 5.15 4.72 7H3.5A1.5 1.5 0 0 0 2 8.5v1A1.5 1.5 0 0 0 3.5 11H4v6.5A1.5 1.5 0 0 0 5.5 19h1A1.5 1.5 0 0 0 8 17.5V17h8v.5A1.5 1.5 0 0 0 17.5 19h1a1.5 1.5 0 0 0 1.5-1.5V11h.5a1.5 1.5 0 0 0 1.5-1.5v-1A1.5 1.5 0 0 0 20.5 7h-1.22L18.92 6.01zM6.85 7h10.3l.55 1H6.3l.55-1zM7.5 14a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm9 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
            </svg>
          </div>
          <span
            className="text-sm font-bold tracking-wide"
            style={{ color: blue[800] }}
          >
            Cab Booking
          </span>
        </div>

        {/* Main search card */}
        <div
          className="rounded-3xl p-3 sm:p-4"
          style={{
            background: "white",
            border: `1px solid ${blue[200]}`,
            boxShadow: "0 8px 40px rgba(37,99,235,0.10)",
          }}
        >
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[1.05fr_1fr_auto_1fr_0.9fr_0.9fr_auto]">
            {/* Trip Type */}
            <SearchField label="Trip Type">
              <button
                type="button"
                onClick={() => togglePanel("tripType")}
                className="flex w-full items-center justify-between gap-3 bg-transparent text-left text-sm font-semibold outline-none"
                style={{ color: "#111827" }}
              >
                <span className="truncate">{form.tripType}</span>
                <ChevronIcon open={activePanel === "tripType"} />
              </button>
              {activePanel === "tripType" && (
                <TripTypePanel
                  selectedValue={form.tripType}
                  onSelect={handleTripTypeSelect}
                />
              )}
            </SearchField>

            {/* From */}
            <SearchField label="From">
              <button
                type="button"
                onClick={() => openLocationPanel("from")}
                className="flex w-full items-center justify-between gap-3 bg-transparent text-left text-sm font-semibold outline-none"
                style={{ color: form.from ? "#111827" : "#94a3b8" }}
              >
                <span className="truncate">{form.from || "Pickup city"}</span>
                <ChevronIcon open={activePanel === "from"} />
              </button>
              {activePanel === "from" && (
                <LocationPanel
                  fieldLabel="From"
                  query={locationQuery.from}
                  onQueryChange={(v) => handleLocationQuery("from", v)}
                  options={fromOptions}
                  onSelect={(v) => handleLocationSelect("from", v)}
                />
              )}
            </SearchField>

            {/* Swap */}
            <button
              type="button"
              onClick={onSwapLocations}
              className="flex min-h-[76px] items-center justify-center rounded-2xl text-xs font-bold uppercase tracking-widest transition sm:col-span-2 xl:col-span-1"
              style={{
                color: blue[600],
                border: `1px solid ${blue[200]}`,
                background: blue[50],
              }}
            >
              ⇄ 
            </button>

            {/* To */}
            <SearchField label="To">
              <button
                type="button"
                onClick={() => openLocationPanel("to")}
                className="flex w-full items-center justify-between gap-3 bg-transparent text-left text-sm font-semibold outline-none"
                style={{ color: form.to ? "#111827" : "#94a3b8" }}
              >
                <span className="truncate">{form.to || "Drop city"}</span>
                <ChevronIcon open={activePanel === "to"} />
              </button>
              {activePanel === "to" && (
                <LocationPanel
                  fieldLabel="To"
                  query={locationQuery.to}
                  onQueryChange={(v) => handleLocationQuery("to", v)}
                  options={toOptions}
                  onSelect={(v) => handleLocationSelect("to", v)}
                />
              )}
            </SearchField>

            {/* Date */}
            <SearchField label="Pick-Up Date">
              <input
                type="date"
                value={form.date}
                onChange={(e) => onFieldChange("date", e.target.value)}
                className="w-full bg-transparent text-sm font-semibold outline-none [color-scheme:light]"
                style={{ color: "#111827" }}
              />
            </SearchField>

            {/* Time */}
            <SearchField label="Pick-Up Time">
              <input
                type="time"
                value={form.time}
                onChange={(e) => onFieldChange("time", e.target.value)}
                className="w-full bg-transparent text-sm font-semibold outline-none [color-scheme:light]"
                style={{ color: "#111827" }}
              />
            </SearchField>

            {/* Search CTA */}
            <button
              type="button"
              onClick={onSearch}
              className="min-h-[76px] rounded-2xl text-sm font-bold tracking-wide text-white transition hover:brightness-105 active:scale-[0.98] sm:col-span-2 xl:col-span-1"
              style={{
                background: `linear-gradient(135deg, ${blue[500]} 0%, ${blue[700]} 100%)`,
                boxShadow: `0 8px 24px rgba(37,99,235,0.30)`,
              }}
            >
              {isPending ? "Searching…" : "Search"}
            </button>
          </div>

          {/* Bottom bar */}
          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <button
              type="button"
              onClick={onToggleStop}
              className="inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition"
              style={
                form.stop
                  ? {
                      background: blue[600],
                      color: "white",
                      borderColor: blue[600],
                    }
                  : {
                      background: blue[50],
                      color: blue[600],
                      borderColor: blue[300],
                    }
              }
            >
              <span className="text-base leading-none">+</span>
              {form.stop ? `Stop: ${form.stop}` : "Add a stop"}
            </button>
            <p className="text-xs" style={{ color: blue[600] }}>
              Update the route, use filters, then choose a cab to continue
              booking.
            </p>
          </div>

          {form.stop && (
            <div
              className="mt-3 rounded-2xl p-4"
              style={{ background: blue[50], border: `1px solid ${blue[200]}` }}
            >
              <label className="block">
                <span
                  className="mb-2 block text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: blue[500] }}
                >
                  Stop Location
                </span>
                <input
                  value={form.stop}
                  onChange={(e) => onFieldChange("stop", e.target.value)}
                  className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition focus:ring-2"
                  style={{
                    borderColor: blue[300],
                    color: "#111827",
                    "--tw-ring-color": blue[300],
                  }}
                  placeholder="Add a pickup or refreshment stop"
                />
              </label>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SIDEBAR
═══════════════════════════════════════════════════════════════════════════ */
export function Sidebar({
  sections,
  openSections,
  selectedFilters,
  onToggleSection,
  onToggleFilter,
  onClearSection,
  onClearAll,
}) {
  return (
    <aside
      className="self-start overflow-hidden rounded-3xl xl:sticky xl:top-5"
      style={{
        background: "white",
        border: `1px solid ${blue[200]}`,
        boxShadow: "0 8px 32px rgba(37,99,235,0.08)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4"
        style={{ borderBottom: `1px solid ${blue[100]}` }}
      >
        <div>
          <h2 className="text-base font-bold" style={{ color: "#111827" }}>
            Filters
          </h2>
          <p className="mt-0.5 text-xs" style={{ color: "#6b7280" }}>
            Refine the list instantly.
          </p>
        </div>
        <button
          type="button"
          onClick={onClearAll}
          className="text-xs font-semibold transition hover:underline"
          style={{ color: blue[600] }}
        >
          Clear all
        </button>
      </div>

      {sections.map((section, si) => {
        const selectedCount = selectedFilters[section.key].length;
        const isOpen = openSections[section.key];

        return (
          <section
            key={section.key}
            style={{ borderTop: si > 0 ? `1px solid ${blue[100]}` : "none" }}
          >
            <div className="flex items-center justify-between px-5 py-4">
              <button
                type="button"
                onClick={() => onToggleSection(section.key)}
                className="flex flex-1 items-center justify-between gap-3 text-left"
              >
                <div>
                  <h3
                    className="text-sm font-bold"
                    style={{ color: "#111827" }}
                  >
                    {section.title}
                  </h3>
                  <p className="mt-0.5 text-xs" style={{ color: "#6b7280" }}>
                    {selectedCount > 0
                      ? `${selectedCount} selected`
                      : `${section.items.length} available`}
                  </p>
                </div>
                <ChevronIcon open={isOpen} />
              </button>
              {selectedCount > 0 && (
                <button
                  type="button"
                  onClick={() => onClearSection(section.key)}
                  className="ml-3 text-xs font-semibold transition hover:underline"
                  style={{ color: blue[400] }}
                >
                  Clear
                </button>
              )}
            </div>

            {isOpen && (
              <div className="space-y-2 px-4 pb-5">
                {section.items.map((item) => {
                  const checked = selectedFilters[section.key].includes(
                    item.label,
                  );
                  return (
                    <label
                      key={item.label}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition"
                      style={{
                        borderColor: checked ? blue[400] : blue[100],
                        background: checked ? blue[50] : "#f9fafb",
                        color: checked ? blue[800] : "#374151",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleFilter(section.key, item.label)}
                        className="h-4 w-4 rounded"
                        style={{ accentColor: blue[600] }}
                      />
                      <span className="flex-1">{item.label}</span>
                      <span className="text-xs" style={{ color: "#9ca3af" }}>
                        ({item.count})
                      </span>
                    </label>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}
    </aside>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   BENEFITS BAR
═══════════════════════════════════════════════════════════════════════════ */
export function BenefitsBar({ routeSummary }) {
  const [activeMessage, setActiveMessage] = useState(0);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div
        className="flex flex-wrap items-center gap-2 rounded-2xl px-4 py-3"
        style={{ background: blue[50], border: `1px solid ${blue[200]}` }}
      >
        {benefitItems.map((item, i) => (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              setActiveMessage(i);
              setShowModal(true);
            }}
            className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold transition hover:brightness-95"
            style={{
              background: activeMessage === i ? blue[600] : blue[100],
              color: activeMessage === i ? "white" : blue[700],
            }}
          >
            <span style={{ color: activeMessage === i ? "white" : blue[600] }}>
              <BenefitIcon benefitKey={item.key} />
            </span>
            {item.shortTitle}
          </button>
        ))}
        <p className="ml-auto text-xs" style={{ color: blue[600] }}>
          {routeSummary}
        </p>
      </div>

      {showModal && (
        <ConfidenceModal
          activeItem={benefitItems[activeMessage]}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PROMOTION BANNER
═══════════════════════════════════════════════════════════════════════════ */
export function PromotionBanner() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(couponCode);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="flex flex-col gap-3 rounded-3xl p-5 sm:flex-row sm:items-center sm:justify-between"
      style={{
        background: `linear-gradient(135deg, ${blue[700]} 0%, ${blue[900]} 100%)`,
        boxShadow: `0 8px 24px rgba(30,58,138,0.30)`,
      }}
    >
      <div>
        <p
          className="text-xs font-bold uppercase tracking-widest"
          style={{ color: blue[300] }}
        >
          Limited-time offer
        </p>
        <p className="mt-1 text-base font-bold text-white">
          Save up to 20% on your first outstation trip
        </p>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className="flex items-center gap-3 rounded-2xl px-5 py-3 text-sm font-bold transition hover:brightness-110"
        style={{ background: "white", color: blue[700] }}
      >
        <span
          className="rounded-lg px-2 py-1 font-mono text-xs font-bold tracking-widest"
          style={{ background: blue[100], color: blue[800] }}
        >
          {couponCode}
        </span>
        {copied ? "✓ Copied!" : "Copy code"}
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CAB CARD
═══════════════════════════════════════════════════════════════════════════ */
export function CabCard({ cab, href }) {
  const fuelColor =
    cab.fuel === "Electric"
      ? blue[500]
      : cab.fuel === "Diesel" || cab.fuel === "Petrol"
        ? "#d97706"
        : "#059669";

  return (
    <article
      className="overflow-hidden rounded-3xl transition hover:shadow-lg"
      style={{
        background: "white",
        border: `1px solid ${blue[100]}`,
        boxShadow: "0 4px 20px rgba(37,99,235,0.06)",
      }}
    >
      <div className="flex flex-col gap-5 p-4 sm:p-5 md:flex-row md:items-start md:justify-between">
        {/* Left: image + info */}
        <div className="flex min-w-0 gap-4">
          <div
            className="overflow-hidden rounded-2xl shrink-0"
            style={{ background: blue[100] }}
          >
            <div className="flex h-24 w-24 items-center justify-center p-2">
              <CarIllustration />
            </div>
            <div
              className="px-3 py-1.5 text-center text-xs font-bold text-white"
              style={{ background: fuelColor }}
            >
              {cab.fuel}
            </div>
          </div>

          <div className="min-w-0 pt-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <h3
                className="text-lg font-bold leading-tight"
                style={{ color: "#111827" }}
              >
                {cab.name}
              </h3>
              <span
                className="rounded-md px-2 py-0.5 text-xs font-bold text-white"
                style={{ background: blue[600] }}
              >
                {cab.rating}/5
              </span>
            </div>
            <p className="text-sm" style={{ color: "#6b7280" }}>
              {cab.model}
            </p>
            <p className="mt-1 text-sm" style={{ color: "#374151" }}>
              {cab.ac ? "AC" : "Non AC"} · {cab.seats} Seats · {cab.category}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {cab.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ background: blue[50], color: blue[700] }}
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: pricing */}
        <div className="flex w-full flex-col items-start gap-3 md:w-auto md:min-w-[220px] md:items-end md:text-right">
          {cab.discount > 0 ? (
            <div className="text-xs">
              <span className="font-bold" style={{ color: "#059669" }}>
                {cab.discount}% Off
              </span>{" "}
              <span className="line-through" style={{ color: "#9ca3af" }}>
                {formatCurrency(cab.originalPrice)}
              </span>
            </div>
          ) : (
            <div className="text-xs font-semibold" style={{ color: "#059669" }}>
              Best available fare
            </div>
          )}

          <div>
            <div className="text-xl font-bold" style={{ color: "#111827" }}>
              {formatCurrency(cab.price)}
            </div>
            <div className="mt-0.5 text-sm" style={{ color: "#6b7280" }}>
              + {formatCurrency(cab.taxes)} taxes
            </div>
          </div>

          <div
            className="rounded-2xl px-4 py-3 text-xs"
            style={{ background: blue[50], color: "#475569" }}
          >
            Total estimate:{" "}
            <span className="font-bold" style={{ color: "#111827" }}>
              {formatCurrency(cab.price + cab.taxes)}
            </span>
          </div>

          <Link
            href={href}
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-2xl px-6 py-3 text-sm font-bold text-white transition hover:brightness-105 active:scale-[0.98] md:w-auto md:min-w-[160px]"
            style={{
              background: `linear-gradient(135deg, ${blue[500]}, ${blue[700]})`,
            }}
          >
            Select cab
          </Link>
        </div>
      </div>

      {cab.upsell && (
        <div
          className="border-t px-5 py-3 text-sm"
          style={{
            borderColor: blue[100],
            background: blue[50],
            color: "#334155",
          }}
        >
          <span className="font-bold" style={{ color: "#f59e0b" }}>
            +
          </span>{" "}
          {cab.upsell}
        </div>
      )}
    </article>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CHAT WIDGET
═══════════════════════════════════════════════════════════════════════════ */
export function ChatWidget() {
  const [open, setOpen] = useState(false);

  const quickReplies = [
    "Show only electric cabs",
    "Compare luggage-friendly options",
    "Help me complete my booking",
  ];

  return (
    <div className="fixed bottom-5 right-5 z-20">
      {open && (
        <div
          className="mb-3 w-72 overflow-hidden rounded-3xl"
          style={{
            background: "white",
            border: `1px solid ${blue[200]}`,
            boxShadow: "0 20px 60px rgba(37,99,235,0.18)",
          }}
        >
          {/* Chat header */}
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{
              background: `linear-gradient(135deg, ${blue[600]}, ${blue[800]})`,
            }}
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/70">
                Trip assistant
              </p>
              <h3 className="text-sm font-bold text-white">
                Need help before booking?
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full px-3 py-1 text-xs font-semibold text-white/80 transition hover:bg-white/20"
            >
              Close
            </button>
          </div>

          {/* Quick replies */}
          <div className="space-y-2 p-3">
            {quickReplies.map((text) => (
              <button
                key={text}
                type="button"
                className="w-full rounded-2xl px-4 py-2.5 text-left text-xs transition"
                style={{ background: blue[50], color: blue[800] }}
              >
                {text}
              </button>
            ))}
          </div>

          <p className="px-4 pb-3 pt-1 text-xs" style={{ color: "#94a3b8" }}>
            This assistant panel is ready for future API wiring.
          </p>
        </div>
      )}

      {/* FAB */}
      <button
        type="button"
        onClick={() => setOpen((c) => !c)}
        className="flex items-center gap-3 rounded-full px-4 py-2.5 transition hover:brightness-105"
        style={{
          background: "white",
          border: `1px solid ${blue[200]}`,
          boxShadow: "0 8px 24px rgba(37,99,235,0.16)",
        }}
      >
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full text-white"
          style={{
            background: `linear-gradient(135deg, ${blue[500]}, ${blue[700]})`,
          }}
        >
          <ChatBubbleIcon />
        </div>
        <span
          className="pr-2 text-sm font-semibold"
          style={{ color: blue[700] }}
        >
          Trip assistant
        </span>
      </button>
    </div>
  );
}