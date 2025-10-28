import React from 'react'
import { useState } from 'react'

function SearchBar({fetchWeather}) {
    const [city, setCity] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault();
        if (city.trim()) {
            fetchWeather(city);
            setCity('')
        }
    }
  return (
    <>
    <form className='flex pt-5' onClick={handleSubmit}>
        <input
         type="text"
         placeholder='Enter City Name'
         value={city}
         onChange={(e) => setCity(e.target.value)}
         className='flex-1 p-2 border border-r-0 border-gray-300 rounded-l-lg outline-none'
         />
         <button type='submit' className='p-2 border border-l-0 bg-blue-500 hover:bg-blue-600
          rounded-r-lg '>Search</button>
    </form>
    </>
  )
}

export default SearchBar