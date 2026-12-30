
import './App.css'
import Header from './component/Header/Header'
import LocationList from './component/locationList/LocationList'
import { Toaster } from "react-hot-toast"
import { Route, Routes } from 'react-router-dom'
import AppLayout from "./component/AppLayout/AppLayout.jsx";
import Hotels from './component/Hotels/Hotels'
import HotelsProvider from './component/context/hotelProvider.jsx'
import SingleHotel from './component/SingleHotel/SingleHotel.jsx'
import Bookmark from './component/Bookmark/Bookmark.jsx'
import BookmarkLayout from './component/BookmarkLayout/BookmarkLayout.jsx'
import BookmarkListProvider from "./component/context/BookmarlListContex.jsx"
import SingleBookmark from './component/SingleBookmark/SingleBookmark.jsx'
import AddNewBookmark from './component/AddNewBookmark/AddNewBookmark.jsx'

function App() {
  return (
    <BookmarkListProvider>
      <HotelsProvider>
        <Toaster />
        <Header />
        <Routes>
          <Route path='/' element={<LocationList />} />
          <Route path='/hotels' element={<AppLayout />}>
            <Route index element={<Hotels />} />
            <Route path=':id' element={<SingleHotel />} />
          </Route>
          <Route path='/bookmark' element={<BookmarkLayout />}>
            <Route index element={<Bookmark/>} />
            <Route path=':id' element={<div>{<SingleBookmark />}</div>} />
            <Route path='add' element={<AddNewBookmark/>} />
          </Route>
        </Routes>
      </HotelsProvider>                                            
  </BookmarkListProvider>
  )
}

export default App

