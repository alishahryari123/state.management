
import React from 'react'
import { Link } from 'react-router-dom'
import Loader from './Loader/Loader'
import { useHotels } from '../context/hotelProvider'


function Hotels() {
    const { isLoading,hotels,currentHotel } = useHotels();
    if (isLoading) {
        return <Loader />
    }

    return (
        <div className='searchList'>
            <h2>Search result ({hotels.length})</h2>

            {hotels.length === 0 && (
                <p>No hotels found!</p>
            )}

            {hotels.map((item) => {
                const image =
                    item.medium_url ||
                    item.xl_picture_url ||
                    item.thumbnail_url ||
                    item.picture_url?.url

                return (
                    <Link
                        key={item.id}
                        to={`/hotels/${item.id}?lat=${item.latitude}&lng=${item.longitude}`}
                    >
                        <div className={`searchItem ${item.id==currentHotel?.id?"current-hotel":""}`} >
                            <img
                                src={image || "/images/hotel-placeholder.jpg"}
                                alt={item.name || "Hotel"}
                                className="h-56 w-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.onerror = null
                                    e.currentTarget.src = "/images/hotel-placeholder.jpg"
                                }}
                            />

                            <div className='searchItemDesc'>
                                <p className='location'>
                                    {item.smart_location}
                                </p>

                                <p className='name'>
                                    {item.name}
                                </p>

                                € {item.price} <span>night</span>
                            </div>
                        </div>
                    </Link>
                )
            })}
        </div>
    )
}

export default Hotels

