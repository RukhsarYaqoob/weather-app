import React from 'react'

function WeatherCard({weather}) {
  return (
    <>
      <div className='mt-5'>
        <h2 className='text-2xl font-semibold text-center'>{weather.name}, {weather.sys.country}</h2>
        <div className='flex justify-center items-center mt-3'>
            <img src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather-img"
            className='w-25 h-25' />
            <p className='text-4xl font-bold'>{Math.round(weather.main.temp)}°C</p>
        </div>
        <p className='text-center text-gray-400 capitalize'>{weather.weather[0].description}</p>
        <div className='grid grid-cols-2 gap-3 mt-6 text-center '>
            <div>
                <p className='text-gray-400'>Humidity</p>
                <p className='font-bold'>{weather.main.humidity} %</p>
            </div>
            <div>
                <p className='text-gray-400'>Wind</p>
                <p className='font-bold'>{weather.wind.speed} m/s</p>
            </div>
            <div>
                <p className='text-gray-400'>Presure</p>
                <p className='font-bold'>{weather.main.pressure} hPa</p>
            </div>
            <div>
                <p className='text-gray-400'>Feels Like</p>
                <p className='font-bold'>{Math.round(weather.main.feels_like)} °C</p>
            </div>
        </div>
      </div>
    </>
  )
}

export default WeatherCard