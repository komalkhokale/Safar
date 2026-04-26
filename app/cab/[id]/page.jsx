'use client'

import Link from 'next/link'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { ChatWidget } from '../../../components/Shared'
import { cabs } from '../../../data/cabs'

function formatCurrency(value) {
  return `Rs ${value.toLocaleString('en-IN')}`
}

function RupeeAmount({ value }) {
  return <span>{formatCurrency(value)}</span>
}

function formatDisplayDate(dateValue) {
  if (!dateValue) {
    return '26 Apr'
  }

  const date = new Date(`${dateValue}T00:00:00`)

  if (Number.isNaN(date.getTime())) {
    return dateValue
  }

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
  }).format(date)
}

function formatDisplayTime(timeValue) {
  if (!timeValue) {
    return '10:00 AM'
  }

  const [hours, minutes] = timeValue.split(':')
  const date = new Date()
  date.setHours(Number(hours), Number(minutes), 0, 0)

  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

function citySubtitle(city) {
  const cityStates = {
    Mumbai: 'Maharashtra',
    Pune: 'Maharashtra',
    Delhi: 'Delhi',
    Agra: 'Uttar Pradesh',
    Bengaluru: 'Karnataka',
    Hyderabad: 'Telangana',
    Chennai: 'Tamil Nadu',
    Ahmedabad: 'Gujarat',
    Jaipur: 'Rajasthan',
    Kolkata: 'West Bengal',
    Surat: 'Gujarat',
    Lucknow: 'Uttar Pradesh',
  }

  return cityStates[city] ? `${city}, ${cityStates[city]}` : city
}

function RouteConnector() {
  return (
    <div className="flex items-center gap-1.5 px-2 pt-8 text-[#a7b0ba]" aria-hidden="true">
      <span className="h-2 w-2 rounded-full border border-[#9aa6b2]" />
      <span className="h-px w-4 bg-[#a7b0ba]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#a7b0ba]" />
    </div>
  )
}

function CalendarIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 3.5v3M15 3.5v3M3.5 8h13M4.5 5h11c.8 0 1.5.7 1.5 1.5v9c0 .8-.7 1.5-1.5 1.5h-11c-.8 0-1.5-.7-1.5-1.5v-9C3 5.7 3.7 5 4.5 5Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

function InfoCircleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 8.4v4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="10" cy="6" r=".9" fill="currentColor" />
    </svg>
  )
}

function CabPreview({ fuel }) {
  const fuelBadgeClass = fuel === 'Electric' ? 'bg-[#0d96ff]' : fuel === 'CNG' ? 'bg-[#03a887]' : 'bg-[#e28724]'

  return (
    <div className="overflow-hidden rounded-[12px] bg-[#eaf4ff]">
      <div className="flex h-[54px] w-[74px] items-center justify-center">
        <svg className="h-10 w-[64px]" viewBox="0 0 160 80" fill="none" aria-hidden="true">
          <path d="M41 25h42c8 0 16 3 22 8l11 9c4 3 6 8 6 13v5H27v-9c0-4 1-8 4-11l10-11c2-3 6-4 10-4Z" fill="#7db0da" />
          <path d="M54 28h19c7 0 14 3 19 8l7 7H43l6-9c1-4 3-6 5-6Z" fill="#0f172a" />
          <path d="M24 52h104c3 0 6 2 6 5v5H18v-5c0-3 3-5 6-5Z" fill="#4d84b5" />
          <circle cx="44" cy="63" r="10" fill="#1f2937" />
          <circle cx="44" cy="63" r="5" fill="#f8fafc" />
          <circle cx="114" cy="63" r="10" fill="#1f2937" />
          <circle cx="114" cy="63" r="5" fill="#f8fafc" />
          <path d="M12 45h16v9H10c-2 0-4-2-4-4v-1c0-2 3-4 6-4Z" fill="#e0565b" />
          <path d="M134 47h13c4 0 7 3 7 7v1h-20v-8Z" fill="#ffcc4d" />
        </svg>
      </div>
      <div className={`px-2 py-1 text-center text-[12px] font-semibold text-white ${fuelBadgeClass}`}>
        {fuel}
      </div>
    </div>
  )
}

function CabDetailSummary({ cab, trip }) {
  return (
    <section className="overflow-hidden rounded-[18px] bg-[#ffedca] shadow-[0_18px_50px_rgba(15,23,42,0.08)] ring-1 ring-black/5">
      <div className="bg-[#eaf6ff] px-4 py-4 sm:px-5">
        <p className="text-[14px] font-medium text-[#122033]">{trip.tripType}</p>

        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start">
          <div className="min-w-[130px]">
            <p className="text-[16px] font-bold leading-tight text-black">{trip.from}</p>
            <p className="mt-1 text-[13px] text-[#26313f]">{citySubtitle(trip.from)}</p>
          </div>

          <RouteConnector />

          <div className="min-w-[130px]">
            <p className="text-[16px] font-bold leading-tight text-black">{trip.to}</p>
            <p className="mt-1 text-[13px] text-[#26313f]">{citySubtitle(trip.to)}</p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-[13px] font-bold text-[#122033]">
          <CalendarIcon />
          <span>{formatDisplayDate(trip.date)}, {formatDisplayTime(trip.time)}</span>
        </div>
      </div>

      <div className="flex flex-col gap-4 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[17px] font-bold leading-tight text-black">{cab.name}</h1>
            <span className="rounded-[4px] bg-[#065fc5] px-2 py-0.5 text-[12px] font-bold text-white">
              {cab.rating}/5
            </span>
            <span className="text-[12px] text-[#26313f]">160 reviews</span>
          </div>
          <p className="mt-1 text-[13px] text-black">{cab.model}</p>
          <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.02em] text-black">
            {cab.category} <span className="font-normal">-</span> {cab.ac ? 'AC' : 'Non AC'} <span className="font-normal">-</span> {cab.seats} Seats
          </p>
        </div>

        <CabPreview fuel={cab.fuel} />
      </div>

      <div className="flex items-center gap-2 px-4 py-3 text-[13px] text-black sm:px-5">
        <InfoCircleIcon />
        <span>Cab operator will be assigned on booking completion</span>
      </div>
    </section>
  )
}

function CabLineIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 15h14l-1.3-4.8A3 3 0 0 0 14.8 8H9.2a3 3 0 0 0-2.9 2.2L5 15Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M4 15h16v4H4v-4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M7 19v1.5M17 19v1.5M7.5 15.1v.1M16.5 15.1v.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function ReceiptIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21V3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9.7 8h4.6M9.7 12h4.6M9.7 16h2.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function DriverIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8.5" r="3.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5.5 19c1.3-3.1 3.5-4.7 6.5-4.7s5.2 1.6 6.5 4.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8.4 7.9c1.8-.8 5.4-.8 7.2 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.8v4.7l3.2 1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function FuelIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 20V5.8C7 4.8 7.8 4 8.8 4h5.4c1 0 1.8.8 1.8 1.8V20" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6 20h11M9 8h5M16 8.5h1.4c1 0 1.8.8 1.8 1.8v5.4c0 .8.6 1.4 1.4 1.4s1.4-.6 1.4-1.4V9.2l-2.4-2.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function OfferBadgeIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 2.4 12 4l2.5-.1 1 2.3 2.3 1-.1 2.5 1.5 2-1.5 2 .1 2.5-2.3 1-1 2.3-2.5-.1-2 1.5-2-1.5-2.5.1-1-2.3-2.3-1 .1-2.5-1.5-2 1.5-2-.1-2.5 2.3-1 1-2.3 2.5.1L10 2.4Z" fill="currentColor" />
      <path d="m7.2 12.8 5.6-5.6" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

const inclusionItems = [
  {
    title: '148 Km included',
    text: 'Rs 11.2/km will apply beyond the included kms',
    icon: <CabLineIcon />,
  },
  {
    title: 'Toll, tax and other charges',
    text: 'Toll, State Tax, Parking charges are included',
    icon: <ReceiptIcon />,
  },
  {
    title: 'Driver allowance',
    text: 'Driver food and accommodation charges are included',
    icon: <DriverIcon />,
  },
  {
    title: 'Waiting time upto 30 mins for pickup',
    text: 'Rs 1/min post 30 mins',
    icon: <ClockIcon />,
  },
  {
    title: 'Fuel charges included',
    text: 'Fuel cost for your trip is included in the fare',
    icon: <FuelIcon />,
  },
]

const couponItems = [
  {
    code: 'MMTDEAL',
    text: 'Get flat Rs. 107 off on your cab booking!',
  },
  {
    code: 'MEGA-SALE',
    text: 'Save Rs. 71 instantly on this cab booking. Hurry, limited-time offer!',
  },
]

function InclusionCard() {
  return (
    <section className="overflow-hidden rounded-[24px] bg-white shadow-[0_18px_50px_rgba(15,23,42,0.08)] ring-1 ring-black/5">
      <div className="px-5 pt-5 sm:px-6">
        <h2 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#5f6673]">Inclusions</h2>
        <div className="mt-3 divide-y divide-[#edf0f3]">
          {inclusionItems.map((item) => (
            <div key={item.title} className="flex gap-4 py-4">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e8fbfb] text-[#008e97]">
                {item.icon}
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#0f172a]">{item.title}</p>
                <p className="mt-0.5 text-[13px] leading-5 text-[#334155]">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CouponPanel({ selectedCoupon, onSelectCoupon }) {
  return (
    <section className="rounded-[22px] bg-white p-4 shadow-[0_18px_50px_rgba(15,23,42,0.08)] ring-1 ring-black/5">
      <h2 className="text-[16px] font-bold text-[#0f172a]">Coupon & Offers</h2>

      <div className="mt-2 divide-y divide-[#d6d6d6]">
        {couponItems.map((coupon) => (
          <label key={coupon.code} className="flex cursor-pointer gap-3 py-4">
            <input
              type="radio"
              name="coupon"
              checked={selectedCoupon === coupon.code}
              onChange={() => onSelectCoupon(coupon.code)}
              className="mt-1 h-5 w-5 accent-[#0b8ef0]"
            />
            <div>
              <span className="inline-flex items-center gap-1 rounded-[5px] border border-dashed border-[#00a7a1] bg-[#f1ffff] px-2 py-1 text-[12px] font-black text-[#102033]">
                <OfferBadgeIcon />
                {coupon.code}
              </span>
              <p className="mt-2 text-[12px] leading-5 text-[#4b5563]">{coupon.text}</p>
            </div>
          </label>
        ))}
      </div>

      <div className="mt-1 flex min-h-[50px] overflow-hidden rounded-[10px] border border-[#d1d5db] bg-white">
        <input
          className="min-w-0 flex-1 px-4 text-[14px] font-bold uppercase text-[#111827] outline-none placeholder:text-[#777]"
          placeholder="Enter a coupon"
        />
        <button type="button" className="px-4 text-[14px] font-bold uppercase text-[#a5a8ad]">
          Apply
        </button>
      </div>
    </section>
  )
}

const emptyTravelerDetails = {
  pickup: '',
  name: '',
  gender: 'Male',
  mobile: '',
  email: '',
  usePickupAsBilling: true,
}

function TravelerDetails({ details, isSaved, onChange, onSave }) {
  const [isOpen, setIsOpen] = useState(false)

  function handleSave() {
    setIsOpen(true)
    onSave()
  }

  return (
    <section className="rounded-[24px] bg-white p-4 shadow-[0_18px_50px_rgba(15,23,42,0.08)] ring-1 ring-black/5 sm:p-5">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span>
          <span className="block text-[17px] font-bold text-[#0f172a]">Traveller Details</span>
          <span className="mt-1 block text-[12px] font-semibold text-[#64748b]">
            {isSaved ? `${details.name} details saved` : 'Add traveller details to enable payment'}
          </span>
        </span>
        <span className="rounded-full bg-[#eef8ff] px-3 py-1 text-[12px] font-bold text-[#008cff]">
          {isOpen ? 'Hide' : 'Add'}
        </span>
      </button>

      {isOpen ? (
        <div className="mt-4">
          <label className="block">
            <span className="mb-1.5 block text-[12px] font-bold text-[#0f172a]">Pickup Details</span>
            <input
              value={details.pickup}
              onChange={(event) => onChange('pickup', event.target.value)}
              className="h-12 w-full rounded-[8px] border border-[#d0d3d8] bg-[#f7f7f8] px-4 text-[13px] font-bold text-[#0f172a] outline-none transition focus:border-[#1490e8] focus:bg-white"
              placeholder="Enter pickup location"
            />
          </label>

          <div className="mt-4">
            <p className="mb-2 text-[12px] font-bold text-[#0f172a]">Traveler Contact Details</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={details.name}
                onChange={(event) => onChange('name', event.target.value)}
                className="h-12 min-w-0 rounded-[8px] border border-[#d0d3d8] bg-[#f7f7f8] px-4 text-[13px] font-bold text-[#0f172a] outline-none focus:border-[#1490e8] focus:bg-white"
                placeholder="Full name"
              />
              <select
                value={details.gender}
                onChange={(event) => onChange('gender', event.target.value)}
                className="h-12 min-w-0 rounded-[8px] border border-[#d0d3d8] bg-[#f7f7f8] px-4 text-[13px] font-bold text-[#0f172a] outline-none focus:border-[#1490e8] focus:bg-white"
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
              <input
                value={details.mobile}
                onChange={(event) => onChange('mobile', event.target.value)}
                className="h-12 min-w-0 rounded-[8px] border border-[#d0d3d8] bg-[#f7f7f8] px-4 text-[13px] font-bold text-[#0f172a] outline-none focus:border-[#1490e8] focus:bg-white"
                placeholder="Mobile no. +91 -"
              />
              <input
                value={details.email}
                onChange={(event) => onChange('email', event.target.value)}
                className="h-12 min-w-0 rounded-[8px] border border-[#d0d3d8] bg-[#f7f7f8] px-4 text-[13px] font-bold text-[#0f172a] outline-none focus:border-[#1490e8] focus:bg-white"
                placeholder="Email id"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            <p className="text-[13px] text-[#0f172a]">Or</p>
            <button type="button" className="w-fit text-[12px] font-bold uppercase text-[#008cff]">
              Login to existing account
            </button>
            <label className="flex items-center gap-2 text-[14px] text-[#0f172a]">
              <input
                type="checkbox"
                checked={details.usePickupAsBilling}
                onChange={(event) => onChange('usePickupAsBilling', event.target.checked)}
                className="h-4 w-4 rounded accent-[#0b8ef0]"
              />
              Use pickup location as billing address
            </label>
            <button
              type="button"
              onClick={handleSave}
              className="h-12 w-full rounded-[8px] bg-[#008cff] px-5 text-[14px] font-black uppercase text-white transition hover:bg-[#0879ce] sm:w-fit"
            >
              Save Detail
            </button>
          </div>
        </div>
      ) : null}
    </section>
  )
}

function PaymentPanel({ cab, paymentType, onPaymentTypeChange, canPay, validationMessage, onPayNow }) {
  const total = cab.price + cab.taxes
  const driverCharges = Math.max(250, Math.round(cab.price * 0.18))
  const taxesAndFees = cab.taxes
  const baseFare = Math.max(0, total - driverCharges - taxesAndFees)
  const partPay = Math.max(199, Math.round(total * 0.23))

  return (
    <aside className="space-y-4 lg:sticky lg:top-5">
      <section className="rounded-[22px] bg-white p-4 shadow-[0_18px_50px_rgba(15,23,42,0.08)] ring-1 ring-black/5">
        <h2 className="text-[16px] font-bold text-[#0f172a]">Payment options</h2>

        <div className="mt-4 space-y-4">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="radio"
              name="payment"
              checked={paymentType === 'part'}
              onChange={() => onPaymentTypeChange('part')}
              className="mt-1 h-5 w-5 accent-[#0b8ef0]"
            />
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-bold text-[#0f172a]">Part Pay</span>
              <span className="block text-[11px] text-[#6b7280]">Pay rest to the driver</span>
            </span>
            <span className="text-[14px] font-bold text-[#0f172a]">
              <RupeeAmount value={partPay} />
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="radio"
              name="payment"
              checked={paymentType === 'full'}
              onChange={() => onPaymentTypeChange('full')}
              className="mt-1 h-5 w-5 accent-[#0b8ef0]"
            />
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-bold text-[#0f172a]">Full Pay</span>
              <span className="block text-[11px] text-[#6b7280]">Full amount</span>
            </span>
            <span className="text-[14px] font-bold text-[#0f172a]">
              <RupeeAmount value={total} />
            </span>
          </label>
        </div>

        <button
          type="button"
          onClick={onPayNow}
          disabled={!canPay}
          className={`mt-5 inline-flex h-12 w-full items-center justify-center rounded-[8px] px-5 text-[15px] font-black uppercase text-white shadow-[0_14px_26px_rgba(0,117,255,0.22)] transition ${
            canPay
              ? 'bg-[linear-gradient(90deg,#4bb6f3_0%,#045af3_100%)] hover:brightness-105'
              : 'cursor-not-allowed bg-[#aeb8c5]'
          }`}
        >
          Pay Now
        </button>

        {!canPay ? <p className="mt-2 text-[12px] font-semibold text-[#d13f3f]">{validationMessage}</p> : null}

        <div className="mt-5 border-t border-[#d6d6d6] pt-5">
          <button type="button" className="mx-auto flex items-center gap-2 text-[15px] font-bold text-[#008cff]">
            Hide Fare Break up
            <span aria-hidden="true">⌃</span>
          </button>
        </div>

        <div className="mt-6 rounded-[12px] bg-[#f8f8f8] p-3">
          <div className="space-y-2.5 text-[12px]">
            <div className="flex justify-between gap-3">
              <span>Base Fare</span>
              <strong>
                <RupeeAmount value={baseFare} />
              </strong>
            </div>
            <div className="flex justify-between gap-3">
              <span>Driver Charges</span>
              <strong>
                <RupeeAmount value={driverCharges} />
              </strong>
            </div>
            <div className="flex justify-between gap-3">
              <span>Taxes & Fees</span>
              <strong>
                <RupeeAmount value={taxesAndFees} />
              </strong>
            </div>
          </div>
          <div className="mt-3 flex justify-between gap-3 border-t border-[#d6d6d6] pt-3 text-[14px] font-bold">
            <span>Total</span>
            <span>
              <RupeeAmount value={total} />
            </span>
          </div>
        </div>
      </section>
    </aside>
  )
}

export default function CabDetail() {
  const { id } = useParams()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [selectedCoupon, setSelectedCoupon] = useState('MMTDEAL')
  const [paymentType, setPaymentType] = useState('part')
  const [travelerDetails, setTravelerDetails] = useState(emptyTravelerDetails)
  const [detailsSaved, setDetailsSaved] = useState(false)
  const cab = cabs.find((item) => String(item.id) === String(id))

  if (!cab) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-7 lg:px-8">
        <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-black/5">
          <h1 className="text-[22px] font-bold text-[#121926]">Cab not found</h1>
          <p className="mt-2 text-[#5b6472]">The selected cab could not be loaded.</p>
          <Link
            href="/search"
            className="mt-5 inline-flex rounded-xl bg-[#1aa0ee] px-5 py-2.5 text-[13px] font-bold text-white"
          >
            Back To Search
          </Link>
        </div>
      </div>
    )
  }

  const total = cab.price + cab.taxes
  const trip = {
    tripType: searchParams.get('tripType') || 'Outstation One Way Trip',
    from: searchParams.get('from') || 'Mumbai',
    to: searchParams.get('to') || 'Pune',
    date: searchParams.get('date') || '2026-04-26',
    time: searchParams.get('time') || '10:00',
  }
  const requiredTravelerFields = ['pickup', 'name', 'mobile', 'email']
  const travelerComplete = requiredTravelerFields.every((field) => travelerDetails[field].trim())
  const canPay = travelerComplete && detailsSaved
  const validationMessage = travelerComplete
    ? 'Please save traveller details before payment.'
    : 'Please fill traveller details before payment.'

  function handleTravelerChange(field, value) {
    setTravelerDetails((current) => ({ ...current, [field]: value }))
    setDetailsSaved(false)
  }

  function handleSaveTravelerDetails() {
    setDetailsSaved(travelerComplete)
  }

  function handlePayNow() {
    if (!canPay) {
      return
    }

    const params = new URLSearchParams({
      cab: cab.name,
      model: cab.model,
      total: String(total),
      paymentType,
      tripType: trip.tripType,
      from: trip.from,
      to: trip.to,
      date: trip.date,
      time: trip.time,
      pickup: travelerDetails.pickup,
      name: travelerDetails.name,
      gender: travelerDetails.gender,
      mobile: travelerDetails.mobile,
      email: travelerDetails.email,
    })

    router.push(`/confirm?${params.toString()}`)
  }

  return (
    <div className="min-h-screen bg-[#f2f2f2] px-4 py-5 text-[#0f172a] sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/search"
            className="inline-flex w-fit items-center rounded-full border border-[#cfd8e3] bg-white px-4 py-2 text-[13px] font-bold text-[#245676] shadow-sm transition hover:border-[#8bcfff] hover:text-[#0b7cc4]"
          >
            Back to cab list
          </Link>

          <div className="rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#475569] shadow-sm ring-1 ring-black/5">
            {cab.name} - {cab.model} - <RupeeAmount value={total} />
          </div>
        </div>

        <main className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-5">
            <CabDetailSummary cab={cab} trip={trip} />
            <InclusionCard />
            <TravelerDetails
              details={travelerDetails}
              isSaved={detailsSaved}
              onChange={handleTravelerChange}
              onSave={handleSaveTravelerDetails}
            />

            <p id="policies" className="px-1 text-[12px] leading-6 text-[#0f172a]">
              By proceeding to book, I agree to CognexiaSafer&apos;s{' '}
              <Link href="#" className="text-[#008cff]">Privacy Policy</Link>,{' '}
              <Link href="#" className="text-[#008cff]">User Agreement</Link>,{' '}
              <Link href="#" className="text-[#008cff]">Terms of Service</Link>, &{' '}
              <Link href="#" className="text-[#008cff]">Cancellation Rules</Link>
            </p>
          </div>

          <div className="space-y-5">
            <CouponPanel selectedCoupon={selectedCoupon} onSelectCoupon={setSelectedCoupon} />
            <PaymentPanel
              cab={cab}
              paymentType={paymentType}
              onPaymentTypeChange={setPaymentType}
              canPay={canPay}
              validationMessage={validationMessage}
              onPayNow={handlePayNow}
            />
          </div>
        </main>
      </div>

      <ChatWidget />
    </div>
  )
}
