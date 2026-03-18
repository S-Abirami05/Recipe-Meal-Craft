import React from 'react'
import { useTheme } from '../Context/useTheme'


const Header = () => {
    const { dark, setDark } = useTheme()

    console.log("Context Change: ", dark)

    return (
        <header className={`flex flex-col md:flex-row justify-between items-center p-3 border-b border-pink-500 
            ${dark ? "bg-black text-white" : "bg-white text-black"}`}>
            <div className='text-center md:text-left mb-4 md:mb-0'>
                <h1 className='text-xl md:text-2xl font-bold'>
                    <span className='text-pink-500 font-bold'style={{color:"text-pink-500", WebkitTextStroke:"1px black", fontWeight:"bold"}}>Recipe</span> Craft</h1>

            </div>
            <div className='flex gap-5'>
                <button> Save📌</button>
                <button className='cursor-pointer text-blue-500 dark:text-blue-500' onClick={() => setDark((previouseValue) => !previouseValue)}>
                    {dark ? "Light" : "Dark"}
                </button>

            </div>
        </header >
    )
}

export default Header