import React, { useEffect } from 'react'
import { useBookmark } from '../context/BookmarlListContex';
import { useParams } from 'react-router-dom';
function SingleBookmark() {
    const navigate = useNavigate();
    const { id } = useParams();
    const { getBookmark, isLoadingCurrentBookmark, currentBookmark } = useBookmark();
    useEffect(() => {
        getBookmark(id);

    }, [id]);

    const handleBack = () => {
        navigate(-1);
    }

    if (isLoadingCurrentBookmark || !currentBookmark) return <Loader />
    return (
        <div>
            <button onClick={handleBack} className='btn btn--back '>&larr;back</button>
            <h2>{currentBookmark.cityName}</h2>
            <div className="BookmarkItem">
                <ReactCountryFlag
                    svg
                    countryCode={currentBookmark.countryCode}
                />
                &nbsp;
                <strong>{currentBookmark.cityName}</strong>
                &nbsp;
                <span>{currentBookmark.country}</span>
            </div>
        </div>
    )
}

export default SingleBookmark
