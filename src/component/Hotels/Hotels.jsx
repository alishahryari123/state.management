import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Loader from './Loader/Loader';
import useFech from '../hooks/useFech';


function Hotels() {
    const [SearchParams, setSearchParams] = useSearchParams()
    const destination = SearchParams.get("destination");
    const room=JSON.parse(SearchParams.get("option"))?.room;
    const { isLoading, data } = useFech(
        "http://localhost:5000/hotels",
        `q=${destination || ""} $accommondates_gte = ${room || 1 }`  
    );
    //name_like ,host_location_like=>_like
    if(isLoading)<Loader/>
    return (
        <div className='searchList'>
            <h2>search result({data.length})</h2>
            {data.map((item) => {
                return (
                    <Link
                        key={item.id}
                        to={`/hotels/${item.id}?lat=${item.latitude}&lng={item.longitude}`}>
                        
                        <div className='searchItem'>
                            <img src={item.picyure_url.url} alt={item.name} />
                            <div className='searchItemDesc'>
                                <p className='location'>{item.smart_location }</p>
                                <p className='name'>{item.name}</p>
                                €&nbsp;{item.price}&nbsp;
                                <span>night</span>
                                
                            </div>

                        </div>
                    </Link>
                ); 
            })}

        </div>


    );
}

export default Hotels
