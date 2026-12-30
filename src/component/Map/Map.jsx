
import React, { useEffect, useState } from 'react'


import { MapContainer, TileLayer, Marker, Popup, useMapEvent } from 'react-leaflet'
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useMap } from 'react-leaflet';
import useGeoLocation from '../hooks/useGeoLocation';
import useUrlLocation from '../hooks/useUrlLocation';


function Map({ markerLocations }) {
    ;
    const [mapCenter, setMapCenter] = useState([50, 4]);
    const [lat, lng] = useUrlLocation();



    const { isLoading: isLoadingPosition,
        position: geoLocationPosition,
        getPosition
    } = useGeoLocation();


    useEffect(() => {
        if (lat && lng) setMapCenter([Number(lat), Number(lng)]);
    }, [lat, lng]);


    useEffect(() => {
        if (geoLocationPosition?.lat && geoLocationPosition?.lng)
            setMapCenter([geoLocationPosition.lat, geoLocationPosition.lng])
    }, [geoLocationPosition]);








    return (
        <div>
            <div className="relative w-screen h-[600px] rounded-xl overflow-hidden">


                <MapContainer
                    className="w-full h-full"
                    center={mapCenter}
                    zoom={13}
                    scrollWheelZoom={true}
                >


                    <TileLayer
                        attribution='&copy; OpenStreetMap contributors'
                        url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
                    />
                    <DetectClick />


                    <ChangeCenter position={mapCenter} />


                    {markerLocations.map((item) => (
                        <Marker
                            key={item.id}
                            position={[Number(item.latitude), Number(item.longitude)]}
                        >
                            <Popup>{item.host_location}</Popup>
                        </Marker>
                    ))}
                </MapContainer>


                <button onClick={getPosition} className="absolute bottom-4 left-4 z-[1000]
                    bg-white text-gray-800 px-5 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition"
                >
                    {isLoadingPosition ? "loading.." : "use your location"}
                </button>


            </div>
        </div>
    )
}


export default Map


function ChangeCenter({ position }) {
    const map = useMap();

    useEffect(() => {
        map.setView(position);
    }, [position, map]);

    return null;
}




function DetectClick() {
    const navigate = useNavigate();


    useMapEvent('click', e => {
        navigate(`/bookmark/add?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
    });


    return null;
}





