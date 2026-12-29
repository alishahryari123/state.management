import React from 'react'
import { Outlet } from 'react-router-dom'
import Map from '../Map/Map'
import {useBookmark }from "../context/BookmarlListContex"




function BookmarkLayout() {
    const { bookmarks=[] } = useBookmark();
  return (
      <>
          <div className='applayoyut grid grid-cols-2 gap-6 mx-auto px-5'>
              <div className='sidbar min-w-0'>
                  <Outlet/>
            
              </div>
              <Map markerLocations={bookmarks}/>
          </div> 
       
    </>
  )
}

export default BookmarkLayout
// state=>bookmarkList=>global