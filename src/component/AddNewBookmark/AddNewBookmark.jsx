
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import useUrlLocation from '../hooks/useUrlLocation';
import Loader from '../Hotels/Loader/Loader';
import ReactCountryFlag from 'react-country-flag';
import { useBookmark } from '../context/BookmarlListContex';
import axios from 'axios';


function getFlagEmoji(countryCode) {
    const codePoints = countryCode
        .toUpperCase()
        .split("")
        .map((char) => 127397 + char.charCodeAt());
    return String.fromCodePoint(...codePoints);
}



const BASE_GEOCODING_URL =
    "https://api.bigdatacloud.net/data/reverse-geocode-client";




function AddNewBookmark() {
    const [lat, lng] = useUrlLocation();


    const navigate = useNavigate();
    const [cityName, setCityName] = useState("");
    const [country, setCountry] = useState("");
    const [countryCode, setCountryCode] = useState("");
    const [isLoadingGeoCoding, setIsLoadingGeoCoding] = useState(false);
    const [geoCodingError, setGeoCodingError] = useState(null);

    const { createBookmark } = useBookmark();


    useEffect(() => {
        if (!lat || !lng) return;

        async function fechLocationData() {
            setIsLoadingGeoCoding(true);
            setGeoCodingError(null);

            try {
                const { data } = await axios.get(
                    `${BASE_GEOCODING_URL}?latitude=${lat}&longitude=${lng}`
                );

                if (!data.countryCode)
                    throw new Error("this location is not city! please click somewhere else.");

                setCityName(data.city || data.locality || "");
                setCountry(data.countryName);
                setCountryCode(data.countryCode);

            } catch (error) {
                setGeoCodingError(error.message);

            } finally {
                setIsLoadingGeoCoding(false);
            }
        }

        fechLocationData();

    }, [lat, lng]);


    if (isLoadingGeoCoding) return <Loader />
    if (geoCodingError) return <p>{geoCodingError}</p>


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!cityName || !country) return;


        const newBookmark = {
            cityName,
            country,
            countryCode,
            latitude: lat,
            longitude: lng,
            host_location: cityName + " " + country,
        };

        await createBookmark(newBookmark);
        navigate("/bookmark");

    };


    return (
        <div className='w-full min-h-screen p-6 bg-gray-50'>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">
                bookmark new location
            </h2>

            <form className='form space-y-6' onSubmit={handleSubmit}>

                <div className='w-full flex flex-col gap-2 rounded-2xl shadow-lg p-4'>

                    <label className='text-sm font-semibold text-gray-700'>
                        CityName
                    </label>

                    <input
                        value={cityName}
                        onChange={(e) => setCityName(e.target.value)}
                        placeholder='enter your CityName'
                        className='w-full px-4 py-3 rounded-xl border border-gray-300 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 placeholder:text-gray-400'
                        type="text"
                    />

                </div>


                <div className='flex flex-col gap-2'>

                    <label className='text-sm font-semibold text-gray-700'>
                        country
                    </label>

                    <input
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className='w-full px-4 py-3 rounded-xl border border-gray-300 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100'
                        type="text"
                        placeholder="Enter country name..."
                    />

                    <ReactCountryFlag
                        className='flag'
                        svg
                        countryCode={countryCode}
                    />

                </div>


                <div className='buttons p-2 flex justify-between'>

                    <button
                        type='button'
                        className='btn btn--back px-6 py-3 rounded-xl border bg-blue-700 border-gray-300 text-white hover:text-gray-600 font-medium hover:bg-gray-100 transition-all duration-200'
                        onClick={() => navigate(-1)}
                    >
                        &larr;back
                    </button>


                    <button
                        type='submit'
                        className='btn btn-primary px-6 py-3 rounded-xl border bg-blue-700 border-gray-300 text-white font-medium hover:text-gray-600 hover:bg-gray-100 transition-all duration-200'
                    >
                        +add
                    </button>

                </div>

            </form>

        </div>
    )
}


export default AddNewBookmark

