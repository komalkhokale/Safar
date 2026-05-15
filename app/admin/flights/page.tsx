import FlightCard from '@/components/admin/flights/Flightcard'
import AirlineRevenue from '@/components/admin/flights/AirlineRevenue'
import React from 'react'
import Piechart from '@/components/admin/flights/Piechart'

function page() {
  return (
    <>
<Piechart/>
    <AirlineRevenue/>
    <FlightCard/>
    </>
  )
}

export default page
