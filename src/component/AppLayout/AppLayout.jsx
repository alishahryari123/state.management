
import React from 'react'
import { Outlet } from 'react-router-dom'
import Map from '../Map/Map'
import { useHotels } from '../context/hotelProvider'

function AppLayout() {
  const { hotels } = useHotels();
  return (
    <div className="grid grid-cols-2 gap-6 mx-auto px-5">

      <div className="min-w-0">
        <Outlet />
      </div>

      <div className="min-w-0" style={{ height: '600px' }}>
        <Map markerLocations={hotels}/>
      </div>

    </div>
  )
}

export default AppLayout

