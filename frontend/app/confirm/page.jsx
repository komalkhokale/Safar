'use client'

import Link from 'next/link'
import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

const nextSteps = [
  'Driver and cab details will be shared shortly',
  'Pickup reminders will be sent to your mobile number',
  'Support is available if you need to edit your trip',
]

function formatCurrency(value) {
  const amount = Number(value)

  if (Number.isNaN(amount)) {
    return 'Rs 0'
  }

  return `Rs ${amount.toLocaleString('en-IN')}`
}

function DetailRow({ label, value }) {
  return (
    <div className="rounded-[16px] border border-[#e5edf5] bg-[#f8fbfd] px-4 py-3">
      <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#1aa0ee]">{label}</p>
      <p className="mt-1 break-words text-[15px] font-semibold text-[#121926]">{value || 'Not provided'}</p>
    </div>
  )
}

function escapePdfText(value) {
  return String(value || '')
    .replaceAll('\\', '\\\\')
    .replaceAll('(', '\\(')
    .replaceAll(')', '\\)')
}

function createPdfLine(text, x, y, fontSize = 12) {
  return `BT /F1 ${fontSize} Tf 1 0 0 1 ${x} ${y} Tm (${escapePdfText(text)}) Tj ET`
}

function buildTicketPdf(ticket) {
  const encoder = new TextEncoder()
  const lines = [
    createPdfLine('CAB BOOKING TICKET', 56, 792, 22),
    createPdfLine('Booking confirmed', 56, 764, 13),
    createPdfLine(`Booking ID: ${ticket.bookingId}`, 56, 724, 12),
    createPdfLine(`Cab: ${ticket.cab} ${ticket.model}`, 56, 694, 12),
    createPdfLine(`Amount: ${formatCurrency(ticket.total)} (${ticket.paymentType})`, 56, 670, 12),
    createPdfLine(`Trip: ${ticket.tripType}`, 56, 646, 12),
    createPdfLine(`Route: ${ticket.from} to ${ticket.to}`, 56, 622, 12),
    createPdfLine(`Pickup Time: ${ticket.date} at ${ticket.time}`, 56, 598, 12),
    createPdfLine(`Pickup Location: ${ticket.pickup || 'Not provided'}`, 56, 574, 12),
    createPdfLine(`Traveller: ${ticket.name || 'Not provided'} (${ticket.gender || 'Not provided'})`, 56, 550, 12),
    createPdfLine(`Mobile: ${ticket.mobile || 'Not provided'}`, 56, 526, 12),
    createPdfLine(`Email: ${ticket.email || 'Not provided'}`, 56, 502, 12),
    createPdfLine('Keep this ticket for your trip.', 56, 458, 11),
  ]

  const contentStream = lines.join('\n')
  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Count 1 /Kids [3 0 R] >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj',
    '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    `5 0 obj << /Length ${contentStream.length} >> stream\n${contentStream}\nendstream endobj`,
  ]

  let pdf = '%PDF-1.4\n'
  const offsets = [0]

  for (const object of objects) {
    offsets.push(pdf.length)
    pdf += `${object}\n`
  }

  const xrefOffset = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n`
  pdf += '0000000000 65535 f \n'

  for (let index = 1; index < offsets.length; index += 1) {
    pdf += `${String(offsets[index]).padStart(10, '0')} 00000 n \n`
  }

  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`

  return new Blob([encoder.encode(pdf)], { type: 'application/pdf' })
}

function ConfirmContent() {
  const searchParams = useSearchParams()
  const ticket = {
    cab: searchParams.get('cab') || 'Selected cab',
    model: searchParams.get('model') || 'or similar',
    total: searchParams.get('total') || '0',
    paymentType: searchParams.get('paymentType') === 'full' ? 'Full Pay' : 'Part Pay',
    tripType: searchParams.get('tripType') || 'Outstation One Way Trip',
    from: searchParams.get('from') || 'Mumbai',
    to: searchParams.get('to') || 'Pune',
    date: searchParams.get('date') || '2026-04-26',
    time: searchParams.get('time') || '10:00',
    pickup: searchParams.get('pickup') || '',
    name: searchParams.get('name') || '',
    gender: searchParams.get('gender') || '',
    mobile: searchParams.get('mobile') || '',
    email: searchParams.get('email') || '',
    bookingId: searchParams.get('bookingId') || '#12345',
  }

  function handleDownloadTicket() {
    const blob = buildTicketPdf(ticket)
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `cab-booking-ticket-${ticket.bookingId.replaceAll(/[^a-zA-Z0-9-]/g, '') || 'confirmed'}.pdf`
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#eef7ff_0%,#f7fbff_24%,#f4f5f7_100%)] px-4 py-6 sm:px-7 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-4xl">
        <div className="rounded-[24px] bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.08)] ring-1 ring-black/5 sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1aa0ee]">Success</p>
              <h1 className="mt-3 text-[24px] font-bold text-[#121926] sm:text-[28px]">Booking confirmed</h1>
              <p className="mt-3 max-w-xl text-[#5b6472]">
                Your cab has been reserved successfully. Your saved traveller details are shown on this ticket.
              </p>
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#e8f7ff] text-2xl font-bold text-[#1aa0ee]">
              OK
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[20px] bg-[#f8fbfd] p-4">
              <p className="text-sm text-[#5b6472]">Booking ID</p>
              <p className="mt-1 text-[22px] font-bold text-[#121926]">{ticket.bookingId}</p>
              <p className="mt-3 text-[13px] text-[#64748b]">Keep this ID handy for support or trip updates.</p>
            </div>

            <div className="rounded-[20px] border border-[#e5edf5] bg-white p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1aa0ee]">What happens next</p>
              <div className="mt-4 space-y-3">
                {nextSteps.map((step) => (
                  <div key={step} className="flex items-start gap-3 text-[13px] text-[#334155]">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#1aa0ee]" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <section className="mt-5 rounded-[20px] border border-[#e5edf5] bg-white p-4">
            <h2 className="text-[18px] font-bold text-[#121926]">Ticket details</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <DetailRow label="Cab" value={`${ticket.cab} ${ticket.model}`} />
              <DetailRow label="Amount" value={`${formatCurrency(ticket.total)} (${ticket.paymentType})`} />
              <DetailRow label="Trip" value={`${ticket.tripType}: ${ticket.from} to ${ticket.to}`} />
              <DetailRow label="Pickup Time" value={`${ticket.date} at ${ticket.time}`} />
              <DetailRow label="Pickup Location" value={ticket.pickup} />
              <DetailRow label="Traveller" value={`${ticket.name} (${ticket.gender})`} />
              <DetailRow label="Mobile" value={ticket.mobile} />
              <DetailRow label="Email" value={ticket.email} />
            </div>
          </section>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleDownloadTicket}
              className="inline-flex w-full items-center justify-center rounded-[18px] bg-[#121926] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#243044]"
            >
              Download Ticket PDF
            </button>
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center rounded-[18px] border border-[#cfe4f5] px-5 py-3 text-sm font-bold text-[#145d8f] transition hover:border-[#9fd3f0] hover:bg-[#f5fbff]"
            >
              Back to home
            </Link>
            <Link
              href="/search"
              className="inline-flex w-full items-center justify-center rounded-[18px] bg-[#1aa0ee] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0f91dd]"
            >
              Book another cab
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function ConfirmFallback() {
  return <div className="min-h-screen bg-[#f4f5f7]" />
}

export default function Confirm() {
  return (
    <Suspense fallback={<ConfirmFallback />}>
      <ConfirmContent />
    </Suspense>
  )
}
