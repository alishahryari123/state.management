
import React, { useState, useRef, useEffect } from 'react';

import { MdLocationOn } from "react-icons/md";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import {
  HiCalendar,
  HiSearch,
  HiMinus,
  HiPlus
} from "react-icons/hi";   
import { useSearchParams } from 'react-router-dom';

function Header() {

  // Destination
  const [searchParams, setSearchParams] = useSearchParams();

  const [destination, setDestination] = useState(
    searchParams.get("destination") || ""
  );


  // Guest Options
  const [openOption, setOpenOption] = useState(false);

  const [options, setOption] = useState({
    adult: 1,
    children: 0,
    room: 1,
  });

  // Date Range
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(null);

  // تغییر تعداد مسافران و اتاق‌ها
  const handleOptions = (name, operation) => {
    setOption((prev) => ({
      ...prev,
      [name]:
        operation === "inc"
          ? prev[name] + 1
          : Math.max(
            name === "adult" || name === "room" ? 1 : 0,
            prev[name] - 1
          ),
    }));
  };

  // ارسال اطلاعات جست‌وجو
  const handleSearch = () => {
    console.log("Header Destination:", destination);

    window.dispatchEvent(
      new CustomEvent("searchHotels", {
        detail: {
          destination,
          startDate,
          endDate,
          options
        }
      })
    );
  };
  return (
    <section className='header p-2'>

      <div className='headerSearch flex items-center p-2 m-2 border border-gray-300 rounded-2xl'>

        {/* Destination */}
        <div className='headerSearchItem flex items-center gap-2'>

          <MdLocationOn size={22} color='red' />

          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            type="text"
            placeholder='Where to go?'
            className='outline-none'
            name='destination'
            id='destination'
          />

          <span className='w-px h-8 bg-gray-300 mx-3'></span>

        </div>

        {/* Date Range */}
        <div className='headerSearchIcon flex items-center gap-2'>

          <HiCalendar color='indigo' size={22} />

          <DatePicker
            selectsRange={true}
            startDate={startDate}
            endDate={endDate}
            onChange={(dates) => {
              const [start, end] = dates;
              setStartDate(start);
              setEndDate(end);
            }}
            minDate={new Date()}
            dateFormat="yyyy/MM/dd"
            placeholderText="Check-in to Check-out"
            className="outline-none cursor-pointer w-48"
            monthsShown={1}
          />

          <span className='w-px h-8 bg-gray-300 mx-3'></span>

        </div>

        {/* Guests */}
        <div className='headerSearchIcon flex items-center relative pl-2'>

          <div
            onClick={() => setOpenOption(!openOption)}
            className='cursor-pointer select-none'
            id="optionDropDown"
          >
            {options.adult} adult &bull;
            {options.children} children &bull;
            {options.room} room
          </div>

          {/* Guest Dropdown */}
          {openOption && (
            <GuestOptionList
              options={options}
              handleOptions={handleOptions}
              setOpenOption={setOpenOption}
            />
          )}

          <span className='w-px h-8 bg-gray-300 mx-3'></span>

        </div>

        {/* Search Button */}
        <div className='headerSearchIcon ml-auto'>

          <button
            type="button"
            className='bg-indigo-600 p-3 rounded-2xl'
            onClick={handleSearch}
          >
            <HiSearch size={22} color='white' />
          </button>

        </div>

      </div>

    </section>
  );
}

export default Header;


// Guest Option List
function GuestOptionList({ options, handleOptions, setOpenOption }) {

  const optionRef = useRef(null);

  // بستن منو با کلیک بیرون از آن
  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        optionRef.current &&
        !optionRef.current.contains(event.target)
      ) {
        setOpenOption(false);
      }

    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };

  }, [setOpenOption]);

  return (
    <div
      ref={optionRef}
      className='guestOptions absolute top-full left-0 mt-3 bg-white shadow-lg rounded-xl p-4 w-64 z-50 border border-gray-200'
    >

      <OptionItem
        type="adult"
        options={options}
        handleOptions={handleOptions}
        minLimit={1}
      />

      <OptionItem
        type="children"
        options={options}
        handleOptions={handleOptions}
        minLimit={0}
      />

      <OptionItem
        type="room"
        options={options}
        handleOptions={handleOptions}
        minLimit={1}
      />

      {/* OK Button */}
      <button
        type="button"
        onClick={() => setOpenOption(false)}
        className='bg-indigo-600 text-white px-4 py-2 rounded-lg w-full mt-3 hover:bg-indigo-700'
      >
        OK
      </button>

    </div>
  );
}


// Option Item
function OptionItem({ options, type, minLimit, handleOptions }) {

  return (
    <div className='guestOptionItem flex justify-between items-center py-3 border-b border-gray-100'>

      <span className='optionText capitalize font-medium'>
        {type}
      </span>

      <div className="optionCounter flex items-center gap-3">

        {/* Minus Button */}
        <button
          type="button"
          onClick={() => handleOptions(type, "dec")}
          className='optionCounterBtn border p-2 rounded-md disabled:opacity-40 disabled:cursor-not-allowed'
          disabled={options[type] <= minLimit}
        >
          <HiMinus className="icon" />
        </button>

        {/* Number */}
        <span className='optionCounterNumber font-medium'>
          {options[type]}
        </span>

        {/* Plus Button */}
        <button
          type="button"
          onClick={() => handleOptions(type, "inc")}
          className='optionCounterBtn border p-2 rounded-md'
        >
          <HiPlus className="icon" />
        </button>

      </div>
    </div>
  );
}
