import { useState } from 'react'
import './App.css'
import Header from './component/Header/Header'
import LocationList from './component/locationList/LocationList'
import { Toaster } from "react-hot-toast";
import { Route, Routes } from 'react-router-dom';
import AppLayout from './component/appLayout/AppLayout';
import Hotels from './component/Hotels/Hotels';

function App() {


  return (
    <>
      <Toaster/>
      <Header />
      <Routes>
        <Route path='/' element={<LocationList />} />
        <Route path='/hotels' element={<AppLayout/>}>
          <Route index element={<Hotels/>} />
          <Route path=':id' element={<div>single hotels</div> } />
        </Route>
      </Routes>
      {/* <LocationList/> */}
    </>
  )
}

export default App
