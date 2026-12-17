import React, { useState } from 'react'
import MenuCards from './MenuCards'
import FoodDisplay from './foodDisplay'

const Header = ({ setCartItems }) => {

  const [category, setCategory] = useState("All")

  return (
    <div className='w-full mt-10'>

      <div className='w-full h-[70vh] relative'>

        <img
          className='w-full h-full object-cover rounded-2xl'
          src='https://media.istockphoto.com/id/2061716709/photo/grilled-rib-burger.jpg?s=2048x2048&w=is&k=20&c=GysiZtJ85wDZCAXWA9CgqXamsdmhQzsBTUTZhIaFQ3Q='
          alt='food'
        />

        <div className='absolute top-10 left-10'>

          <h1 className='text-5xl text-white font-bold mb-8 mt-7'>
            Order your favourite food here
          </h1>

          <p className='text-lg m-9 text-white font-semibold'>
            Food is an important part of our daily life.
            It gives us the energy and nutrients needed to stay healthy and active.
            There are many different types of food available around the world.
            Indian food is famous for its rich taste, spices, and variety.
            Fresh vegetables and fruits provide important vitamins and minerals.
          </p>

          <button
            type='button'
            className='mt-8 ml-9 border-2 p-2 rounded-full text-white bg-black font-bold active:scale-95'
          >
            View Menu
          </button>

        </div>

      </div>

      <MenuCards
        category={category}
        setCategory={setCategory}
      />

      <FoodDisplay
        category={category}
        setCartItems={setCartItems}
      />

    </div>
  )
}

export default Header