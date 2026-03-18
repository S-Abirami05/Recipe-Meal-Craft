import React, { useEffect, useState } from 'react'
import { useTheme } from '../Context/useTheme'
import Card from './Card'
import axios from 'axios'

const MainPage = () => {
  const { dark } = useTheme()
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchMeals()
  }, [])

  const fetchMeals = async () => {
    setLoading(true)
    try {
      const response = await axios.get("https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken_breast")
      console.log(response.data.meals)
      setMeals(response.data.meals)
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false)
    }
  }


  const searchMeal = async (e) => {
    setLoading(true)
    e.preventDefault()
    try {
      const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
      console.log(res.data.meals || [])
      setMeals(res.data.meals || [])
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false)
    }
  }


  return (
    <div className={`h-100vh w-screen text-center ${dark ? "bg-black text-white" : "bg-white text-black"}`}>
      {/* Title */}
      <div className='py-12'>
        <h1 className='text-5xl font-semibold'><span className='text-yellow-500'>😍The</span> Recipe Craft😍</h1>
        <p className='text-xl mt-5 text-gray-500 font-bold' style={{color:"text-gray-500", WebkitTextStroke:"1px black", fontWeight:"bold"}}>Search Your Favourite Meal🍽️</p>
      </div>

      {/* Search Button */}
      <div className='relative w-100 mx-auto'>
        <input value={search} placeholder='Search Your Meal🍜' onChange={(e) => setSearch(e.target.value)} name='search' type="text" className='border border-yellow-500 w-full outline-none px-5 pr-28 py-3 rounded-full' />
        <button onClick={searchMeal} className='bg-yellow-500 px-5 py-1 rounded-full cursor-pointer absolute right-3 top-2'>Search</button>
      </div>

      <div className='mt-12 mx-auto'>
        {
          loading && (
            <p className='text-center'>Loading....</p>
          )
        }
        <div className='grid grid-cols-1 md:grid-cols-3 gap-5 p-12 '>
          {!loading && (
            meals.map((meal) => (
              <Card key={meal.idMeal} meal={meal} dark={dark} />
            ))
          )
          }
        </div>
      </div>
    </div>
  )
}

export default MainPage