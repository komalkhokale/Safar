// FlightCard.jsx — API-ready React Component
import React from 'react'

const mockFlight = {
  route: { from: "New Delhi", to: "Bengaluru" },
  date: "Tuesday, Apr 28",
  duration: "2h 55m",
  stops: "Non Stop",
  airline: { name: "IndiGo", code: "6E 176", aircraft: "Airbus A321", fareType: "Economy > SAVER" },
  departure: { time: "13:15", city: "New Delhi", airport: "Indira Gandhi International Airport", terminal: "Terminal 1" },
  arrival: { time: "16:10", city: "Bengaluru", airport: "Bengaluru International Airport", terminal: "Terminal 1" },
  baggage: { cabin: "7 Kgs (1 piece only) / Adult", checkin: "15 Kgs (1 piece only) / Adult" },
  cancellation: { penalty: "USD 94.88", cancelBy: "28 Apr 13:15", routeCode: "DEL - BLR" },
}

export default function FlightCard({ flight = mockFlight }) {
  const { route, date, duration, stops, airline, departure, arrival, baggage, cancellation } = flight
  return (
    <div className="p-4 max-w-2xl mx-auto flex flex-col gap-3">
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
          <h2 className="font-medium text-base">{route.from} → {route.to}</h2>
          <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded">CANCELLATION FEES APPLY</span>
        </div>
        <div className="flex justify-between items-center px-4 py-2 border-b border-gray-100">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>{date}</span>
            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">{stops} · {duration}</span>
          </div>
          <span className="text-xs text-blue-600 cursor-pointer">View Fare Rules</span>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 border-b border-gray-100">
          <div className="w-7 h-7 bg-blue-700 rounded flex items-center justify-center">
            <span className="text-white text-xs font-medium">6E</span>
          </div>
          <div>
            <p className="text-sm font-medium">{airline.name}</p>
            <div className="flex gap-1 mt-0.5">
              <Badge>{airline.code}</Badge>
              <Badge>{airline.aircraft}</Badge>
            </div>
          </div>
          <span className="ml-auto text-xs text-blue-600">{airline.fareType}</span>
        </div>
        <div className="px-4 py-4">
          <TimelineStop time={departure.time} city={departure.city} airport={departure.airport} terminal={departure.terminal} duration={duration} showLine />
          <TimelineStop time={arrival.time} city={arrival.city} airport={arrival.airport} terminal={arrival.terminal} />
        </div>
        <div className="flex gap-5 px-4 py-2 border-t border-gray-100 text-xs text-gray-500">
          <span>🧳 Cabin: {baggage.cabin}</span>
          <span>🔒 Check-In: {baggage.checkin}</span>
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
          <h3 className="text-sm font-medium">Cancellation & Date Change Policy</h3>
          <span className="text-xs text-blue-600">View Policy</span>
        </div>
        <div className="px-4 py-3 text-sm flex justify-between">
          <span className="text-gray-500">Cancellation Penalty</span>
          <span className="font-medium">{cancellation.penalty}</span>
        </div>
      </div>
    </div>
  )
}

function Badge({ children }) {
  return <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">{children}</span>
}

function TimelineStop({ time, city, airport, terminal, duration, showLine }) {
  return (
    <div className="grid grid-cols-[56px_1fr] gap-x-3 mb-2">
      <span className="text-sm font-medium pt-1">{time}</span>
      <div className="flex gap-3">
        <div className="flex flex-col items-center">
          <div className="w-2.5 h-2.5 rounded-full border-2 border-gray-400 mt-1 bg-white" />
          {showLine && <div className="w-px flex-1 bg-gray-200 my-1" />}
        </div>
        <div>
          <p className="text-sm font-medium">{city}</p>
          <p className="text-xs text-gray-400">{airport}, {terminal}</p>
          {duration && <p className="text-xs text-gray-400">{duration}</p>}
        </div>
      </div>
    </div>
  )
}