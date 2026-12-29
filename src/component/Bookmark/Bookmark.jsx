
import React from 'react'
import { Link } from 'react-router-dom'
import { useBookmark } from '../context/BookmarlListContex'
import ReactCountryFlag from "react-country-flag"
import Loader from '../Hotels/Loader/Loader'

function Bookmark() {
    const { isLoading, bookmarks, currentBookmark } = useBookmark()
    
    
    if (isLoading) return <Loader />
    return (
        <div className={`bookmarkItem ${item.id == currentBookmark?.id ? "current-bookmark":""}`}>
            {bookmarks.map(item => (
                <Link
                    key={item.id}
                    to={`${item.id}?lat=${item.latitude}&lng=${item.longitude}`}
                >
                    <div className="BookmarkItem">
                        <ReactCountryFlag
                            svg
                            countryCode={item.countryCode}
                        />
                        &nbsp;
                        <strong>{item.cityName}</strong>
                        &nbsp;
                        <span>{item.country}</span>
                    </div>
                </Link>
            ))}
        </div>
      
    )
}

export default Bookmark
