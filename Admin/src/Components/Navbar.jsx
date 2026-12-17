import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full bg-white text-black'>
    
    <div className='flex justify-between p-5'>
      <div>
        <h2 className='text-3xl font-bold text-red-500'>Zomato.</h2>
        <h3>Admin Panel</h3>
      </div>

      <div>
        <img className='h-15 w-15 rounded-full object-cover' src='https://tse1.mm.bing.net/th/id/OIP.YIre5HGHiqBa7DCmrF4KwwHaJQ?r=0&pid=Api&h=220&P=0' alt=''/>
      </div>
      </div>
      <hr className='text-black'/>

    </div>
  )
}

export default Navbar
