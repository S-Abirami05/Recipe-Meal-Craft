import React from 'react'

const Card = ({ meal }) => {
  return (
    <div 
      className="bg-white dark:bg-gray-900 border border-black-500 rounded-xl overflow-hidden shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300 ease-in-out cursor-pointer"
      onClick={() => window.open(meal.strYoutube, "_blank")}
    >
      {/* Image */}
      <div className="relative">
        <img 
          src={meal.strMealThumb} 
          alt={meal.strMeal} 
          className="w-full h-48 sm:h-56 md:h-64 object-cover" 
        />

        {/* Overlay title on image */}
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent text-white p-3">
          <h2 className="text-lg font-semibold">{meal.strMeal}</h2>
        </div>
      </div>

      {/* Optional description */}
      <div className="p-4">
        <p className="text-sm text-red-800 dark:text-red-400">
          A tasty dish you can prepare at Home!!!
        </p>
      </div>
    </div> 
  )
}

export default Card