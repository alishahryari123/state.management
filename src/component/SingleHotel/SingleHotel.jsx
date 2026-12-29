import React, { useEffect } from 'react'
import useFech from '../hooks/useFech';
import { useParams } from 'react-router-dom';
import Loader from '../Hotels/Loader/Loader';
import { useHotels } from '../context/hotelProvider';


function SingleHotel() {
    const { id } = useParams();
    const {getHotel,isLoadingCurrentHotel,currentHotel} = useHotels();
  
  

    useEffect(()=> {
        getHotel(id);
    }, [id] );
    if (isLoadingCurrentHotel || !currentHotel) return <Loader />
    return (
    <>
          <div className='room'>
              <div className='roomDetail'>
                    <h2>{currentHotel.name}</h2>
              <div>
                        {currentHotel.number_of_reviews}reviews &bull;{currentHotel.smart_location}
                  </div>
                    <img src={currentHotel.xl_picture_url} alt={currentHotel.name} />
              </div>
          </div>
    </>
  );
}

export default SingleHotel
