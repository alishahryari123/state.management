import React from 'react'
import { Outlet } from 'react-router-dom'

function AppLayout() {
  return (
      <div className='applayout flex justify-around  mx-auto'>
          <div className='sidbar'>
              <Outlet/>
          </div>
          <div className='mapContailner'>map </div>
      
    </div>
  )
}

export default AppLayout
