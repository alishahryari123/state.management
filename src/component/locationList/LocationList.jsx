
import React, { useState, useEffect } from "react";
import useFech from "../hooks/useFech";

function LocationList() {
    const { data = [], isLoading, error } = useFech(
        "http://localhost:5000/hotels"
    );

    const [searchDestination, setSearchDestination] = useState("");

    useEffect(() => {
        const handleSearch = (event) => {
            setSearchDestination(event.detail.destination);
        };

        window.addEventListener("searchHotels", handleSearch);

        return () => {
            window.removeEventListener("searchHotels", handleSearch);
        };
    }, []);

    if (isLoading) return <p className="p-5">Loading...</p>;

    if (error) return <p className="p-5 text-red-500">Error loading hotels!</p>;

    const filteredHotels = data.filter((item) =>
        item.smart_location
            ?.toLowerCase()
            .includes(searchDestination.trim().toLowerCase())
    );

    return (
        <section className="w-full px-6 py-8">
            <div className="mx-auto max-w-7xl">
                <h2 className="mb-6 text-2xl font-bold text-gray-800">
                    Nearby Location
                </h2>

                {filteredHotels.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredHotels.map((item) => {
                            const image =
                                item.medium_url ||
                                item.xl_picture_url ||
                                item.thumbnail_url ||
                                item.picture_url?.url;

                            return (
                                <div
                                    key={item.id}
                                    className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <img
                                        src={image}
                                        alt={item.name || "Hotel"}
                                        className="h-56 w-full object-cover"
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = "/images/hotel-placeholder.jpg";
                                        }}
                                    />

                                    <div className="space-y-3 p-4">
                                        <p className="text-sm text-gray-500">
                                            {item.smart_location}
                                        </p>

                                        <h3 className="text-lg font-bold text-gray-800">
                                            {item.name}
                                        </h3>

                                        <p className="text-lg font-semibold text-blue-600">
                                            € {item.price}{" "}
                                            <span className="text-sm font-normal text-gray-500">
                                                / night
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <p className="rounded-lg bg-gray-100 p-5 text-center text-gray-600">
                        No hotels found in this destination!
                    </p>
                )}
            </div>
        </section>
    );
}

export default LocationList;
