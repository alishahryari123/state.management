
import React, { createContext, useContext, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import useFech from '../hooks/useFech'
import axios from 'axios';
import toast from 'react-hot-toast';



const HotelContext = createContext()
const BASE_URL ="http://localhost:5000/hotels"


function HotelsProvider({ children }) {
  const [currentHotel, setCurrentHotel] = useState({});
  const [isLoadingCurrentHotel, setIsLoadingCurrentHotel] = useState(false);


  const [searchParams] = useSearchParams()

  const destination = searchParams.get('destination')

  let room = 1

  try {
    const option = JSON.parse(
      searchParams.get('option') || '{}'
    )

    room = Number(option.room) || 1
  } catch {
    room = 1
  }

  const params = new URLSearchParams()

  if (destination) {
    params.set('smart_location_like', destination)
  }

  params.set('bedrooms_gte', String(room))

  const { isLoading, data: hotels } = useFech(
   BASE_URL,
    params.toString()
  );

  async function getHotel(id) {
    setIsLoadingCurrentHotel(true);
    try {
      const { data } = await axios.get(`${BASE_URL}/${id}`);
      setCurrentHotel(data);
      
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoadingCurrentHotel(false);
     }
  }

  return (
    <HotelContext.Provider value={{ isLoading, hotels, currentHotel, getHotel, isLoadingCurrentHotel }}>
      {children}
    </HotelContext.Provider>
  )
}

export default HotelsProvider

export function useHotels() {
  return useContext(HotelContext)
}
