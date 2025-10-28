import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SearchBar from './component/SearchBar'
import axios from 'axios';
import WeatherCard from './component/WeatherCard'
import video from './video.mp4'

function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_KEY = import.meta.env.VITE_API_KEY;
  const API_URL = `https://api.openweathermap.org/data/2.5/weather`

  const fetchWeather = async (city) => {
  setLoading(true)
  setError('')
  try {
    const url = `${API_URL}?q=${city}&units=metric&appid=${API_KEY}`
    const response = await axios.get(url)
    console.log(response.data)
    setWeather(response.data)
  } catch (error) {
    if (error.response && error.response.status === 404) {
      setError('City not found .Please try again')
    }else {
      setError('An error is occured. Please try again later ')
    }
    setWeather(null)
  } finally {
    setLoading(false)
  }
  }
  return (
    <>
   <div className='min-h-screen p-5 flex flex-col justify-center items-center bg-blue-200 relative overflow-hidden'>
    <video className='absolute top-0 left-0 w-full h-full object-cover' loop autoPlay muted>
      <source src={video} type='video/mp4'/>
    </video>
    <div className='absolute top-0 left-0 w-full h-full bg-black/40 z-1'></div>
    <div className='bg-black/70 w-full max-w-md text-white p-8 rounded-lg shadow-lg z-10'>
      <h1 className='text-3xl font-bold text-center mt-6 '>Weather App</h1>
      < SearchBar fetchWeather={fetchWeather} />
      {loading && <p className='text-center mt-5'>Loading . . .</p>}
      {error && <p className='text-red-500 text-center mt-4'>{error}</p>}
      {weather && <WeatherCard weather={weather}/>}
    </div>
   </div>
    </>
  )
}

export default App
